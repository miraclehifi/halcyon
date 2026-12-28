# 推送后自动运行检查

| 字段 | 值 |
|------|-----|
| 状态 | done |
| 类型 | Engineering |
| 优先级 | P2-Medium |
| 来源 | 站点所有者 |
| 日期 | 2026-12-24 |
| 去向 | [F-001](../product/features/F-001-site-modernization/feature-scope.md) / [Sprint 2](../tasks/sprint-2/_index.md) |

## 描述

"先加 CI"（合并 PR #1 之前）

## Triage 评估

- 影响面：新增 GitHub Actions 工作流；站点代码与页面不变。
- 分级理由：F-001 的工程增量；无新 Domain、无架构变更、无 UI 改动，走 SDD-Lite。

## 目标与验收

**目标**：类型检查、构建与浏览器测试不再只依赖本机运行。

**验收条件**：
- [x] PR 与 `master` 的每次推送自动运行类型检查、构建和全部 Playwright 用例
- [ ] 任一检查失败时，PR 显示失败，并可下载失败截图（未实测：CI 尚未失败过）
- [x] PR #1 上的检查通过，重复运行结果稳定

## 估算

规模 S
