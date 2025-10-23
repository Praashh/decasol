import "~/styles/globals.css";

import type { Metadata } from "next";
import { Geist } from "next/font/google";

import { TRPCReactProvider } from "~/trpc/react";
import { SessionProviders } from "~/providers/session-provider";
import { WalletConnectProvider } from "~/providers/wallet-connect-provider";

export const metadata: Metadata = {
  title: "DecaSoL",
  description: "Contract Method Name Registry",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable}`}>
      <body>
        <TRPCReactProvider>
          <SessionProviders>
            <WalletConnectProvider>
				      {children}
				</WalletConnectProvider>
          </SessionProviders>
        </TRPCReactProvider>
      </body>
    </html>
  );
}
