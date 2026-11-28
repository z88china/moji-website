# 会一点点AI的大博 — 个人网站

面向 AI 入门者与职场效率探索者的个人品牌网站。采用温暖纸张质感与杂志式非对称排版设计。

## 核心特性

1. **全端响应式适配 (Mobile-First)**：桌面端采用非对称杂志栅格，移动端自动折叠导航并优雅堆叠为单列。
2. **深度阅读与智能检索**：
   - 博客与作品列表支持**分类筛选 + 关键词实时搜索 + 标签过滤**。
   - 详情页支持 Markdown 渲染、**代码块语法高亮**，以及自动提取标题生成的**粘性文章目录 (TOC)**。
3. **性能优化与完整 SEO**：
   - 使用 `next/image` 自动优化图片加载（懒加载与 WebP 转换）。
   - 配置了完整的页面 `Metadata` 与 Open Graph 社交分享卡片。
4. **Netlify 零成本部署**：内置 `netlify.toml` 与 Netlify Forms 留言表单支持。

## 本地运行

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev
```

打开浏览器访问 `http://localhost:3000`。

## 部署到 Netlify

1. 将本项目推送到你的 GitHub / GitLab 仓库。
2. 登录 [Netlify](https://app.netlify.com/)，点击 **Add new site -> Import an existing project**。
3. 选择你的 Git 仓库，Netlify 会自动识别 `netlify.toml` 配置（构建命令 `npm run build`）。
4. 点击 **Deploy site** 即可上线！联系页面的表单已配置 `data-netlify="true"`，可在 Netlify 后台 **Forms** 面板直接查看访客留言。
