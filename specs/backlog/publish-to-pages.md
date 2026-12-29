# 发布到 GitHub Pages

| 字段 | 值 |
|------|-----|
| 状态 | done |
| 类型 | Engineering |
| 优先级 | P1-High |
| 来源 | 站点所有者 |
| 日期 | 2026-12-28 |
| 去向 | [F-001](../product/features/F-001-site-modernization/feature-scope.md) / [Sprint 3](../tasks/sprint-3/_index.md) |

## 描述

"发布到 Pages"

## Triage 评估

- 影响面：站点改在 `/halcyon/` 子路径下提供；CI 增加部署步骤。页面外观与操作不变。
- 分级理由：F-001 的发布收尾；无新 Domain、无系统边界变更、无 UI 改动，走 SDD-Lite。

## 目标与验收

**目标**：访客可以通过 <https://miraclehifi.github.io/halcyon/> 访问网站，`master` 更新后自动发布。

**验收条件**：
- [x] 首页与个人页在线上可访问，没有失效的本站链接、图片或脚本
- [x] `master` 的检查通过后自动发布，发布的就是通过测试的那份构建产物
- [ ] 检查失败或 PR 不会触发发布（未实测：发布任务依赖检查任务，且只在推送 `master` 时运行）

## 估算

规模 S
