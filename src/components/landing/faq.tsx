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
            "DecaSol is a developer toolkit that brings human readability to Solana smart contracts. It lets you stream real-time transaction data, decode method names instantly, and debug local contract interactions — all in one place.",
    },
    {
        id: "item-2",
        question: "How does DecaSol help developers?",
        answer:
            "DecaSol simplifies on-chain development by translating complex contract calls into clear, human-readable actions. Developers can monitor real-time execution flow, analyze method behavior, and test contracts locally with live metadata access.",
    },
    {
        id: "item-3",
        question: "What features does DecaSol offer?",
        answer:
            "Key features include Real-Time Insights for transaction monitoring, Method Resolution for decoding method names, and Local Contract Stream for debugging local interactions — all designed to improve visibility and developer experience.",
    },
    {
        id: "item-4",
        question: "How do I get started with DecaSol?",
        answer:
            "Install the package with `npm i decasol`, then run `npx decasol start` to begin streaming and analyzing Solana contract data right from your terminal.",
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
