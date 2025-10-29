import "~/styles/globals.css";

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { TRPCReactProvider } from "~/trpc/react";
import { SessionProviders } from "~/providers/session-provider";
import { WalletConnectProvider } from "~/providers/wallet-connect-provider";
import { Toaster } from "sonner";

export const metadata: Metadata = {
	title: "DecaSoL",
	description: "Contract Method Name Registry",
	icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
});

const cooper = localFont({
	src: '../../public/fonts/cooper-bt-light.otf',
	variable: "--font-cooper-light",
})

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" className={`${inter.variable} ${cooper.variable} font-inter antialiased`}>
			<body>
				<TRPCReactProvider>
					<SessionProviders>
						<WalletConnectProvider>{children}</WalletConnectProvider>
					</SessionProviders>
				</TRPCReactProvider>
				<Toaster />
			</body>
		</html>
	);
}
