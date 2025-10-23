// import { Features } from "~/components/features";
"use client"
import { HeroGeometric } from "~/components/ui/shape-landing-hero";
import { HydrateClient } from "~/trpc/server";

export default async function Home() {

	return (
		<HydrateClient>
			<main className="bg-[#030303] bg-gradient-to-br from-indigo-500/[0.05] via-transparent to-rose-500/[0.05] min-h-screen w-[100%]">
			<HeroGeometric badge="For developers"
            title1 = "Know"
            title2 = "What Runs" />
		{/* <Features /> */}
		</main>
		</HydrateClient>
	);
}
