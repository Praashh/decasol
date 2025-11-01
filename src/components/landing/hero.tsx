"use client";

import Link from "next/link";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

export const Hero = () => {
  return (
    <main className="relative flex flex-col items-center px-4 pt-14 pb-14 md:min-h-[50rem] rounded-2xl overflow-hidden">

      <div className="flex flex-col items-center gap-6 text-center">
        <Badge variant="default" className="font-semibold">
          Trusted by many Solana devs
        </Badge>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-cooper font-semibold leading-tight max-w-4xl">
          Bringing{" "}
          <span className="px-1 py-px border-x-2 border-l-indigo-500 border-r-orange-500 bg-gradient-to-r from-indigo-500/20 via-transparent to-orange-500/20">
            Human Readability
          </span>{" "}
          to Smart Contracts
        </h1>

        <p className="max-w-3xl text-muted-foreground text-lg font-light">
          The Contract Method Name Registry suggested by{" "}
          <span className="text-foreground font-medium">Solana Labs</span>{" "}
          makes on-chain interactions intuitive by mapping cryptic contract calls
          to clear, <span className="text-foreground font-medium">human-friendly</span> names.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-4">
          <Button asChild className="px-10 sm:px-16 py-6">
            <Link href="/submit">Submit your method</Link>
          </Button>
          <Button asChild variant="secondary" className="px-10 sm:px-16 py-6">
            <Link href="/browse">Explore Registry</Link>
          </Button>
        </div>
      </div>

      <div className="relative w-full max-w-4xl aspect-video mt-16 rounded-xl overflow-hidden border border-accent ring-2 ring-secondary/40 bg-background shadow-2xl">
        <video
          src="https://res.cloudinary.com/dntlyvzyj/video/upload/v1762017197/Untitled_video_-_Made_with_Clipchamp_1_wniirr.mp4"
          autoPlay
          loop
          muted
          controls
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
        />
      </div>
    </main>
  );
};
