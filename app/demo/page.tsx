import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import MarketingChrome from "@/components/MarketingChrome";
import {
  DemoAssetGrid,
  ProductIntroPage,
  RoadmapHonesty
} from "@/components/ProductSections";

export default function DemoPage() {
  return (
    <MarketingChrome>
      <ProductIntroPage page="demo" />
      <DemoAssetGrid />
      <section className="contact-section">
        <div>
          <div className="section-kicker">Book demo</div>
          <h2>Tell us about your restaurant and the menu you want to launch.</h2>
          <p>
            Share your current menu setup, table count, and visual goals. We will help map
            the first version: QR menu, ordering, themes, 360° dishes, or AR preview.
          </p>
        </div>
        <form className="demo-form">
          <input placeholder="Restaurant name" />
          <input placeholder="Owner name" />
          <input placeholder="Phone / WhatsApp" />
          <input placeholder="City" />
          <select defaultValue="">
            <option value="" disabled>Current menu format</option>
            <option>PDF menu</option>
            <option>Printed menu</option>
            <option>WhatsApp ordering</option>
            <option>Existing QR menu</option>
          </select>
          <textarea placeholder="What do you want to launch first?" rows={4} />
          <Link className="primary-btn" href="mailto:hello@menu360.in">
            Send enquiry <ArrowUpRight size={18} />
          </Link>
        </form>
      </section>
      <RoadmapHonesty />
    </MarketingChrome>
  );
}
