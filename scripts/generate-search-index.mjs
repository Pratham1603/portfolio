import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const rootDir = process.cwd();
const outPath = path.join(rootDir, 'src', 'data', 'searchIndex.json');

function readMarkdownCollection(folderName, basePath) {
  const dir = path.join(rootDir, 'content', folderName);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const raw = fs.readFileSync(path.join(dir, fileName), 'utf8');
      const { data } = matter(raw);
      return {
        slug,
        path: `${basePath}/${slug}`,
        title: String(data.title || slug),
        description: String(data.summary || data.description || ''),
        category: String(data.category || ''),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        featured: Boolean(data.featured),
        hidden: Boolean(data.hidden),
        private: Boolean(data.private),
        date: String(data.date || ''),
      };
    })
    .filter((item) => !item.hidden && !item.private && item.slug !== 'template')
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.date < b.date ? 1 : -1;
    })
    .map(({ hidden, private: _priv, ...rest }) => rest);
}

const searchIndex = {
  projects: readMarkdownCollection('projects', '/projects'),
  blogs: readMarkdownCollection('blogs', '/blogs'),
};

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(searchIndex, null, 2) + '\n');
console.log(
  `✅ [search-index] Generated src/data/searchIndex.json (${searchIndex.projects.length} projects, ${searchIndex.blogs.length} blogs)`
);
