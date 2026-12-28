# F-001 架构

## 选型

| 项 | 选择 | 理由 |
|----|------|------|
| 框架 | Astro 7，静态输出 | 内容站，默认不向浏览器发送框架代码 |
| 语言 | TypeScript 6（strict） | `@astrojs/check` 目前支持到 6.x |
| 样式 | 原生 CSS（嵌套、自定义属性、层叠层） | 替代 Sass 与厂商前缀；宽度修饰类改为 `--span` 变量 |
| 图片 | `astro:assets` | 构建时生成多尺寸 WebP |
| 图标 / 字体 | Font Awesome SVG 内联、Fontsource | 不再请求外部 CDN |
| 测试 | Playwright | 行为都发生在浏览器中 |
| 托管 | GitHub Pages，`base` 为 `/halcyon` | 项目站点位于子路径下，本站链接不能写死为以 `/` 开头 |
| Node | ≥ 22.23.4（见 `.node-version`） | Astro 7 的最低要求 |

## 结构

```
src/
├── data/        # 内容：歌曲、书目、作品
├── assets/      # 参与构建的图片
├── components/  # 面板内的可复用组件
├── layouts/     # 页面骨架
├── pages/       # index、user
├── scripts/     # 浏览器端 TypeScript
└── styles/      # home.css、user.css 与共用 reset
```

依赖方向：`pages → components → data`；`scripts` 只依赖 DOM。

## Domain 评估

没有业务实体、接口或持久化，不建立 Domain。内容类型由 `src/data/` 的 TypeScript 类型约束。

## 跨 Feature 影响

无已有 Feature。
