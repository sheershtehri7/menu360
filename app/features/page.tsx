import MarketingChrome from "@/components/MarketingChrome";
import {
  DashboardModules,
  FeatureGroupGrid,
  JourneyStrip,
  PillarGrid,
  ProductIntroPage,
  RoadmapHonesty
} from "@/components/ProductSections";

export default function FeaturesPage() {
  return (
    <MarketingChrome>
      <ProductIntroPage page="features" />
      <PillarGrid />
      <FeatureGroupGrid />
      <JourneyStrip />
      <DashboardModules />
      <RoadmapHonesty />
    </MarketingChrome>
  );
}
