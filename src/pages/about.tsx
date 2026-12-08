import AboutPage from "@/components/AboutPage";
import SEO from "@/components/SEO.tsx";
import { siteConfig } from "@/config/site.config";

const About = () => {

  return (
    <>
      <SEO
        title={"About"}
        description={`About ${siteConfig.name}: ${siteConfig.bio}`}
        keywords={`About ${siteConfig.name}, AI Agent Engineer, Agentic AI, LLMs, RAG, MCP, FastAPI`}
        canonicalPath="/about"
        schemaType="ProfilePage"
      />
      <AboutPage/>
    </>
  )
};

export default About;
