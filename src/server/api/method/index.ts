import { z } from "zod";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "../trpc";
import { PublicKey } from "@solana/web3.js";
import nacl from "tweetnacl";
import bs58 from "bs58";
import { getNonceMessage } from "~/lib/messages/nonce";

const nonceStore = new Map<string, { timestamp: number }>();

import { AnchorProvider } from "@coral-xyz/anchor";
import { env } from "~/env";
import {
	hashInstructionName,
	resolveInstruction,
} from "~/lib/solana/anchor-helpers";

export const methodRouter = createTRPCRouter({
	getNonce: protectedProcedure.query(() => {
		const nonce = crypto.randomUUID();
		nonceStore.set(nonce, { timestamp: Date.now() }); // Store this to db/redis later on and read it from db. Currently using in-memory storage
		return nonce;
	}),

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
				nonce: z.string(),
				signature: z.string(),
				publicKey: z.string(),
			}),
		)
		.mutation(async ({ input, ctx }) => {
			// Verify nonce and signature
			if (!nonceStore.has(input.nonce)) {
				throw new Error("Invalid nonce");
			}
			const nonceData = nonceStore.get(input.nonce)!;
			if (Date.now() - nonceData.timestamp > 5 * 60 * 1000) {
				nonceStore.delete(input.nonce);
				throw new Error("Nonce expired");
			}
			const message = new TextEncoder().encode(getNonceMessage(input.nonce));
			const signatureBytes = bs58.decode(input.signature);
			const publicKeyBytes = new PublicKey(input.publicKey).toBytes();
			if (!nacl.sign.detached.verify(message, signatureBytes, publicKeyBytes)) {
				throw new Error("Signature verification failed");
			}
			nonceStore.delete(input.nonce);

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

			const resolvedInst = await resolveInstruction(
				programKey,
				methodName,
				provider,
			);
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

			const { nonce, signature, publicKey, ...submissionData } = input;
			const submission = await ctx.db.methodSubmission.create({
				data: {
					...submissionData,
					methodIdentifier: discriminator,
					userId: ctx.session.user.id,
				},
			});

			return submission;
		}),

	getAll: publicProcedure
		.input(
			z
				.object({
					status: z.enum(["PENDING", "REJECTED", "APPROVED"]).optional(),
					programId: z.string().optional(),
					category: z.string().optional(),
				})
				.optional(),
		)
		.query(async ({ input, ctx }) => {
			return ctx.db.methodSubmission.findMany({
				where: {
					status: input?.status ?? "PENDING",
					...(input?.category && {
						category: {
							contains: input.category
						}
					}),
					...(input?.programId && { programId: input.programId }),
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
