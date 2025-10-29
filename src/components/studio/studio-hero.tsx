import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

export function StudioHero() {
    return (
        <section className="py-16 md:pt-24 md:pb-2 flex items-center justify-center">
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
        </section>
    );
}