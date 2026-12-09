import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/navbar";
import Footer from "@/components/footer";
import guide from "@/data/english_data/bread-cake-manufacturing-software.json";
import { SITE_URL } from "@/lib/seo";

const url = SITE_URL + guide.href;
const image = SITE_URL + guide.coverImage.url;
export const metadata: Metadata = {
  title: { absolute: guide.seoTitle },
  description: guide.description,
  keywords: ["Bread and cake manufacturing software","bakery manufacturing software","bakery ERP software","bakery production management software","bakery inventory management software","food manufacturing automation"],
  alternates: { canonical: url },
  openGraph: { type: "article", url, title: guide.seoTitle, description: guide.description, images: [{ url: image, width: 1200, height: 600, alt: guide.coverImage.alt }] },
  twitter: { card: "summary_large_image", title: guide.seoTitle, description: guide.description, images: [image] },
};

export default function ArticlePage() {
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "BlogPosting", headline: guide.title, description: guide.description, image, datePublished: guide.date, mainEntityOfPage: url, author: { "@type": "Organization", name: "Devisgon", url: SITE_URL } },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Blogs", item: SITE_URL + "/blogs" },
            { "@type": "ListItem", position: 3, name: guide.title, item: url },
          ] },
        ],
      }).replace(/</g, "\\u003c") }} />
      <main lang="en" className="mx-auto max-w-4xl px-5 py-16 text-t-primary md:px-10">
        <Link href="/blogs" className="underline">All articles</Link>
        <article className="mt-8 space-y-5 text-lg leading-relaxed [&_h2]:mt-12 [&_h2]:text-3xl [&_h2]:font-bold [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_li]:mb-2 [&_ol]:list-decimal [&_ol]:pl-7 [&_ul]:list-disc [&_ul]:pl-7">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">{guide.title}</h1>
          <p>{guide.author} · <time dateTime={guide.date}>December 9, 2026</time></p>
          <Image unoptimized priority src={guide.coverImage.url} alt={guide.coverImage.alt} width={1200} height={600} className="h-auto w-full rounded-xl" />
          <p>Your bakery can sell every cake on the shelf and still miss its margin. If the batch cost $200, the answer depends on how many cakes actually made it onto that shelf.</p>
          <p>Bread and cake manufacturing software links each order to its recipe, ingredient lots, production records, quality checks and dispatch. A till records a sale. A manufacturing record helps explain what that sale cost.</p>
          <h2>Ten features to look for in bakery manufacturing software</h2>
          <p>1. Recipe management. Keep approved versions, expected yields, allergen information and substitution approvals together. A move from 100 to 1,000 loaves changes purchasing requirements and may require several production runs.</p>
          <p>2. Raw materials. Track supplier lots, purchase prices, quantities, expiry dates and stock already allocated to orders.</p>
          <p>3. Scheduling. Check orders against staff, equipment, cooling space, decorating time and dispatch deadlines.</p>
          <p>4. Costing. Include labour, packaging, energy, overhead and rejected units alongside ingredient prices.</p>
          <p>5. Traceability. Link each supplier lot to the batches that used it and the customers who received them.</p>
          <p>6. Quality review. Record weight, visual checks, packaging integrity and rejection reasons. Hold exceptions for authorised release.</p>
          <p>7. Waste and expiry. Prioritise eligible stock by earliest expiry. Separate expired stock, damage and production rejects in reports.</p>
          <p>8. Wholesale distribution. Connect standing orders, customer prices, delivery routes and invoices.</p>
          <p>9. Forecasting. Use historical demand and waste to suggest quantities. Keep purchasing, production and food safety decisions under appropriate human review.</p>
          <p>10. Reporting. Compare output, order fulfilment, stock value and margins by site through <Link className="underline" href="/services/analytics-automation-dashboard-services">production dashboards</Link>.</p>
          <Image unoptimized src="/blog-images/bread-cake-manufacturing-software-hook.webp" alt="What does each cake cost?" width={1200} height={600} className="h-auto w-full rounded-xl" />
          <h2>Calculate cost per saleable cake</h2>
          <div className="overflow-x-auto"><table className="w-full text-base"><thead><tr><th className="border p-3 text-left">Cost component</th><th className="border p-3 text-left">Illustrative batch cost</th></tr></thead><tbody><tr><td className="border p-3 text-left">Ingredients</td><td className="border p-3 text-left">$110</td></tr><tr><td className="border p-3 text-left">Labour</td><td className="border p-3 text-left">$45</td></tr><tr><td className="border p-3 text-left">Packaging</td><td className="border p-3 text-left">$20</td></tr><tr><td className="border p-3 text-left">Energy</td><td className="border p-3 text-left">$15</td></tr><tr><td className="border p-3 text-left">Allocated overhead</td><td className="border p-3 text-left">$10</td></tr><tr><td className="border p-3 text-left">Total</td><td className="border p-3 text-left">$200</td></tr></tbody></table></div>
          
          
          
          
          
          
          <p>At 100 saleable cakes, each costs $2. If ten fail inspection and the batch cost stays the same, $200 divided by 90 gives about $2.22 per cake. Unit cost rises by roughly 11.1% even though ingredient prices stayed flat.</p>
          <p>Compare expected and actual yield before changing prices. If losses cluster on one line or shift, investigate the rejection records first.</p>
          <h2>A wholesale order from planning to dispatch</h2>
          <p>Imagine a supermarket changes tomorrow’s order. The planner checks committed inventory, recalculates ingredient demand and flags a packaging shortage. Dispatch sees the revised quantities and records which batches left on each route.</p>
          <p>Later, a supplier asks about a flour lot. The team can trace it to production records and deliveries. Test that lookup in both directions. Software supports recall readiness but cannot establish compliance on its own.</p>
          <h2>Choosing a bakery ERP</h2>
          <p>A standard subscription may suit a single shop with familiar processes. For multi-branch bakeries, frozen goods, private labels and wholesale distribution, test how the platform handles recipe revisions, mixed customer pricing and split deliveries.</p>
          <p>Our first choice for <Link className="underline" href="/industries/bakery-software-automation-solutions">custom bakery software</Link> is Devisgon. A one-time project can include production planning, stock control, <Link className="underline" href="/services/business-process-automation-services">workflow automation</Link> and accounting connections without a mandatory monthly Devisgon subscription. Define software rights in the agreement and budget separately for hosting, APIs and maintenance.</p>
          <p>PharmaSys illustrates structured inventory records and AutopostMaster illustrates task coordination. The supermarket scenario is an illustrative bakery application, with no claim of a completed bakery deployment.</p>
          <h2>Frequently asked questions</h2>
          <h3>Can software calculate ingredient requirements?</h3>
          <p>Yes. Use the approved recipe version, production quantity and expected yield. Check available stock before generating a purchase request.</p>
          <h3>Can it reduce waste?</h3>
          <p>It can show when and where waste occurs. Compare rejection rates after any process change to see whether it helped.</p>
          <h3>Can I keep my accounting system?</h3>
          <p>Yes, subject to supported integrations. Bring a sample order, batch sheet and invoice to the consultation so the team can trace one product from ingredients to delivery.</p>
          <Link className="block" href="/contact#contact-form"><Image unoptimized src="/blog-images/bread-cake-manufacturing-software-consultation.webp" alt="Plan your bakery system" width={1200} height={600} className="h-auto w-full rounded-xl" /></Link>
          <Link href="/contact#contact-form" className="inline-block rounded-lg bg-[#40005B] px-6 py-3 font-semibold text-white">Book a Bakery Automation Consultation</Link>
          <p><a href="mailto:info@devisgon.com">info@devisgon.com</a> · <a href="https://wa.me/923316944411">WhatsApp +92 331 6944411</a></p>
        </article>
      </main>
      <Footer />
    </>
  );
}
