import Hero from "@/components/lp/Hero";
import ValueCards from "@/components/lp/ValueCards";
import TeamGrid from "@/components/lp/TeamGrid";
import CareerFlow from "@/components/lp/CareerFlow";
import FaqAccordion from "@/components/lp/FaqAccordion";
import EntrySection from "@/components/lp/EntrySection";
import ClosingSection from "@/components/lp/ClosingSection";

export default function Home() {
    return (
        <main className="min-h-screen bg-white selection:bg-accent selection:text-primary-dark">
            <Hero />
            <ValueCards />
            <TeamGrid />
            <CareerFlow />
            <EntrySection />
            <FaqAccordion />
            <ClosingSection />
        </main>
    );
}
