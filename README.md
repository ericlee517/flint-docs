# 博客模板 · 使用文档

极简黑白博客模板的配套文档站。纯 HTML + CSS + 一个十几行的 JS，**零依赖、无构建步骤**，克隆下来双击 `index.html` 就能看，也能直接丢给任意静态托管。

## 页面

| 文件 | 内容 |
| --- | --- |
| `index.html` | 概览：特性、三步上手、环境要求、命令 |
| `quick-start.html` | 从安装到本地预览 |
| `configuration.html` | `site.config.ts` 每个字段的含义 |
| `writing.html` | frontmatter、分类、草稿、图片 |
| `theme.html` | 颜色变量、字体、版心、图标 |
| `deploy.html` | 构建产物、域名、托管平台 |
| `faq.html` | 构建报错、分页、分类不显示等 |
| `404.html` | 找不到页面 |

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

## 目录结构

```
.
├── index.html
├── quick-start.html
├── configuration.html
├── writing.html
├── theme.html
├── deploy.html
├── faq.html
├── 404.html
├── favicon.svg
└── assets/
    ├── docs.css   # 全部样式，黑白两套变量
    └── docs.js    # 主题切换、移动端抽屉、页内目录、代码复制
```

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

文档内容随博客模板一同发布。
