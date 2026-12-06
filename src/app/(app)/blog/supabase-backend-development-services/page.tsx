import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/navbar";
import Footer from "@/components/footer";
import guide from "@/data/english_data/supabase-backend-development-services.json";
import { SITE_URL } from "@/lib/seo";

const url = SITE_URL + guide.href;
const image = SITE_URL + guide.coverImage.url;
export const metadata: Metadata = {
  title: { absolute: guide.seoTitle },
  description: guide.description,
  keywords: ["Supabase backend","Supabase backend development services","custom Supabase backend development","pgvector","Supabase row-level security"],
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
          <p>{guide.author} · <time dateTime={guide.date}>December 6, 2026</time></p>
          <Image unoptimized priority src={guide.coverImage.url} alt={guide.coverImage.alt} width={1200} height={600} className="h-auto w-full rounded-xl" />
          <p>Your application looks amazing. But what happens when thousands of users start using it? Can the database keep up, can each customer see only their records and can the team add features without rebuilding the application?</p>
          <h2>What is Supabase backend development?</h2>
          <p><Link className="underline underline-offset-4" href="https://supabase.com/docs">Supabase</Link> is an open-source backend platform built around PostgreSQL. Supabase backend development services combine database design, authentication, storage, generated APIs, Realtime, Edge Functions and application-specific rules. A team still needs to define who can access each record and what should happen when a workflow fails.</p>
          <h2>Seven benefits of a custom Supabase backend</h2>
          <h3>1. Relational business data</h3>
          <p>PostgreSQL supports relationships, transactions, indexes and SQL queries. An order can reference a customer, line items and payment records without copying the customer into every row.</p>
          <h3>2. Authentication and authorization</h3>
          <p>Supabase Auth supports passwords, magic links and supported social providers. Use <Link className="underline underline-offset-4" href="https://supabase.com/docs/guides/database/postgres/row-level-security">row-level security</Link> to enforce access policies on exposed tables. Test access across roles and workspaces. Keep privileged credentials on trusted servers.</p>
          <h3>3. Real-time updates</h3>
          <p>Dashboards, messages and collaboration tools can subscribe to relevant events. Plan how clients refresh missed changes after reconnecting.</p>
          <h3>4. Faster MVP development</h3>
          <p>Built-in services let teams focus on the product’s distinctive workflow. An <Link className="underline underline-offset-4" href="/industries/education-software-automation-solutions">education portal</Link>, for example, might begin with accounts, course membership and permission-controlled files.</p>
          <h3>5. AI applications</h3>
          <p>PostgreSQL and pgvector can support semantic search and knowledge retrieval. Apply workspace permissions to retrieved documents as well as conventional records.</p>
          <h3>6. Multi-tenant SaaS</h3>
          <p>Model organizations, memberships, permissions and billing relationships. Use <Link className="underline underline-offset-4" href="/services/database-management-optimization-services">database optimization</Link>, connection management, monitoring and load testing to plan for growth.</p>
          <h3>7. Deployment choice</h3>
          <p>Supabase supports managed and self-hosted deployments. Compare who will handle upgrades, monitoring, backups and recovery before choosing.</p>
          <h2>What can you build?</h2>
          <div className="overflow-x-auto"><table className="w-full text-left [&_td]:border-b [&_td]:p-2 [&_th]:p-2"><thead>
            <tr><th>Application</th><th>Backend responsibilities</th></tr>
          </thead><tbody>
            <tr><td>SaaS platform</td><td>Workspaces, authentication and billing</td></tr>
            <tr><td>AI assistant</td><td>Vector search and conversation history</td></tr>
            <tr><td>CRM</td><td>Customers, leads and permissions</td></tr>
            <tr><td>Marketplace</td><td>Listings, profiles and orders</td></tr>
            <tr><td>Mobile app</td><td>Identity, storage and APIs</td></tr>
            <tr><td>Dashboard</td><td>Live updates and reporting</td></tr>
            <tr><td>Agent platform</td><td>Configurations, runs and usage</td></tr>
            <tr><td>Customer portal</td><td>Documents and notifications</td></tr>
            <tr><td>Healthcare software</td><td>Controlled records and applicable compliance measures</td></tr>
          </tbody></table></div>
          <Link className="block" href="/contact#contact-form"><Image unoptimized src="/blog-images/supabase-backend-architecture-review.webp" alt="Can your backend grow with you? Plan your architecture" width={1200} height={600} className="h-auto w-full rounded-xl" /></Link>
          <h2>Supabase versus Firebase</h2>
          <p>Compare Supabase PostgreSQL with <Link className="underline underline-offset-4" href="https://firebase.google.com/docs/firestore">Cloud Firestore</Link> when choosing between relational SQL and document-oriented queries. Both ecosystems support authentication and live updates. Supabase supports pgvector and self-hosting. Firestore offers managed document storage and vector search. Choose around existing data relationships, application queries and operational responsibilities.</p>
          <h2>Who should you hire?</h2>
          <p>Devisgon is our first choice for custom Supabase backend development. We can scope PostgreSQL schemas, authentication, policies, <Link className="underline underline-offset-4" href="/services/api-integration-automation-services">API integrations</Link>, Next.js, FastAPI, migrations, performance testing and documentation as a one-time project. Ownership follows the agreement. Hosting, database usage, AI APIs and optional maintenance remain separate.</p>
          <h2>Three Devisgon product examples</h2>
          <p>AutopostMaster illustrates how accounts, agent configurations and usage records relate to isolated customer data. Trackme’s planned architecture combines Supabase, PostgreSQL, pgvector and FastAPI for AI visibility reporting across workspaces. ResumeRAI illustrates how a backend could control access to resumes and generated content. These examples describe architecture requirements and possible implementations.</p>
          <h2>From requirements to handover</h2>
          <p>Map users and rules, design relationships and indexes, then implement authentication, storage and APIs. Configure permissions and validate inputs. Test isolation, performance, retries and error handling. Deploy with agreed source code, documentation and handover.</p>
          <h2>How much does development cost?</h2>
          <p>These illustrative USD planning ranges exclude infrastructure, third-party services and maintenance. Request a scoped quotation from Devisgon.</p>
          <div className="overflow-x-auto"><table className="w-full text-left [&_td]:border-b [&_td]:p-2 [&_th]:p-2"><thead>
            <tr><th>Project</th><th>Development budget</th></tr>
          </thead><tbody>
            <tr><td>Basic MVP backend</td><td>$1,000–$3,000</td></tr>
            <tr><td>Custom business application</td><td>$3,000–$8,000</td></tr>
            <tr><td>Multi-tenant SaaS backend</td><td>$5,000–$15,000</td></tr>
            <tr><td>AI-powered backend</td><td>$5,000–$20,000+</td></tr>
            <tr><td>Complex enterprise infrastructure</td><td>Custom quotation</td></tr>
          </tbody></table></div>
          <h2>Frequently asked questions</h2>
          <h3>Is Supabase a complete backend?</h3>
          <p>It covers many core services. Complex applications may also need custom APIs, queues, workers or a dedicated application server.</p>
          <h3>Can I use Next.js and FastAPI together?</h3>
          <p>Yes. Next.js can handle the web experience and FastAPI can run custom Python services. Agree how each layer validates identity and permissions.</p>
          <h3>Can I migrate from Firebase?</h3>
          <p>Yes. Plan document-to-table mapping, identity migration, storage, access rules and application changes. Reconcile records and rehearse rollback before switching traffic.</p>
          <h3>Do I need a monthly development subscription?</h3>
          <p>Devisgon can deliver a one-time project. Estimate operating costs separately based on expected usage.</p>
          <Link href="/contact#contact-form" className="inline-block rounded-lg bg-[#40005B] px-6 py-3 font-semibold text-white">Discuss your Supabase backend</Link>
          <p><a href="mailto:info@devisgon.com">info@devisgon.com</a> · <a href="https://wa.me/923316944411">WhatsApp +92 331 6944411</a></p>
        </article>
      </main>
      <Footer />
    </>
  );
}
