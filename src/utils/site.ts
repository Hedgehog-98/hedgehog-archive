// 站点级常量与 base 路径工具
// GitHub Pages 项目站点带子路径 /hedgehog-archive/，所有内链需经 withBase 处理。
const RAW_BASE = import.meta.env.BASE_URL; // e.g. '/hedgehog-archive' 或 '/hedgehog-archive/'
// 归一化：确保以单个尾部斜杠结尾，避免拼出 '/hedgehog-archivefavicon.svg'
const BASE = RAW_BASE.endsWith('/') ? RAW_BASE : `${RAW_BASE}/`;

export function withBase(path: string): string {
  const clean = path.replace(/^\/+/, '');
  return `${BASE}${clean}`;
}

export const site = {
  name: 'Hedgehog Archive',
  nameEn: 'HEDGEHOG ARCHIVE',
  motto: 'Think. Build. Document. Grow.',
  description: '个人数字档案馆 — 沉淀知识、作品、思考与成长。思考、创造、记录、成长。',
  author: 'Hedgehog',
  lang: 'zh-CN',
};

export const navItems = [
  { label: '首页', href: '' },
  { label: '关于', href: 'about/' },
  { label: '项目', href: 'projects/' },
  { label: '知识', href: 'knowledge/' },
  { label: '日志', href: 'journal/' },
  { label: '成长', href: 'growth/' },
] as const;

export const footerGroups = [
  {
    title: '栏目',
    links: [
      { label: '首页', href: '' },
      { label: '关于', href: 'about/' },
      { label: '项目', href: 'projects/' },
    ],
  },
  {
    title: '档案',
    links: [
      { label: '知识', href: 'knowledge/' },
      { label: '日志', href: 'journal/' },
      { label: '成长', href: 'growth/' },
    ],
  },
] as const;
