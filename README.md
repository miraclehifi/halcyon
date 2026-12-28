# Halcyon

个人网站：音乐、绘画、摄影与文学。使用 [Astro](https://astro.build/) 与 TypeScript 构建，输出纯静态文件。

## 开发

需要 Node.js 22.23.4 或更高版本（推荐版本见 `.node-version`）。

| 用途 | 命令 |
|------|------|
| 安装依赖 | `npm install` |
| 开发服务器 | `npm run dev` |
| 构建到 `dist/` | `npm run build` |
| 预览构建结果 | `npm run preview` |
| 类型检查 | `npm run check` |
| 浏览器测试（会先构建） | `npm test` |

首次运行测试前，执行 `npx playwright install chromium` 安装浏览器。

PR 与 `master` 的每次推送都会由 GitHub Actions 运行类型检查和浏览器测试，配置见 `.github/workflows/ci.yml`。

部署到子路径（如 GitHub Pages 的项目站点）时，构建命令加上 `-- --base halcyon`。

Windows 上构建偶尔会报 `EBUSY`（新生成的文件被其他程序短暂占用），重新执行即可。

## 修改内容

| 内容 | 位置 |
|------|------|
| 歌曲 | `src/data/music.ts` |
| 书目 | `src/data/books.ts` |
| 绘画与摄影 | `src/data/artworks.ts`，图片放在 `src/assets/` |
| 个人页作品 | `src/data/works.ts` |
| 首页与个人页文字 | `src/pages/index.astro`、`src/pages/user.astro` |

图片放原图即可，构建时会自动生成多种尺寸的 WebP。

## 致谢

版式改自 [HTML5 UP](https://html5up.net/) 的 Ethereal 与 Astral（CCA 3.0，见 `LICENSE.txt`）。图标来自 Font Awesome Free 5（CC BY 4.0）。
