import Hero from "@/components/lp/Hero";
import ValueSection from "@/components/lp/ValueCards";
import GallerySection from "@/components/lp/GallerySection";
import FlowSection from "@/components/lp/FlowSection";
import StatementSection from "@/components/lp/StatementSection";
import RelevanceSection from "@/components/lp/RelevanceSection";
import FaqSection from "@/components/lp/FaqAccordion";
import FinalCtaSection from "@/components/lp/ClosingSection";

export default function Home() {
    return (
        <main className="min-h-screen bg-white">
            {/* 1. Hero */}
            <Hero />
            {/* 2. Value Experience */}
            <ValueSection />
            {/* 3. Gallery */}
            <GallerySection />
            {/* 4. Flow */}
            <FlowSection />
            {/* 5. Statement */}
            <StatementSection />
            {/* 6. Self Relevance */}
            <RelevanceSection />
            {/* 7. FAQ */}
            <FaqSection />
            {/* 8. Final CTA */}
            <FinalCtaSection />
        </main>
    );
}
