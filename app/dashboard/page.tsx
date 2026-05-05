import MarketingChrome from "@/components/MarketingChrome";
import {
  DashboardModules,
  DashboardShowcase,
  FeatureGroupGrid,
  ProductIntroPage
} from "@/components/ProductSections";

export default function DashboardPage() {
  return (
    <MarketingChrome>
      <ProductIntroPage page="dashboard" />
      <DashboardShowcase />
      <DashboardModules />
      <FeatureGroupGrid />
    </MarketingChrome>
  );
}
