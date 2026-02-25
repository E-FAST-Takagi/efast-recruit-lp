import Hero from "@/components/lp/Hero";
import ValueSection from "@/components/lp/ValueCards";
import GallerySection from "@/components/lp/GallerySection";
import FlowSection from "@/components/lp/FlowSection";
import StatementSection from "@/components/lp/StatementSection";
import RelevanceSection from "@/components/lp/RelevanceSection";
import BenefitsSection from "@/components/lp/BenefitsSection";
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
            {/* 7. Benefits */}
            <BenefitsSection />
            {/* 8. FAQ */}
            <FaqSection />
            {/* 9. Final CTA */}
            <FinalCtaSection />
        </main>
    );
}

