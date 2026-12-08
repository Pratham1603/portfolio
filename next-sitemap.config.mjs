import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

/** @type {import('next-sitemap').IConfig} */
const siteUrl = process.env.SITE_URL || 'https://pratham-harer.is-an.ai';

function getProjectLastModMap() {
  const map = new Map();
  const projectsDir = path.join(process.cwd(), 'content', 'projects');
  if (!fs.existsSync(projectsDir)) return map;

  for (const file of fs.readdirSync(projectsDir)) {
    if (!file.endsWith('.md')) continue;
    const slug = file.replace(/\.md$/, '');
    try {
      const raw = fs.readFileSync(path.join(projectsDir, file), 'utf8');
      const { data } = matter(raw);
      if (data.date) {
        const d = new Date(data.date);
        if (!Number.isNaN(d.getTime())) {
          map.set(`/projects/${slug}`, d.toISOString());
        }
      }
    } catch {
      // Ignore parse error for individual files
    }
  }
  return map;
}

const projectLastModMap = getProjectLastModMap();

const config = {
  siteUrl,
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  sitemapSize: 1000,
  exclude: ['/404', '/500', '/_not-found', '/faq'],
  robotsTxtOptions: {
    policies: [
      { userAgent: 'Googlebot', allow: '/', disallow: ['/404'] },
      { userAgent: 'Bingbot', allow: '/', disallow: ['/404'] },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: ['/404'] },
      { userAgent: 'ChatGPT-User', allow: '/', disallow: ['/404'] },
      { userAgent: 'GPTBot', allow: '/', disallow: ['/404'] },
      { userAgent: 'ClaudeBot', allow: '/', disallow: ['/404'] },
      { userAgent: 'Claude-Web', allow: '/', disallow: ['/404'] },
      { userAgent: 'Anthropic-AI', allow: '/', disallow: ['/404'] },
      { userAgent: 'PerplexityBot', allow: '/', disallow: ['/404'] },
      { userAgent: 'Applebot', allow: '/', disallow: ['/404'] },
      { userAgent: 'Bytespider', disallow: '/' },
      { userAgent: 'CCBot', disallow: '/' },
      { userAgent: '*', allow: '/', disallow: ['/404'] },
    ],
  },
  transform: async (config, urlPath) => {
    const highPriorityPaths = new Set(['/', '/projects', '/blogs', '/about', '/experience', '/ai-engineer-guide']);
    const isHomePage = urlPath === '/';
    const reliableLastMod =
      urlPath === '/ai-engineer-guide'
        ? '2026-12-08T00:00:00.000Z'
        : projectLastModMap.get(urlPath) || new Date().toISOString();

    return {
      loc: urlPath,
      changefreq: isHomePage ? 'daily' : 'weekly',
      priority: isHomePage ? 1.0 : highPriorityPaths.has(urlPath) ? 0.9 : 0.7,
      lastmod: reliableLastMod,
      alternateRefs: config.alternateRefs ?? [],
    };
  },
};

export default config;
