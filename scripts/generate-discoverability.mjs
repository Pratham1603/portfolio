import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { createRequire } from 'module';
import matter from 'gray-matter';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const rootDir = process.cwd();
const publicDir = path.join(rootDir, 'public');

function loadTsModule(relPath) {
  const absPath = path.join(rootDir, relPath);
  const source = fs.readFileSync(absPath, 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  });
  const mod = { exports: {} };
  const fn = vm.runInNewContext(`(function(exports, module, require) { ${outputText}\n })`);
  fn(mod.exports, mod, (specifier) => {
    if (specifier.startsWith('@/')) {
      return loadTsModule(path.join('src', specifier.slice(2)));
    }
    return require(specifier);
  });
  return mod.exports;
}

const { siteConfig } = loadTsModule('src/config/site.config.ts');
const experiencesData = loadTsModule('src/data/experiencesData.ts').default || [];
const certificationsData = loadTsModule('src/data/certificationsData.ts').default || [];
const servicesData = loadTsModule('src/data/servicesData.ts').default || [];

const SITE_URL = (process.env.SITE_URL || siteConfig.siteUrl).replace(/\/+$/, '');

const toAbsoluteUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
};

const stripHtml = (html = '') =>
  String(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function readProjects() {
  const dir = path.join(rootDir, 'content', 'projects');
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const raw = fs.readFileSync(path.join(dir, fileName), 'utf8');
      const { data } = matter(raw);
      const repoCandidate = data.github || (String(data.link || '').includes('github.com') ? data.link : null);
      return {
        slug,
        title: String(data.title || slug),
        date: String(data.date || ''),
        status: String(data.status || 'active'),
        featured: Boolean(data.featured),
        hidden: Boolean(data.hidden),
        category: String(data.category || ''),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        highlight: String(data.highlight || ''),
        description: String(data.description || data.summary || ''),
        portfolio_url: `${SITE_URL}/projects/${slug}`,
        live_url: data.link ? String(data.link) : null,
        github_url: repoCandidate ? String(repoCandidate) : null,
        docs_url: data.secondaryLink && data.secondaryLink !== repoCandidate ? String(data.secondaryLink) : null,
      };
    })
    .filter((p) => !p.hidden)
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.date < b.date ? 1 : -1;
    })
    .map(({ hidden, ...rest }) => rest);
}

const projects = readProjects();

const skillsByDomain = {
  agentic_ai_and_llms: [
    'Agentic AI',
    'Multi-Agent Systems',
    'LangGraph',
    'LangChain',
    'Model Context Protocol (MCP)',
    'Claude API',
    'OpenAI API',
    'Tool Calling',
    'Prompt Engineering',
  ],
  rag_and_retrieval: [
    'Retrieval-Augmented Generation (RAG)',
    'Qdrant',
    'Vector Databases',
    'OpenAI text-embedding-3',
    'Semantic Search',
    'Hybrid Retrieval',
  ],
  evaluations_and_llmops: [
    'AI Evaluations (Evals)',
    'LangSmith',
    'Promptfoo',
    'LLM Observability & Tracing',
    'Guardrails & AI Security',
    'Latency & Cost Optimization',
  ],
  backend_and_infrastructure: [
    'Python',
    'FastAPI',
    'Docker',
    'PostgreSQL',
    'Prisma ORM',
    'MySQL',
    'Microservices',
    'REST APIs',
  ],
  ml_and_computer_vision: [
    'Deep Learning',
    'PyTorch',
    'Vision Transformers (ViT)',
    'Semantic Scene Segmentation',
    'Amazon SageMaker',
  ],
};

const education = {
  degree: 'B.E. / B.Tech in Computer Science Engineering (Artificial Intelligence & Machine Learning)',
  institution: 'Lokmanya Tilak College of Engineering',
  duration: '2023 – 2027',
  cgpa: '9.68',
  honors: [
    'Ranked 1st in First Year Engineering (FE) CSE (AI & ML)',
    'Ranked 1st in Second Year Engineering (SE) CSE (AI & ML)',
  ],
};

const achievements = [
  'Ranked 1st twice in Engineering (First Year & Second Year) with a 9.68 CGPA at Lokmanya Tilak College of Engineering',
  '3rd Place at UAI Hawkathon 2026 (May 2026) — Vision Transformer off-road semantic scene segmentation (79.4% pixel accuracy, 0.412 IoU)',
  'Built production RAG pipelines at Jio Platforms Limited handling 25,000 queries/day in <0.8s latency and lifting CSAT from 3.2 to 4.6/5.0 ($600K–$800K annual impact)',
];

const normalizedExperience = experiencesData.map((exp) => ({
  role: exp.role,
  organization: exp.companyName,
  period: exp.date,
  summary: stripHtml(exp.description),
  highlights: Array.isArray(exp.points) ? exp.points : [],
  tech_stack: Array.isArray(exp.techStack) ? exp.techStack : [],
  proof_url: exp.proofLink || null,
}));

const normalizedCertifications = certificationsData.map((cert) => ({
  title: cert.title,
  issuer: cert.issuer,
  issue_date: cert.issueDate,
  status: cert.status || 'Verified',
  category: cert.category || null,
  credential_id: cert.credentialId || null,
  verification_url: toAbsoluteUrl(cert.credentialUrl),
  skills: Array.isArray(cert.skills) ? cert.skills : [],
}));

const normalizedServices = servicesData.map((svc) => ({
  id: svc.id,
  title: svc.title,
  category: svc.tag,
  description: svc.description,
  deliverables: svc.deliverables,
}));

const candidateProfile = {
  schema_version: '1.0.0',
  description: 'Machine-readable candidate profile for search engines, AI agents, and recruiter sourcing systems.',
  last_updated: new Date().toISOString().split('T')[0],
  identity: {
    name: siteConfig.name,
    primary_role: 'AI Agent Engineer',
    display_role: siteConfig.role,
    location: 'Mumbai, India',
    summary:
      'AI Agent Engineer specializing in Agentic AI, LLMs, Retrieval-Augmented Generation (RAG), Model Context Protocol (MCP), evaluations, and scalable Python/FastAPI backends.',
    portfolio_url: `${SITE_URL}/`,
    avatar_url: `${SITE_URL}${siteConfig.avatar}`,
  },
  target_roles: [
    'AI Agent Engineer',
    'Generative AI Engineer',
    'AI Engineer',
    'RAG / LLM Systems Engineer',
    'Backend AI Engineer',
  ],
  specializations: [
    'Agentic AI',
    'Large Language Models (LLMs)',
    'Retrieval-Augmented Generation (RAG)',
    'Model Context Protocol (MCP)',
    'AI Engineering',
    'AI Evaluations & Observability',
  ],
  skills: skillsByDomain,
  experience: normalizedExperience,
  education,
  projects,
  achievements,
  certifications: normalizedCertifications,
  services: normalizedServices,
  links: {
    portfolio: `${SITE_URL}/`,
    resume: `${SITE_URL}${siteConfig.resume}`,
    contact_page: `${SITE_URL}/contact`,
    public_contact_email: siteConfig.email,
    github: siteConfig.social.github,
    linkedin: siteConfig.social.linkedin,
    twitter: siteConfig.social.twitter,
    medium: siteConfig.social.medium,
  },
  portfolio_pages: [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'About', url: `${SITE_URL}/about` },
    { name: 'Experience', url: `${SITE_URL}/experience` },
    { name: 'Projects', url: `${SITE_URL}/projects` },
    { name: 'Certifications', url: `${SITE_URL}/certifications` },
    { name: 'Blogs', url: `${SITE_URL}/blogs` },
    { name: 'Services', url: `${SITE_URL}/services` },
    { name: 'Contact', url: `${SITE_URL}/contact` },
  ],
};

fs.writeFileSync(
  path.join(publicDir, 'candidate-profile.json'),
  JSON.stringify(candidateProfile, null, 2) + '\n'
);

const llmsTxt = `# ${siteConfig.name}

> AI Agent Engineer specializing in Agentic AI, LLMs, Retrieval-Augmented Generation (RAG), Model Context Protocol (MCP), and scalable AI backends. Based in Mumbai, India.

## Identity & Quick Links
- **Name:** ${siteConfig.name}
- **Primary Role:** AI Agent Engineer
- **Portfolio:** ${SITE_URL}/
- **GitHub:** ${siteConfig.social.github}
- **LinkedIn:** ${siteConfig.social.linkedin}
- **Medium:** ${siteConfig.social.medium}
- **X / Twitter:** ${siteConfig.social.twitter}
- **Resume:** ${SITE_URL}${siteConfig.resume}
- **Contact:** ${siteConfig.email} (${SITE_URL}/contact)
- **Full Profile (AI / Recruiter Markdown):** ${SITE_URL}/llms-full.txt
- **Structured JSON Profile:** ${SITE_URL}/candidate-profile.json

## Core Technical Skills
- **Agentic AI & LLMs:** ${skillsByDomain.agentic_ai_and_llms.join(', ')}
- **RAG & Retrieval:** ${skillsByDomain.rag_and_retrieval.join(', ')}
- **Evaluations & LLMOps:** ${skillsByDomain.evaluations_and_llmops.join(', ')}
- **Backend & Infrastructure:** ${skillsByDomain.backend_and_infrastructure.join(', ')}
- **ML & Computer Vision:** ${skillsByDomain.ml_and_computer_vision.join(', ')}

## Experience
${normalizedExperience
  .map(
    (exp) =>
      `- **${exp.role}** — ${exp.organization} (${exp.period}): ${exp.highlights.join(' ')}`
  )
  .join('\n')}

## Education
- **${education.degree}** — ${education.institution} (${education.duration}) | CGPA: ${education.cgpa} | Ranked 1st in 1st Year & 2nd Year Engineering

## Key Projects
${projects
  .map((p) => {
    const repoNote = p.github_url ? ` | GitHub: ${p.github_url}` : '';
    const liveNote = p.live_url && p.live_url !== p.github_url ? ` | Live: ${p.live_url}` : '';
    return `- [${p.title}](${p.portfolio_url}): ${p.description}${liveNote}${repoNote}`;
  })
  .join('\n')}

## Achievements & Certifications
- 9.68 CGPA and 1st Rank twice in Engineering (${education.institution})
- 3rd Place at UAI Hawkathon 2026 (Off-road semantic scene segmentation using Vision Transformers)
- ${normalizedCertifications.length} verified certifications across Claude Academy, OpenAI Academy, LangChain Academy, Qdrant, DeepLearning.AI, AWS, Hugging Face, and Lokmanya Tilak College of Engineering ([Full list](${SITE_URL}/certifications))

## Portfolio Navigation
- [Home](${SITE_URL}/)
- [About](${SITE_URL}/about)
- [Experience](${SITE_URL}/experience)
- [Projects](${SITE_URL}/projects)
- [Certifications](${SITE_URL}/certifications)
- [Blogs](${SITE_URL}/blogs)
- [Services](${SITE_URL}/services)
- [Contact](${SITE_URL}/contact)
`;

fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt);

const llmsFullTxt = `# ${siteConfig.name} — Comprehensive Technical Profile

> AI Agent Engineer specializing in Agentic AI, LLMs, Retrieval-Augmented Generation (RAG), Model Context Protocol (MCP), evaluations, and production FastAPI backends. Based in Mumbai, India.

## 1. Professional Identity
- **Full Name:** ${siteConfig.name}
- **Primary Role:** AI Agent Engineer
- **Target Roles:** ${candidateProfile.target_roles.join(', ')}
- **Specializations:** ${candidateProfile.specializations.join(', ')}
- **Location:** Mumbai, India
- **Portfolio:** ${SITE_URL}/
- **Resume (PDF):** ${SITE_URL}${siteConfig.resume}
- **Public Contact Email:** ${siteConfig.email}
- **Contact Page:** ${SITE_URL}/contact
- **GitHub:** ${siteConfig.social.github}
- **LinkedIn:** ${siteConfig.social.linkedin}
- **Medium:** ${siteConfig.social.medium}
- **X / Twitter:** ${siteConfig.social.twitter}
- **JSON Profile:** ${SITE_URL}/candidate-profile.json

## 2. Technical Skills by Domain
- **Agentic AI & LLMs:** ${skillsByDomain.agentic_ai_and_llms.join(', ')}
- **RAG & Vector Retrieval:** ${skillsByDomain.rag_and_retrieval.join(', ')}
- **Evaluations & LLMOps:** ${skillsByDomain.evaluations_and_llmops.join(', ')}
- **Backend & Infrastructure:** ${skillsByDomain.backend_and_infrastructure.join(', ')}
- **Machine Learning & Computer Vision:** ${skillsByDomain.ml_and_computer_vision.join(', ')}

## 3. Work Experience & Competition Results
${normalizedExperience
  .map(
    (exp) => `### ${exp.role} — ${exp.organization} (${exp.period})
${exp.summary}
${exp.highlights.map((h) => `- ${h}`).join('\n')}
- **Tech Stack:** ${exp.tech_stack.join(', ')}${exp.proof_url ? `\n- **Proof / Reference:** ${exp.proof_url}` : ''}`
  )
  .join('\n\n')}

## 4. Education
- **Degree:** ${education.degree}
- **Institution:** ${education.institution}
- **Timeline:** ${education.duration}
- **Academic Standing:** ${education.cgpa} CGPA
${education.honors.map((h) => `- ${h}`).join('\n')}

## 5. Projects (${projects.length})
${projects
  .map(
    (p) => `### ${p.title}
- **Portfolio URL:** ${p.portfolio_url}
- **Category:** ${p.category || 'AI Engineering'} | **Date:** ${p.date}
- **Highlight:** ${p.highlight}
- **Description:** ${p.description}
- **Tags:** ${p.tags.join(', ')}${p.live_url ? `\n- **Primary URL:** ${p.live_url}` : ''}${p.github_url ? `\n- **GitHub Repository:** ${p.github_url}` : ''}${p.docs_url ? `\n- **Docs / Secondary URL:** ${p.docs_url}` : ''}`
  )
  .join('\n\n')}

## 6. Services Offered
${normalizedServices
  .map(
    (s) => `### ${s.title} (${s.category})
${s.description}
${s.deliverables.map((d) => `- ${d}`).join('\n')}`
  )
  .join('\n\n')}

## 7. Verified Certifications & Academic Honors (${normalizedCertifications.length})
${normalizedCertifications
  .map(
    (c) =>
      `- **${c.title}** — ${c.issuer} (${c.issue_date})${c.credential_id ? ` | ID: ${c.credential_id}` : ''}${c.verification_url ? ` | Verify: ${c.verification_url}` : ''}`
  )
  .join('\n')}

## 8. Site Pages & Machine-Readable Endpoints
- Portfolio Home: ${SITE_URL}/
- About & Timeline: ${SITE_URL}/about
- Experience & Education: ${SITE_URL}/experience
- Projects Index: ${SITE_URL}/projects
- Certifications: ${SITE_URL}/certifications
- Technical Blog (Medium-synced): ${SITE_URL}/blogs
- Services: ${SITE_URL}/services
- Contact: ${SITE_URL}/contact
- XML Sitemap: ${SITE_URL}/sitemap.xml
- Robots Policy: ${SITE_URL}/robots.txt
- Candidate JSON: ${SITE_URL}/candidate-profile.json
`;

fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsFullTxt);

const outDir = path.join(rootDir, 'out');
if (fs.existsSync(outDir)) {
  for (const fileName of [
    'llms.txt',
    'llms-full.txt',
    'candidate-profile.json',
    'sitemap.xml',
    'sitemap-0.xml',
    'robots.txt',
    'rss.xml',
  ]) {
    const srcFile = path.join(publicDir, fileName);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, path.join(outDir, fileName));
    }
  }
}

console.log(
  `✅ [discoverability] Generated public/llms.txt, public/llms-full.txt, and public/candidate-profile.json (${projects.length} projects, ${normalizedCertifications.length} certifications)`
);
