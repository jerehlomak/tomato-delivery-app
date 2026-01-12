import { PageHeader } from "@/components/shared/PageHeader";
import { ProductSection } from "@/components/home/ProductSection";
import { TestimonialSection } from "@/components/home/TestimonialSection";

export default function ProductsPage() {
    return (
        <main>
            <PageHeader title="Our Products" items={[{ label: "Products" }]} />
            <ProductSection />
            {/* We reuse the product section. In a real app we might want to hide the "Our Organic Products" heading or change it, but for now this works as a clone of the structure. */}
            <TestimonialSection />
        </main>
    );
}
