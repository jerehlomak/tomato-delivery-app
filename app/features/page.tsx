import { PageHeader } from "@/components/shared/PageHeader";
import { FeatureSection } from "@/components/home/FeatureSection";

export default function FeaturesPage() {
    return (
        <main>
            <PageHeader title="Our Features" items={[{ label: "Features" }]} />
            <FeatureSection />
            <div className="py-12 bg-gray-50 text-center">
                <p className="text-gray-500">More features coming soon...</p>
            </div>
        </main>
    );
}
