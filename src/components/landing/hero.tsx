"use client";

import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Dithering } from '@paper-design/shaders-react';

export const Hero = () => {
    return (
        <main className="h-fit border-none max-h-fit relative md:min-h-[55rem] px-4 rounded-2xl z-[20] drop-shadow-sm pt-14 pb-4 sm:pt-14 sm:pb-14 flex flex-col items-center">

            {/* <div className="absolute -top-20 left-1/2 -translate-x-1/2 bg-background w-3xl h-[40rem] blur-[3em] z-[-1] rounded-full"></div> */}
            <div className="flex gap-4 items-center flex-col">
                <div>
                    <Badge
                        variant={"default"}
                        className="flex font-bold items-center gap-2"
                    >
                        <p className="text-sm font-primary font-medium">
                            Trusted by 2000+ folks
                        </p>
                    </Badge>
                </div>
                <h1 className="text-4xl font-cooper font-semibold sm:text-5xl md:text-6xl lg:leading-16 font-primary text-center text-balance max-w-4xl">
                    Bringing <span className="border-x-2 border-l-indigo-500 border-r-orange-500 border-primary px-1 py-px bg-gradient-to-r from-indigo-500/30 via-transparent to-orange-500/30">
                        Human Readability
                    </span> to Smart Contracts
                </h1>
                <p className="w-full md:max-w-4xl sm:text-lg text-center font-light text-muted-foreground text-balance">
                    The Contract Method Name Registry by <span className="text-foreground font-medium">Solana Labs</span> makes on-chain interactions intuitive by mapping cryptic contract calls to clear, <span className="text-foreground font-medium">human-friendly</span> names.
                </p>
            </div>
            <div className="flex items-center w-full justify-center sm:w-auto mt-4 mb-12 md:mb-28 z-[10] gap-3">
                <Button className="cursor-pointer flex-1 transition-all duration-300 overflow-hidden relative px-10 sm:px-16 mt-4 py-6" asChild>
                    <Link href="/submit">
                        <span className="relative z-10">Submit your method</span>
                    </Link>
                </Button>
                <Button
                    variant={"secondary"}
                    className="border flex-1 px-10 sm:px-16 mt-4 py-6"
                    asChild
                >
                    <Link href="/browse">Explore Registry</Link>
                </Button>
            </div>
            <div className="relative max-w-full h-full">
                <div className="absolute -top-10 -left-10 w-[20rem] h-full bg-indigo-500 rounded-full blur-[8em]"></div>
                <div className="absolute -top-10 -right-10 w-[20rem] h-full bg-orange-500 rounded-full blur-[8em]"></div>
                <div className="absolute -top-2 w-full h-20 bg-gradient-to-r from-indigo-500 to-orange-500 blur-[1.8em]"></div>
                <div className="absolute -bottom-2 w-full h-20 bg-gradient-to-r from-indigo-500 to-orange-500 blur-[1.8em]"></div>
                <div className="max-w-full relative lg:max-w-4xl aspect-video md:mt-0 z-[10] sm:drop-shadow-2xl bg-background rounded-xl ring-4 ring-secondary overflow-hidden mx-auto border border-accent">
                    <Image
                        src={"/assets/dashboard.jpg"}
                        width={1000}
                        height={1000}
                        className="object-contain [mask-image:linear-gradient(to_top,transparent,white_70%)]"
                        alt="img"
                    />
                </div>
            </div>
        </main>
    );
};
