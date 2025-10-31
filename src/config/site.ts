import type { Metadata } from 'next';

const TITLE = 'Decasol — Human Readability for Smart Contracts';
const DESCRIPTION =
    'Decasol helps developers stream, decode, and debug Solana smart contract data in real-time. Gain human-readable insights into transaction methods and local contract behavior.';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL;

export const siteConfig: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    icons: {
        icon: '/favicon.ico',
    },
    applicationName: 'Decasol',
    creator: 'Decasol Team',
    category: 'Web3 Development',
    alternates: {
        canonical: BASE_URL,
    },
    keywords: [
        'Decasol',
        'Solana',
        'Smart Contracts',
        'Web3',
        'Blockchain',
        'Real-time',
        'Developer Tools',
        'Contract Debugging',
        'Method Resolution',
        'Local Contract Stream',
        'Transaction Insights',
        'Open Source',
    ],
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: BASE_URL,
        siteName: 'Decasol',
        locale: 'en_US',
        type: 'website',
    },
    metadataBase: new URL(BASE_URL ?? 'https://decasol.store'),
};
