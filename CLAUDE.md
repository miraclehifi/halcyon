# CLAUDE.md - Halcyon

**最后更新**: 2026-12-24

## 项目概述

Halcyon 是一个纯静态个人网站，使用 Astro 7 + TypeScript 构建，没有后端。首页横向滚动，个人页为面板切换。

## Build & Development Commands

需要 Node ≥ 22.23.4（见 `.node-version`）。

| 用途 | 命令 |
|------|------|
| 安装依赖 | `npm install` |
| 开发服务器 | `npm run dev` |
| 构建 | `npm run build` |
| 类型检查 | `npm run check` |
| 测试（Playwright，会先构建） | `npm test` |

## 代码结构

内容在 `src/data/`，页面在 `src/pages/`，浏览器脚本在 `src/scripts/`，样式在 `src/styles/`。
详见 [F-001 架构](specs/engineering/features/F-001-site-modernization/architecture/feature-architecture.md)。

## SDD 流程

规则见 `.claude/rules/sdd/`，规格入口为 [specs/_index.md](specs/_index.md)。

常用命令：`/sdd:progress` 查看进度，`/sdd:resume` 断点续作，`/sdd:backlog` 管理需求。
