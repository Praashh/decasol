import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

export function StudioHero() {
    return (
        <section className="py-16 md:pt-24 md:pb-2 flex flex-col items-center">
            <div className="max-w-3xl flex flex-col items-center text-center">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold font-cooper mb-6 text-balance">
                    Build Smarter. Debug Faster.
                </h1>
                <p className="text-base md:text-lg text-muted-foreground mb-8 text-balance">
                    DecaSol Studio lets developers test, inspect, and understand their Solana contracts in real time — from transaction metadata to method resolution.
                </p>
                <Button size="lg" className="px-8 py-6 text-base group" asChild>
                    <Link href="#studio">
                        Launch Studio
                        <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </Button>
            </div>
            <div className="relative max-w-full h-full mt-16 w-full">
                <div className="absolute -top-10 -left-10 w-[20rem] h-full bg-indigo-500 rounded-full blur-[8em]"></div>
                <div className="absolute -top-10 -right-10 w-[20rem] h-full bg-orange-500 rounded-full blur-[8em]"></div>
                <div className="absolute -top-2 w-full h-20 bg-gradient-to-r from-indigo-500 to-orange-500 blur-[1.8em]"></div>
                <div className="absolute -bottom-2 w-full h-20 bg-gradient-to-r from-indigo-500 to-orange-500 blur-[1.8em]"></div>
                <div className="max-w-full relative lg:max-w-4xl aspect-video md:mt-0 z-[100] sm:drop-shadow-2xl bg-background rounded-xl ring-4 ring-secondary overflow-hidden mx-auto border border-accent">
                    <video
                        src="/decasol-studio.mp4"
                        autoPlay
                        loop
                        muted
                        controls
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
}