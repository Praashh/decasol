// import { Features } from "~/components/features";
import { HeroGeometric } from "~/components/ui/shape-landing-hero";
import { HydrateClient } from "~/trpc/server";

export default async function Home() {

	return (
		<HydrateClient>
			<main className="bg-[#030303] bg-gradient-to-br from-indigo-500/[0.05] via-transparent to-rose-500/[0.05] min-h-screen w-[100%]">
			<HeroGeometric badge="For developers"
            title1 = "Vercel but"
            title2 = "for web3" />
		{/* <Features /> */}
		</main>
		</HydrateClient>
	);
}
