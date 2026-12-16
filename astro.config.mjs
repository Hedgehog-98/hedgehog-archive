// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Hedgehog Archive — GitHub Pages 部署配置
// site: 仓库 Pages 域名；base: 项目站点子路径（仓库名）
export default defineConfig({
  site: 'https://hedgehog-98.github.io',
  base: '/hedgehog-archive',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
