"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Activity, Code2, Zap } from "lucide-react";
import { TerminalStrip } from "./terminal-strip";
import { useRef } from "react";
import { AnimatedBeam } from "../ui/animated-beam";

export const DottedContainer = () => {
    const containerRef = useRef(null);
    const div1Ref = useRef(null);
    const div2Ref = useRef(null);
    const div3Ref = useRef(null);

    return (
        <section className="py-16 md:py-24 bg-zinc-950 min-h-screen flex items-center justify-center">
            <div className="max-w-7xl w-full mx-auto px-4">
                <div className="grid lg:grid-cols-2 bg-zinc-900/50 p-1.5 gap-2 rounded-xl">
                    {/* Left Side - Dotted Container with Cards */}
                    <div className="relative min-h-[600px] rounded-xl bg-zinc-950 p-8 md:p-12 overflow-hidden">
                        {/* Dotted background pattern */}
                        <div
                            className="absolute inset-0 opacity-10"
                            style={{
                                backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
                                backgroundSize: '20px 20px',
                                color: '#ffffff',
                            }}
                        />

                        {/* Cards positioned with proper spacing */}
                        <div ref={containerRef} className="relative h-full">
                            {/* Card 1 - Top Left */}
                            <div ref={div1Ref} className="absolute -top-8 -left-8 z-10">
                                <Card className="w-[280px] bg-zinc-900/90 backdrop-blur-sm border-indigo-500/40 shadow-xl shadow-indigo-500/10 hover:shadow-2xl hover:shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-1 rounded-2xl">
                                    <CardHeader className="p-4 pb-0">
                                        <div className="size-10 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-2 ring-1 ring-indigo-500/20">
                                            <Activity className="size-5 text-indigo-400" />
                                        </div>
                                        <CardTitle className="text-lg text-indigo-50">Real-Time Insights</CardTitle>
                                    </CardHeader>
                                    <CardContent className="px-4 pb-2">
                                        <CardDescription className="text-sm leading-relaxed text-zinc-400">
                                            Stream live transaction data and monitor contract behavior.
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Card 2 - Bottom Center */}
                            <div ref={div2Ref} className="absolute -bottom-4 left-0 md:-bottom-8 md:left-1/2 z-10 md:-translate-x-full">
                                <Card className="w-[280px] bg-zinc-900/90 backdrop-blur-sm border-orange-500/40 shadow-xl shadow-orange-500/10 hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-300 hover:-translate-y-1 rounded-2xl">
                                    <CardHeader className="p-4 pb-0">
                                        <div className="size-10 rounded-lg bg-orange-500/10 flex items-center justify-center ring-1 ring-orange-500/20">
                                            <Code2 className="size-5 text-orange-400" />
                                        </div>
                                        <CardTitle className="text-lg text-orange-50">Local Contract Stream</CardTitle>
                                    </CardHeader>
                                    <CardContent className="px-4 pb-2">
                                        <CardDescription className="text-sm leading-relaxed text-zinc-400">
                                            Debug local interactions with instant metadata access.
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Card 3 - Right Center */}
                            <div ref={div3Ref} className="absolute top-1/2 -translate-y-1/2 z-10 -right-8">
                                <Card className="w-[280px] bg-zinc-900/90 backdrop-blur-sm border-purple-500/40 shadow-xl shadow-purple-500/10 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 rounded-2xl">
                                    <CardHeader className="p-4 pb-0">
                                        <div className="size-10 rounded-lg bg-purple-500/10 flex items-center justify-center mb-2 ring-1 ring-purple-500/20">
                                            <Zap className="size-5 text-purple-400" />
                                        </div>
                                        <CardTitle className="text-lg text-purple-50">Method Resolution</CardTitle>
                                    </CardHeader>
                                    <CardContent className="px-4 pb-2">
                                        <CardDescription className="text-sm leading-relaxed text-zinc-400">
                                            Decode method names in real-time execution flow.
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Animated Beams */}
                            <AnimatedBeam
                                containerRef={containerRef}
                                fromRef={div1Ref}
                                toRef={div2Ref}
                                curvature={200}
                                gradientStartColor="#818cf8"
                                gradientStopColor="#fb923c"
                                duration={4}
                            />
                            <AnimatedBeam
                                containerRef={containerRef}
                                fromRef={div2Ref}
                                toRef={div3Ref}
                                curvature={-180}
                                gradientStartColor="#fb923c"
                                gradientStopColor="#c084fc"
                                duration={3.5}
                                delay={0.5}
                            />
                            <AnimatedBeam
                                containerRef={containerRef}
                                fromRef={div1Ref}
                                toRef={div3Ref}
                                curvature={150}
                                gradientStartColor="#818cf8"
                                gradientStopColor="#c084fc"
                                duration={4.5}
                                delay={1}
                            />
                        </div>
                    </div>

                    {/* Right Side - Terminal Strips */}
                    <div className="flex flex-col gap-2 justify-start">
                        <div className="text-lg p-2 rounded-lg text-zinc-200 font-mono">~$ {">"} Commands ( 3 )</div>
                        <div className="bg-zinc-900/80 h-full rounded-lg p-2 space-y-2">
                            <TerminalStrip
                                title="Initialize Contract"
                                command="solana program deploy ./target/deploy/contract.so"
                                output="Program Id: 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU"
                            />
                            <TerminalStrip
                                title="Stream Transactions"
                                command="decasol stream --contract 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU"
                                output="Listening for transactions..."
                            />
                            <TerminalStrip
                                title="Decode Methods"
                                command="decasol decode --tx 5j7s8K9mN..."
                                output="Method: transfer_tokens | Args: [amount: 1000, recipient: ...]"
                            />
                        </div>
                    </div>
                </div>
            </div >
        </section >
    );
}
