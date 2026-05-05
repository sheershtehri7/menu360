import MarketingChrome from "@/components/MarketingChrome";
import {
  DashboardModules,
  DashboardShowcase,
  FeatureGroupGrid,
  JourneyStrip,
  ProductIntroPage,
  ProofBand,
  ThemeShowcaseGrid
} from "@/components/ProductSections";

export default function ProductPage() {
  return (
    <MarketingChrome>
      <ProductIntroPage page="product" />
      <ProofBand />
      <JourneyStrip />
      <FeatureGroupGrid />
      <DashboardShowcase />
      <DashboardModules />
      <ThemeShowcaseGrid />
    </MarketingChrome>
  );
}
