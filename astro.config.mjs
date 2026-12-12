import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './site.config.mjs';

// Prefixa links internos ("/contato") do markdown com o base (GitHub Pages em subpasta).
function rehypeBase() {
  const base = (site.base || '').replace(/\/$/, '');
  const walk = n => { if (n.tagName === 'a' && typeof n.properties?.href === 'string' && n.properties.href.startsWith('/') && !n.properties.href.startsWith('//')) n.properties.href = base + n.properties.href; (n.children || []).forEach(walk); };
  return tree => walk(tree);
}
export default defineConfig({
  base: site.base || undefined,
  markdown: { rehypePlugins: [rehypeBase] },
  site: site.url,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap({ changefreq: 'weekly', priority: 0.7 })],
});
