# 去掉首页顶部的小地图

| 字段 | 值 |
|------|-----|
| 状态 | done |
| 类型 | Enhancement |
| 优先级 | P2-Medium |
| 来源 | 站点所有者 |
| 日期 | 2026-12-29 |
| 去向 | [F-001](../product/features/F-001-site-modernization/feature-scope.md) / [Sprint 4](../tasks/sprint-4/_index.md) |

## 描述

"顶部的滚动定位组件去掉"

## Triage 评估

- 影响面：首页滚动视图脚本与样式；平滑滑行、起点放大后拉远不变，个人页不受影响。
- 分级理由：F-001 的增量，撤下 [refine-home-scroll](refine-home-scroll.md) 中的小地图（B17）；无新 Domain、无架构变更，走 SDD-Lite。

## 目标与验收

**目标**：首页顶部不再显示滚动位置。

**验收条件**：
- [x] 首页任何宽度下都没有小地图，相关脚本与样式一并移除
- [x] 其余滚动效果与页面外观不变

## 估算

规模 XS
