// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import preact from '@astrojs/preact';

// Hedgehog Archive — GitHub Pages 部署配置
// site: 仓库 Pages 域名；base: 项目站点子路径（仓库名）
export default defineConfig({
  site: 'https://hedgehog-98.github.io',
  base: '/hedgehog-archive',
  // preact: 仅用于少量 client:* Islands（时钟 / 计数），其余全静态
  integrations: [sitemap(), preact()],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
