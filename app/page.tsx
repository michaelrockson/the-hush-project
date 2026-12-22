import { CostSection } from "@/features/landing/components/CostSection";
import { IllustrationSection } from "@/features/landing/components/IllustrationSection";
import { BenefitSection } from "@/features/landing/components/BenefitSection";
import { FounderNoteSection } from "@/features/landing/components/FounderNoteSection";
import { HeroSection } from "@/features/landing/components/HeroSection";
import { ProblemSection } from "@/features/landing/components/ProblemSection";
import { OutcomesSection } from "@/features/landing/components/OutcomesSection";
import { PreviewSection } from "@/features/landing/components/PreviewSection";
import { LandingLayout } from "@/layouts/landing/LandingLayout";

export default function Home() {
  return (
    <LandingLayout>
      <HeroSection />
      <IllustrationSection />
      <div aria-hidden className="h-24 border-b" />
      <ProblemSection />
      <CostSection />
      <BenefitSection />
      <PreviewSection />
      <OutcomesSection />
      <FounderNoteSection />
    </LandingLayout>
  );
}
