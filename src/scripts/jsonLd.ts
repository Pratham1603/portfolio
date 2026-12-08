import siteNavigation from "@/data/siteNavigation";
import certificationsData from "@/data/certificationsData";
import { siteConfig } from "@/config/site.config";

const SITE_URL = siteConfig.siteUrl;
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const EDUCATION_ID = `${SITE_URL}/#ltce`;

const toAbsoluteUrl = (path: string) => {
  if (!path) return SITE_URL;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
};

const sameAs = [
  siteConfig.social.twitter,
  siteConfig.social.linkedin,
  siteConfig.social.github,
  siteConfig.social.medium,
  siteConfig.social.instagram,
].filter(Boolean);

const knowsAbout = [
  "Agentic AI",
  "AI Agent Engineering",
  "Large Language Models (LLMs)",
  "Retrieval-Augmented Generation (RAG)",
  "Model Context Protocol (MCP)",
  "AI Engineering",
  "Python",
  "FastAPI",
  "LangGraph",
  "LangChain",
  "LangSmith",
  "Qdrant",
  "Vector Databases",
  "AI Evaluations",
  "LLM Observability",
  "LLMOps",
  "Docker",
  "Computer Vision",
  "Vision Transformers",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": EDUCATION_ID,
      name: "Lokmanya Tilak College of Engineering",
      department: {
        "@type": "EducationalOrganization",
        name: "Computer Science Engineering (AI & ML)",
      },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: siteConfig.name,
      alternateName: "Pratham",
      jobTitle: "AI Agent Engineer",
      description:
        "AI Agent Engineer specializing in Agentic AI, LLMs, Retrieval-Augmented Generation (RAG), Model Context Protocol (MCP), evaluations, and scalable FastAPI backends.",
      url: SITE_URL,
      image: `${SITE_URL}${siteConfig.avatar}`,
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      alumniOf: {
        "@id": EDUCATION_ID,
      },
      knowsAbout,
      hasCredential: certificationsData.map((cert) => ({
        "@type": "EducationalOccupationalCredential",
        name: cert.title,
        ...(cert.category ? { credentialCategory: cert.category } : {}),
        recognizedBy: {
          "@type": "Organization",
          name: cert.issuer,
        },
        ...(cert.credentialUrl ? { url: toAbsoluteUrl(cert.credentialUrl) } : {}),
      })),
      sameAs,
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: siteConfig.name,
      description: siteConfig.seo.defaultDescription,
      publisher: {
        "@id": PERSON_ID,
      },
      inLanguage: "en-US",
    },
    ...siteNavigation.map((item, index) => ({
      "@type": "SiteNavigationElement",
      "@id": `${SITE_URL}/#site-navigation-${index + 1}`,
      name: item.name,
      description: item.description,
      url: toAbsoluteUrl(item.path),
    })),
  ],
};

export default jsonLd;
