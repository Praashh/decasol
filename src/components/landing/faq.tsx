import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "../ui/accordion";
import { Badge } from "../ui/badge";

export const faqData = [
    {
        id: "item-1",
        question: "What is DecaSol?",
        answer:
            "DecaSol is a Contract Method Name Registry for the Solana ecosystem. It helps developers register their smart contract methods in a human-readable way, making blockchain interactions easier to understand for everyone.",
    },
    {
        id: "item-2",
        question: "Why does DecaSol exist?",
        answer:
            "On-chain transactions are often unreadable, filled with technical method names and hashes. DecaSol solves this by mapping contract methods to clear, descriptive names and categories that wallets and dApps can display to users.",
    },
    {
        id: "item-3",
        question: "Who can submit a contract method?",
        answer:
            "Any Solana developer or project team can submit their contract methods using their Program ID along with the method name, category, and description.",
    },
    {
        id: "item-4",
        question: "How does verification work?",
        answer:
            "When a method is submitted, it appears as 'Pending' in the registry. After review or community validation, it can be marked as 'Approved' to ensure authenticity and reliability.",
    },
    {
        id: "item-5",
        question: "Can I link my project details?",
        answer:
            "Yes, you can include optional metadata like your project name, website, GitHub repo, and tags. This adds context and builds trust around your contract methods.",
    },
    {
        id: "item-6",
        question: "Does DecaSol provide an API?",
        answer:
            "An API is in development to let wallets, explorers, and dApps fetch readable method data dynamically and display it directly within their interfaces.",
    },
    {
        id: "item-7",
        question: "Is DecaSol open source?",
        answer:
            "Absolutely. DecaSol is open source under Solana Labs. Developers can contribute, improve the standard, or integrate it into their tools and wallets.",
    },
    {
        id: "item-8",
        question: "How does DecaSol improve wallet UX?",
        answer:
            "By resolving cryptic contract calls into human-readable actions, wallets can display intuitive prompts like 'Stake Tokens' instead of 'state_set_configs(0x28624c25ce092f90)'.",
    },
    {
        id: "item-9",
        question: "Is DecaSol exclusive to Solana?",
        answer:
            "Yes, DecaSol is built specifically for the Solana blockchain and uses Program IDs as the unique identifiers for registered methods.",
    },
    {
        id: "item-10",
        question: "How can I contribute to DecaSol?",
        answer:
            "You can submit contract methods, suggest improvements, or contribute to the codebase through our GitHub repository. Every contribution helps make Web3 more human-friendly.",
    },
];



export const Faq = () => {
    return (
        <div className="min-h-[30rem] flex flex-col mt-44 mb-24 w-full max-h-fit p-4 max-w-4xl mx-auto">
            <div className="flex gap-4 items-center flex-col w-full mb-12">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">FAQs</Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl text-center font-semibold leading-tight text-balance max-w-3xl font-[family-name:var(--font-cooper)]">
                    You got questions? We got{" "}
                    <span className="border-x-2 border-l-indigo-500 border-r-orange-500 border-primary px-2 py-1 bg-gradient-to-r from-indigo-500/30 via-transparent to-orange-500/30">
                        answers
                    </span>
                </h1>
                <p className="text-muted-foreground text-center max-w-2xl text-base md:text-lg">
                    Everything you need to know about DecaSol and how it makes Solana development more accessible
                </p>
            </div>
            <div className="w-full bg-background relative p-2 rounded-2xl">
                {/* Cooler gradient effects */}
                <div className="absolute z-[-1] -top-20 -left-20 w-[25rem] h-[25rem] bg-indigo-500/40 rounded-full blur-[10em] animate-pulse"></div>
                <div className="absolute z-[-1] -bottom-20 -right-20 w-[25rem] h-[25rem] bg-orange-500/40 rounded-full blur-[10em] animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute z-[-1] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-purple-500/20 rounded-full blur-[12em]"></div>
                
                {/* Top and bottom gradient lines */}
                <div className="absolute z-[-1] -top-3 left-0 right-0 h-6 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent blur-[1.5em]"></div>
                <div className="absolute z-[-1] -bottom-3 left-0 right-0 h-6 bg-gradient-to-r from-transparent via-orange-500/50 to-transparent blur-[1.5em]"></div>
                
                {/* Side gradient lines */}
                <div className="absolute z-[-1] -left-3 top-0 bottom-0 w-6 bg-gradient-to-b from-transparent via-indigo-500/50 to-transparent blur-[1.5em]"></div>
                <div className="absolute z-[-1] -right-3 top-0 bottom-0 w-6 bg-gradient-to-b from-transparent via-orange-500/50 to-transparent blur-[1.5em]"></div>
                
                <Accordion type="single" collapsible className="">
                    {faqData.map((faq) => (
                        <AccordionItem
                            key={faq.id}
                            value={faq.id}
                            className="border border-border bg-card/50 backdrop-blur-sm px-4 mb-3 rounded-2xl hover:bg-card/80 transition-all duration-200"
                        >
                            <AccordionTrigger className="text-left cursor-pointer hover:text-primary transition-colors">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>
    );
};
