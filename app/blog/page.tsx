import { PageHeader } from "@/components/shared/PageHeader";
import { BlogSection } from "@/components/home/BlogSection";

export default function BlogPage() {
    return (
        <main>
            <PageHeader title="Our Blog" items={[{ label: "Blog" }]} />
            <BlogSection />
        </main>
    );
}
