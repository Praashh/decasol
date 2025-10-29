import { Activity, Code2 } from "lucide-react";
import { Navbar } from "~/components/landing/navbar";
import { DottedContainer } from "~/components/studio/dotted-container";
import { FeatureCard } from "~/components/studio/feature-card";
import { StudioHero } from "~/components/studio/studio-hero";

export default function StudioPage() {
    return (
        <main className="min-h-screen bg-background">
            {/* Navbar */}
            <div className="max-w-7xl mx-auto px-4 pt-6">
                <Navbar />
            </div>

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto w-full px-6">
                <StudioHero />
            </div>

            {/* Feature Cards */}
            {/* <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-6 mb-16">
                    <FeatureCard
                        icon={Activity}
                        title="Real-Time Insights"
                        description="Stream live transaction data, decode method names, and monitor your contract behavior as it happens on-chain."
                    />
                    <FeatureCard
                        icon={Code2}
                        title="Local Contract Stream"
                        description="Visualize and debug your local contract interactions with instant access to storage updates and execution metadata."
                    />
                </div>
            </div> */}

            {/* Dotted Container Section */}
            <div className="max-w-7xl mx-auto px-4">
                <DottedContainer />
            </div>
        </main>
    );
}