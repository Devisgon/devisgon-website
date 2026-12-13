import hvacOperations from "@/data/english_data/ai-for-hvac-companies.json";
import electricalOperations from "@/data/english_data/how-ai-is-helping-electrical-companies.json";
import plumbingOperations from "@/data/english_data/ai-automation-for-plumbing-businesses.json";
import mechanicOperations from "@/data/english_data/automation-for-mechanics.json";
import tradeOperations from "@/data/english_data/trade-business-automation.json";
import demandSphereGuide from "@/data/english_data/demandsphere-platform-features.json";
import voiceAgentGuide from "@/data/english_data/ai-voice-agent-development-services.json";
import powerAutomateGuide from "@/data/english_data/power-automate-services.json";
import dashboardGuide from "@/data/english_data/dashboard-development-company.json";
import agencyProposalGuide from "@/data/english_data/ai-proposal-automation-solutions-for-agencies.json";
import odooErp from "@/data/english_data/odoo-erp-development.json";
import cateringOperations from "@/data/english_data/catering-operations-automation.json";
import hvacCustomerService from "@/data/english_data/ai-customer-service-automation-hvac-companies.json";
import nestDevelopment from "@/data/english_data/nestjs-development-agency.json";
import accountingWorkflows from "@/data/english_data/accounting-workflow-automation-software.json";
import batchGuide0 from "@/data/english_data/ai-automation-gym-management.json";
import batchGuide1 from "@/data/english_data/ai-receptionist-for-painters.json";
import batchGuide2 from "@/data/english_data/mvp-development-for-saas-startups.json";
import batchGuide3 from "@/data/english_data/amazon-dynamodb-development-company.json";
import batchGuide4 from "@/data/english_data/business-automation-software-development.json";
import guideDec0 from "@/data/english_data/saas-mvp-development-services.json";
import guideDec1 from "@/data/english_data/ai-meeting-assistant-bookkeeping-firms.json";
import guideDec2 from "@/data/english_data/ai-property-management-software.json";
import guideDec3 from "@/data/english_data/bread-cake-manufacturing-software.json";
import guideDec4 from "@/data/english_data/mobile-app-backend-integration-services.json";
import supabaseBackend from "@/data/english_data/supabase-backend-development-services.json";
import paintingLeads from "@/data/english_data/ai-lead-generation-automation-painting-business.json";
import apparelCosts from "@/data/english_data/apparel-purchase-cost-management-automation.json";
import securityBudget from "@/data/english_data/web-app-api-vulnerability-assessment-cost.json";
import processPricing from "@/data/english_data/business-process-optimization-services-pricing.json";
import mvpServiceGuide from "@/data/english_data/affordable-mvp-development-services-for-non-technical-founders.json";
import awsServiceGuide from "@/data/english_data/aws-devops-automation-services-usa.json";
import trainingServiceGuide from "@/data/english_data/ai-model-training-services.json";
import infraServiceGuide from "@/data/english_data/infrastructure-automation-services.json";
import designServiceGuide from "@/data/english_data/digital-product-design-services.json";
import databaseGuide from "@/data/english_data/database-guide.json";
import proposalGuide from "@/data/english_data/proposal-guide.json";
import psychGuide from "@/data/english_data/psych-guide.json";
import grainGuide from "@/data/english_data/grain-guide.json";
import hotelGuide from "@/data/english_data/hotel-guide.json";
import analyticsGuide from "@/data/english_data/analytics-guide.json";
import demandGuide from "@/data/english_data/demand-guide.json";
import discoveryGuide from "@/data/english_data/discovery-guide.json";
import lowCodeGuide from "@/data/english_data/low-code-guide.json";
import wireframingGuide from "@/data/english_data/wireframing-guide.json";
import hvacGuide from "@/data/english_data/hvac-software-guide.json";
import prototypeServices from "@/data/english_data/wireframing-and-prototyping-services.json";
import manualTesting from "@/data/english_data/manual-software-testing-services.json";
import mobileBackend from "@/data/english_data/mobile-app-backend-development-services.json";
import computerVision from "@/data/english_data/custom-computer-vision-development-services.json";
import { getPayload } from "payload";
import config from "@payload-config";
import { CategoryNav } from "./blogs_ui";
import { unstable_cache } from "next/cache";
import { getCachedLanguage } from "@/lib/language";
import { translateTextForLanguage } from "@/lib/blog-language";

export type Blog = {
  id?: string | number;
  title: string;
  slug: string;
  category: string;
  author?: string;
  content: unknown;
  coverImage?: { url: string; alt?: string; updatedAt?: string };
  date: string;
  status: string;
  language?: string;
};

interface BlogListPageProps {
  limit?: number;
}

const getPublishedBlogs = unstable_cache(
  async (_lang: string, limit?: number) => {
    const payload = await getPayload({ config });
    /* eslint-disable @typescript-eslint/no-explicit-any */
    const result = (await (payload as any).find({
      collection: "blogs",
      depth: 1,
      select: { slug: true, title: true, category: true, author: true, date: true, coverImage: true },
      limit: limit ?? 0,
      pagination: Boolean(limit),
      sort: "-date",
      where: {
        status: { equals: "published" },
      },
    })) as { docs: Blog[] };

    return result.docs;
  },
  ["published-blogs"],
  { revalidate: 300 },
);

export default async function BlogListPage({ limit }: BlogListPageProps = {}) {
  const lang = await getCachedLanguage();
  const cmsBlogs = await getPublishedBlogs(lang, limit);
  const guides = [hvacOperations, electricalOperations, plumbingOperations, mechanicOperations, tradeOperations, demandSphereGuide, voiceAgentGuide, powerAutomateGuide, dashboardGuide, agencyProposalGuide, odooErp, cateringOperations, hvacCustomerService, nestDevelopment, accountingWorkflows, guideDec0, guideDec1, guideDec2, guideDec3, guideDec4, batchGuide0, batchGuide1, batchGuide2, batchGuide3, batchGuide4, processPricing, securityBudget, apparelCosts, paintingLeads, supabaseBackend, designServiceGuide, infraServiceGuide, trainingServiceGuide, awsServiceGuide, mvpServiceGuide, databaseGuide, proposalGuide, psychGuide, grainGuide, hotelGuide, analyticsGuide, demandGuide, discoveryGuide, lowCodeGuide, wireframingGuide, hvacGuide];
  guides.push(prototypeServices, manualTesting, mobileBackend, computerVision);
  const guideSlugs = new Set(guides.map((guide) => guide.slug));
  const blogs = [...guides, ...cmsBlogs.filter((blog) => !guideSlugs.has(blog.slug))]
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .slice(0, limit || undefined);
  const translatedBlogs = await Promise.all(
    blogs.map(async (blog) => ({
      ...blog,
      title: await translateTextForLanguage(blog.title, lang),
      category: await translateTextForLanguage(blog.category, lang),
      author: await translateTextForLanguage(blog.author || "", lang),
    })),
  );

  const categories = [
    "All",
    ...Array.from(new Set(translatedBlogs.map((b: Blog) => b.category))),
  ];

  return <CategoryNav key={lang} blogs={translatedBlogs} categories={categories} lang={lang} showViewMore={Boolean(limit)} />;
}
