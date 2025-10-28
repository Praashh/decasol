import { Dithering } from "@paper-design/shaders-react";
import { Faq } from "~/components/landing/faq";
import { Features } from "~/components/landing/features";
import { Footer } from "~/components/landing/footer";
import { Hero } from "~/components/landing/hero";
import { Navbar } from "~/components/landing/navbar";
import { HydrateClient } from "~/trpc/server";

export default async function Home() {
	return (
		<HydrateClient>
			<main className="min-h-screen max-h-fit overflow-hidden">
				<div className="absolute inset-0 z-[-1]">
					<Dithering
						className="h-[52rem] lg:h-[75rem] w-full"
						colorFront="#ffffff15"
						shape="warp"
						type="4x4"
						size={.8}
						speed={0.24}
						scale={0.6}
						rotation={360}
						offsetX={0.76}
					/>
				</div>
				<div className="relative pt-6 ">
					{/* <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-background w-[200vw] h-[10rem] blur-[2em] z-[-1] "></div> */}
					<div className="absolute top-20 lg:-top-20 left-1/2 -translate-x-1/2 bg-background w-xl aspect-square lg:w-3xl lg:h-[40rem] blur-[3em] z-[-1] rounded-full"></div>

					<div className="max-w-7xl z-[50] px-4 mx-auto">
						<Navbar />
					</div>
					<Hero />
					<div className="max-w-7xl z-[50] px-4 mx-auto">
						<Features />
						<Faq />
					</div>
					<Footer />
				</div>
			</main>
		</HydrateClient>
	);
}
