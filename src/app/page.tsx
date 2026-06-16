import { Hero } from "@/components/sections/hero";
import { CateringBento } from "@/components/sections/catering-bento";
import { SocialProof } from "@/components/sections/social-proof";
import { HowItWorks } from "@/components/sections/how-it-works";
import { PizzaFeature } from "@/components/sections/pizza-feature";
import { DeliStrip } from "@/components/sections/deli-strip";
import { QuoteSection } from "@/components/sections/quote-section";
import { HoursLocation } from "@/components/sections/hours-location";

export default function Home() {
  return (
    <>
      <Hero />
      <CateringBento />
      <SocialProof />
      <HowItWorks />
      <PizzaFeature />
      <DeliStrip />
      <QuoteSection />
      <HoursLocation />
    </>
  );
}
