# Piggy's Blog

基于 Next.js 14（App Router）的个人博客，用 MDX 写文章，支持中英双语，包含文章归档、项目展示与职业历程。

- 在线预览：https://piggy-blog.netlify.app/
- 代码仓库：https://github.com/XIAOZHUXUEJAVA/piggy-blog

## 技术栈

- **框架**：Next.js 14（App Router）、React 18、TypeScript
- **样式**：Tailwind CSS、CSS 变量主题
- **内容**：Contentlayer2 + MDX（GFM、KaTeX、代码高亮、引用与 GitHub 告警块）
- **国际化**：next-intl（默认中文，`as-needed` 路由前缀）
- **基础能力**：pliny（布局、本地搜索、订阅、RSS）
- **动效与图形**：framer-motion、Canvas 背景、自托管字体

## 功能

- **双语站点**：`zh` / `en` 两套文案与路由，可在页头切换
- **文章**：MDX 正文、标签、目录、阅读进度、上一篇 / 下一篇、代码复制、图片缩放、参考文献、表格
- **归档**：文件树视图 + 写作档案（月度发文、字数统计、随机翻一篇），支持按标签和月份筛选
- **搜索**：构建时生成本地全文索引，基于 kbar 的快捷搜索
- **项目**：双语项目列表与详情（目标、特性、后续计划）
- **历程**：职业时间线，以及关于页的终端风自我介绍与成长故事
- **主题**：多套配色、深浅色切换、背景线条开关、回到顶部
- **其他**：Giscus 评论、Buttondown 订阅、RSS、sitemap、robots、安全响应头（CSP 等）

## 快速开始

### 环境要求

- Node.js 18.17+
- Yarn 3.6.1（项目通过 `.yarn/releases` 固定版本）

### 安装依赖

```bash
yarn install
```

### 环境变量

在项目根目录创建 `.env.local`，按需填写：

```bash
# Giscus 评论
NEXT_PUBLIC_GISCUS_REPO="your-username/your-repo"
NEXT_PUBLIC_GISCUS_REPOSITORY_ID="your-repository-id"
NEXT_PUBLIC_GISCUS_CATEGORY="General"
NEXT_PUBLIC_GISCUS_CATEGORY_ID="your-category-id"

# Buttondown 订阅（服务端使用）
BUTTONDOWN_API_KEY="your-buttondown-api-key"
```

可选变量：

```bash
BASE_PATH=/sub-path      # 部署在子路径下时使用
EXPORT=1                 # 构建为静态导出（默认 standalone）
UNOPTIMIZED=1            # 关闭 next/image 优化
```

### 启动开发服务器

```bash
yarn dev
```

访问 http://localhost:3000。

## 内容管理

文章放在 `data/blog/` 下，使用 `.mdx` 文件，frontmatter 示例：

```yaml
---
title: '文章标题'
date: '2024-01-01'
tags: ['tag1', 'tag2']
lastmod: '2024-01-02'
draft: false
summary: '文章摘要'
---
```

可用的 frontmatter 字段：`title`、`date`、`tags`、`lastmod`、`draft`、`summary`、`images`、`authors`、`layout`、`bibliography`、`canonicalUrl`。

作者信息在 `data/authors/`，站点配置在 `data/siteMetadata.js`。构建时会自动生成标签统计（`app/tag-data.json`）和本地搜索索引（`public/search.json`）。

## 字体

中文使用自托管的寒蝉半圆体（ChillRoundM）WOFF2 分片，英文使用 Maple Mono，统一为 `--font-site` 字体栈，覆盖正文、标题、界面与代码。字体按需加载，新增文章无需重新生成资源。来源、许可与可选生成步骤见 [中文字体说明](app/fonts/piggy-zh/README.md) 和 [英文字体说明](app/fonts/maple-mono/README.md)。

## 项目结构

```
├── app/                    # Next.js App Router
│   ├── [locale]/           # 多语言路由
│   │   ├── about/          # 关于
│   │   ├── archive/        # 归档
│   │   ├── blog/           # 文章列表与详情
│   │   ├── career/         # 职业历程
│   │   ├── projects/       # 项目列表与详情
│   │   └── tags/           # 标签页
│   ├── api/newsletter/     # 订阅接口
│   ├── fonts/              # 自托管字体
│   └── ...                 # layout、seo、sitemap、robots
├── components/             # 页面组件（about / blog / career / projects / ui 等）
├── css/                    # 全局样式、主题配色、字体与代码高亮
├── data/                   # 内容与配置
│   ├── authors/            # 作者信息
│   ├── blog/               # MDX 文章
│   ├── careerData.ts       # 职业历程数据
│   ├── projectsData.ts     # 项目数据
│   ├── journeyData.ts      # 成长故事
│   ├── featuredPosts.ts    # 首页特别收录
│   └── siteMetadata.js     # 站点配置
├── hooks/                  # 自定义 Hooks
├── i18n/                   # next-intl 配置
├── layouts/                # 列表与文章页布局
├── messages/               # 中英文案
├── public/                 # 静态资源、生成的搜索索引与 RSS
├── scripts/                # 构建后处理、字体子集化
├── types/                  # TypeScript 类型
├── utils/                  # 工具函数
├── contentlayer.config.ts  # Contentlayer / MDX 配置
└── middleware.ts           # 多语言路由中间件
```

## 常用脚本

```bash
yarn dev       # 启动开发服务器
yarn build     # 构建生产版本（含 RSS 生成）
yarn serve     # 启动生产服务器
yarn analyze   # 构建并分析打包体积
yarn lint      # 代码检查并修复
```

## 部署

项目默认以 `standalone` 模式构建，可部署到 Netlify、Vercel 或任意支持 Node.js 的平台。

1. 将代码推送到 GitHub
2. 在平台导入项目并配置环境变量
3. 使用 `yarn build` 构建、`yarn serve` 运行

需要纯静态托管时，设置 `EXPORT=1` 后执行 `yarn build`，产物位于 `out/` 目录。
