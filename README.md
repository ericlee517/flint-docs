# 文档中心

按项目整理的文档集合。首页是项目选择入口，每个项目一个独立目录，各自一套文档。

纯 HTML + CSS + 一个十几行的 JS，**零依赖、无构建步骤**，克隆下来双击 `index.html` 就能看，也能直接丢给任意静态托管。

## 目录结构

```
.
├── index.html              文档中心：项目选择
├── 404.html                找不到页面
├── wildtree/               Wildtree 博客主题的文档
│   ├── index.html          概览
│   ├── quick-start.html    快速开始
│   ├── configuration.html  站点配置
│   ├── writing.html        写作指南
│   ├── theme.html          主题与样式
│   ├── deploy.html         构建与部署
│   └── faq.html            常见问题
└── assets/
    ├── docs.css            全部样式，黑白两套变量
    └── docs.js             主题切换、移动端抽屉、页内目录、代码复制
```

## 项目列表

| 目录 | 项目 | 说明 |
| --- | --- | --- |
| `wildtree/` | **Wildtree** | 只用黑白灰的 Astro 7 个人博客主题 |

## 新增一个项目的文档

1. 建目录，比如 `myproject/`
2. 把文档页放进去，资源引用写成 `../assets/docs.css`、`../assets/docs.js`
3. 侧边栏品牌改为项目名，底部保留 `<a class="sidebar__back" href="../index.html">← 全部文档</a>`
4. 在根 `index.html` 的 `.projects` 里加一张卡片：

```html
<a class="project" href="./myproject/index.html">
  <span class="project__head">
    <span class="project__name">My Project</span>
    <span class="project__arrow" aria-hidden="true">→</span>
  </span>
  <span class="project__desc">一句话说明这个项目是什么。</span>
  <span class="project__meta">
    <span>类型</span>
    <span>技术栈</span>
    <span>N 篇文档</span>
  </span>
</a>
```

## 本地预览

不需要安装任何东西。任选一种：

```bash
# 方式一：Python 自带
python -m http.server 8080

# 方式二：Node 自带
npx serve .
```

然后打开 <http://localhost:8080>。

直接双击 `index.html` 用 `file://` 打开也能正常浏览，只是浏览器对本地文件的 `localStorage` 限制可能让主题切换失效。

## 部署

把整个目录上传即可，没有构建步骤。

- **GitHub Pages**：Settings → Pages → Source 选 `Deploy from a branch`，分支 `main`、目录 `/ (root)`
- **Vercel / Netlify / Cloudflare Pages**：导入仓库，构建命令留空，输出目录填 `.`
- **自己的服务器**：`rsync -av --delete ./ user@host:/var/www/docs/`

所有链接都是相对路径，放在子路径（例如 `example.com/docs/`）下也能正常工作。

## 改样式

颜色全部集中在 `assets/docs.css` 顶部的两组变量里：

```css
:root {
  --bg: #ffffff;   /* 背景 */
  --fg: #0a0a0a;   /* 正文 */
  --muted: #6f6f6f; /* 次要文字 */
  --line: #e6e6e6;  /* 分隔线 */
}
:root[data-theme='dark'] { /* 深色模式同上 */ }
```

没有圆角、没有阴影、没有强调色——要改风格基本就是改这几个值。

## 许可

文档内容随各自项目一同发布。
