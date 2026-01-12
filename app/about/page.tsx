import { PageHeader } from "@/components/shared/PageHeader";
import { AboutSection } from "@/components/home/AboutSection";
import { FeatureSection } from "@/components/home/FeatureSection";

export default function AboutPage() {
    return (
        <main>
            <PageHeader title="About Us" items={[{ label: "About Us" }]} />
            <AboutSection />
            <FeatureSection />
            {/* We can add a Team Section or "Firm Visit" banner here if needed */}
            <div className="py-20 bg-primary/5">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-4">Visit Our Firm</h2>
                    <p className="max-w-2xl mx-auto text-gray-500">
                        Come see how we grow our organic food with love and care.
                    </p>
                </div>
            </div>
        </main>
    );
}
