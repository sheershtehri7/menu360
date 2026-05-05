import { CheckCircle2, QrCode, ShoppingCart, Timer, Utensils } from "lucide-react";
import Image from "next/image";
import MarketingChrome from "@/components/MarketingChrome";
import {
  JourneyStrip,
  ProductIntroPage
} from "@/components/ProductSections";

const flow = [
  { icon: QrCode, title: "Table QR", copy: "Each QR opens /menu/{restaurantSlug}?table=7 so the order keeps table context." },
  { icon: Utensils, title: "Themed menu", copy: "Guests browse a branded menu with categories, search, photos, and visual dish previews." },
  { icon: ShoppingCart, title: "Cart clarity", copy: "Items, notes, tax, and total are visible before the order is placed." },
  { icon: Timer, title: "Live status", copy: "Placed, accepted, preparing, ready, completed, or rejected updates reach the guest in real time." },
  { icon: CheckCircle2, title: "Staff control", copy: "Restaurants can accept, reject, confirm cash, and progress orders from the dashboard." }
];

export default function OrderingPage() {
  return (
    <MarketingChrome>
      <ProductIntroPage page="ordering" />
      <section className="content-section">
        <div className="module-grid ordering-grid">
          {flow.map((item) => {
            const Icon = item.icon;
            return (
              <article className="module-card" key={item.title}>
                <Icon size={30} />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            );
          })}
        </div>
      </section>
      <JourneyStrip />
      <section className="media-story">
        <div>
          <div className="section-kicker">Order confidence</div>
          <h2>Clear table context, clear cart, clear kitchen status.</h2>
          <p>
            Guests always know what they ordered, what table they are on, and where the order stands.
            Staff can move each ticket through a simple live workflow.
          </p>
        </div>
        <div className="qr-placeholder qr-composite">
          <Image src="/images/dining-table.jpg" alt="Restaurant table ready for QR ordering" fill sizes="(max-width: 1060px) 100vw, 42vw" />
          <div className="qr-card" aria-hidden="true">
            <div className="qr-mark">
              {Array.from({ length: 25 }).map((_, index) => (
                <i key={index} />
              ))}
            </div>
            <span>Table 07</span>
          </div>
          <div className="order-ticket">
            <strong>₹1,420</strong>
            <span>3 items · preparing</span>
          </div>
        </div>
      </section>
    </MarketingChrome>
  );
}
