import MarketingChrome from "@/components/MarketingChrome";
import {
  ProductIntroPage,
  ThemeShowcaseGrid
} from "@/components/ProductSections";
import { themeFamilies } from "../siteContent";

export default function ThemesPage() {
  return (
    <MarketingChrome>
      <ProductIntroPage page="themes" />
      <ThemeShowcaseGrid />
      <section className="content-section alt-section">
        <div className="section-kicker">Brand fit</div>
        <h2 className="section-title">One system, many restaurant personalities.</h2>
        <div className="theme-detail-list">
          {themeFamilies.map((family) => (
            <article key={family.name}>
              <span>{family.count}</span>
              <h3>{family.name}</h3>
              <p>{family.tone}</p>
            </article>
          ))}
        </div>
      </section>
    </MarketingChrome>
  );
}
