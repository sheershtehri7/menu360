import { Camera, Image, Rotate3D } from "lucide-react";
import MarketingChrome from "@/components/MarketingChrome";
import ARScene from "@/components/ARScene";
import {
  DemoAssetGrid,
  ProductIntroPage,
  ThemeShowcaseGrid
} from "@/components/ProductSections";

const tiers = [
  {
    icon: Image,
    title: "Tier 1: Tilt preview",
    copy: "A single dish photo gets a subtle parallax/tilt effect so even basic menus feel alive."
  },
  {
    icon: Camera,
    title: "Tier 2: Swipe gallery",
    copy: "Two to four angles become a tactile image sequence for plating, portion, and garnish exploration."
  },
  {
    icon: Rotate3D,
    title: "Tier 3: True 360° + AR",
    copy: "Drag, rotate, zoom, and place the dish in your space with live AR. The product's clearest differentiator."
  }
];

export default function VisualsPage() {
  return (
    <MarketingChrome>
      <ProductIntroPage page="visuals" />
      <section className="content-section">
        <div className="visual-tier-grid">
          {tiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <article className="visual-tier" key={tier.title}>
                <Icon size={38} />
                <h3>{tier.title}</h3>
                <p>{tier.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Live 3D / AR demo section */}
      <section className="media-story">
        <div>
          <div className="section-kicker">Live 3D demo</div>
          <h2>Drag it, spin it, place it on your table.</h2>
          <p>
            This is the exact same 3D AR viewer your guests get inside the QR menu.
            Rotate the dish, zoom into the plating, or tap <strong>View in your space</strong> on
            a mobile device to place it on your actual table using AR.
          </p>
        </div>
        <div className="visuals-ar-widget">
          <ARScene />
        </div>
      </section>

      <DemoAssetGrid />
      <ThemeShowcaseGrid />
    </MarketingChrome>
  );
}
