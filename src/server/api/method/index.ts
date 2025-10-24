import { z } from "zod";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "../trpc";
import { PublicKey } from "@solana/web3.js";

import { AnchorProvider } from "@coral-xyz/anchor";
import { env } from "~/env";
import {
	fetchIDL,
	hashInstructionName,
	resolveInstruction,
	isProgramOwnedByUser,
} from "~/lib/solana/anchor-helpers";

export const methodRouter = createTRPCRouter({
	submit: protectedProcedure
		.input(
			z.object({
				programId: z.string().trim().min(32),
				methodName: z.string().trim(),
				category: z.string().trim(),
				description: z.string().optional(),
				projectName: z.string().optional(),
				projectUrl: z.string().url().optional(),
				githubUrl: z.string().url().optional(),
				tags: z.array(z.string()).default([]),
			})
		)
		.mutation(async ({ input, ctx }) => {
			const { programId, methodName } = input;

			const programKey = new PublicKey(programId);

			const { Connection } = await import("@solana/web3.js");
			const connection = new Connection(env.RPC_URL);
			console.log("connection---", connection);
			const dummyWallet = {
				publicKey: programKey,
				signTransaction: async (tx: any) => tx,
				signAllTransactions: async (txs: any[]) => txs,
			};
			console.log("dummyWallet---", dummyWallet);
			const provider = new AnchorProvider(connection, dummyWallet, {});
			console.log("provider---", provider);

			const idl = await fetchIDL(programKey, provider);
			console.log("idl====>", idl)
			if (!idl) {
				throw new Error("IDL not found — not an Anchor program or IDL missing.");
			}

			const resolvedInst = await resolveInstruction(programKey, methodName, provider);
			if (!resolvedInst) {
				throw new Error("Instruction does not exist in this program's IDL.");
			}

      		// We need to validate userWallet by asking them to sign a nonce message before doing this to validate the user owns their user wallet
			// Check if the user owns the program
			// const userWallet = new PublicKey(ctx.session.user.walletAddress);
			// const isOwned = await isProgramOwnedByUser(
			// 	programKey,
			// 	userWallet,
			// 	connection,
			// );
			// if (!isOwned) {
			// 	throw new Error("You do not own this program.");
			// }

			const discriminator = hashInstructionName(`global:${methodName}`);

			const submission = await ctx.db.methodSubmission.create({
				data: {
					...input,
					methodIdentifier: discriminator,
					userId: ctx.session.user.id,
				},
			});

			return submission;
		}),

	getAll: publicProcedure
		.input(
			z.object({
					status: z.string().optional(),
					programId: z.string().optional(),
					category: z.string().optional(),
				}).optional()
		)
		.query(async ({ input, ctx }) => {
			return ctx.db.methodSubmission.findMany({
				where: {
					status:"PENDING",
					programId: input?.programId,
				},
				orderBy: { createdAt: "desc" },
			});
		}),

	approve: protectedProcedure
		.input(z.string()) // submission ID
		.mutation(async ({ input, ctx }) => {
			// TODO: ensure ctx.session.user.isAdmin
			return ctx.db.methodSubmission.update({
				where: { id: input },
				data: { status: "APPROVED" },
			});
		}),

	reject: protectedProcedure
		.input(z.string())
		.mutation(async ({ input, ctx }) => {
			return ctx.db.methodSubmission.update({
				where: { id: input },
				data: { status: "REJECTED" },
			});
		}),
});
