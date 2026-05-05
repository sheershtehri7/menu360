import MarketingChrome from "@/components/MarketingChrome";
import {
  PricingCards,
  ProductIntroPage,
  RoadmapHonesty
} from "@/components/ProductSections";

export default function PricingPage() {
  return (
    <MarketingChrome>
      <ProductIntroPage page="pricing" />
      <PricingCards />
      <RoadmapHonesty />
    </MarketingChrome>
  );
}
