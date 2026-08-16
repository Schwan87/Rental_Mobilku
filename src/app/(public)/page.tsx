import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import WhyUsSection from "@/components/home/WhyUsSection";
import FeaturedCarsSection from "@/components/home/FeaturedCarsSection";
import PromoSliderSection from "@/components/home/PromoSliderSection";
import TestimonialSection from "@/components/home/TestimonialSection";
import FAQSection from "@/components/home/FAQSection";

export default function HomePage() {
  return (
    <div className="space-y-0">
      <HeroSection />
      <StatsSection />
      <WhyUsSection />
      <FeaturedCarsSection />
      <PromoSliderSection />
      <TestimonialSection />
      <FAQSection />
    </div>
  );
}
