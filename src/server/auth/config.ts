import { PrismaAdapter } from "@auth/prisma-adapter";
import type { DefaultSession, NextAuthConfig } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { env } from "~/env";
import { db } from "~/server/db";

declare module "next-auth" {
	interface Session extends DefaultSession {
		user: {
			id: string;
			name: string;
			email: string;
			walletAddress: string;
		} & DefaultSession["user"];
	}
}


export const authConfig = {
	providers: [GoogleProvider({
		clientId: env.GOOGLE_CLIENT_ID,
		clientSecret: env.GOOGLE_CLIENT_SECRET,
	}),
	],
	adapter: PrismaAdapter(db),
	secret: env.AUTH_SECRET,
	pages: {
		signIn: "/signin",
	},
	callbacks: {
		jwt: async ({ token, user }) => {
			if (user) {
				token.id = user.id;
				token.email = user.email;
			}
			if (!token.sub) return token;
			const existingUser = await db.user.findUnique({
				where: {
					id: token.sub,
				},
			});
			if (existingUser) {
				token.walletAddress = existingUser.walletAddress;
			}
			return token;
		},
		session: async ({ session, token }) => {

			if (token) {
				session.user.id = token.id as string;
				session.user.email = token.email as string;
				session.user.walletAddress = token.walletAddress as string
			}
			return session;
		},
	},
	session: {
		strategy: "jwt",
	},
	events: {
		createUser: async ({ user }) => {
			await db.user.update({
				where: { id: user.id },
				data: {
					walletAddress: "",
				},
			});
		},
	}
} satisfies NextAuthConfig;
