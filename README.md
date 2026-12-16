# Hedgehog Archive

> 个人数字档案馆 · Think. Build. Document. Grow.

**状态：** ✅ V1.1 已完成并上线（首页视觉重构）

- **在线地址：** https://hedgehog-98.github.io/hedgehog-archive/
- **仓库地址：** https://github.com/Hedgehog-98/hedgehog-archive
- **本地推送：** 已切换 SSH（`git@github.com:...`），使用个人专用密钥，可直接 `git push`

个人数字档案馆，用于长期记录和展示个人知识、项目作品、思考与成长经历。基于 Astro 静态站点生成，通过 GitHub Pages 发布。

详细需求见任务书与 PRD（存放于资料库 `Hedgehog Archive/` 分类）。完成说明见资料库 `Hedgehog Archive-网站搭建完成与部署说明.md`。

## 技术栈

- Astro 7.x + TypeScript strict
- Markdown / MDX（阶段 E 接入）
- Pagefind（阶段 G 接入）
- GitHub Actions + GitHub Pages（阶段 H 接入）

## 项目结构

```text
hedgehog-archive/
├── public/
│   ├── images/          # 图片资源
│   ├── icons/           # 图标
│   └── fonts/           # 字体
├── src/
│   ├── components/      # 可复用组件（阶段 C）
│   ├── layouts/         # 页面布局（阶段 C）
│   ├── pages/           # 路由页面（阶段 D）
│   ├── content/         # 内容集合（阶段 E）
│   ├── styles/          # 全局样式与设计变量（阶段 C）
│   └── utils/           # 工具函数
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## 内容隔离原则（最高优先级）

- 公开仓库只保存可公开发布的内容与代码。
- 私人内容存放在公开仓库之外（本地或独立私有仓库），不得进入 `dist/`。
- 不允许通过前端隐藏 `status: private` 代替真正的内容隔离。
- `.gitignore` 已预置 `content/private/` 等排除规则，后续阶段持续加固。

## 命令

| 命令                   | 作用                                   |
| :--------------------- | :------------------------------------- |
| `npm install`          | 安装依赖                               |
| `npm run dev`          | 本地开发服务器 `http://localhost:4321` |
| `npm run build`        | 生产构建到 `./dist/`                   |
| `npm run preview`      | 本地预览构建产物                       |
| `npm run check`        | Astro 类型检查                         |
| `npm run format`       | Prettier 格式化                        |
| `npm run format:check` | Prettier 检查                          |

## 开发纪律

项目按阶段 A–I 推进，每个阶段结束后提交变更并等待确认，不擅自进入下一阶段、不擅自新增 P2 功能、不擅自发布私人内容。
