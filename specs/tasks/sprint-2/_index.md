# Sprint 2

**状态**: in_progress

## 任务索引

| Task | 名称 | 来源 PBI | 架构层级 | 依赖 | 状态 |
|------|------|---------|---------|------|------|
| [smooth-wheel-and-keyboard](smooth-wheel-and-keyboard.md) | 滚轮与键盘平滑滑行 | [refine-home-scroll](../../backlog/refine-home-scroll.md) | 表现 | — | completed |
| [zoom-out-on-scroll](zoom-out-on-scroll.md) | 离开起点时拉远 | [refine-home-scroll](../../backlog/refine-home-scroll.md) | 表现 | smooth-wheel-and-keyboard | completed |
| [keep-focus-visible](keep-focus-visible.md) | 缩放时焦点元素仍可见 | [refine-home-scroll](../../backlog/refine-home-scroll.md) | 表现 | zoom-out-on-scroll | completed |
| [add-scroll-minimap](add-scroll-minimap.md) | 顶部小地图 | [refine-home-scroll](../../backlog/refine-home-scroll.md) | 表现 | smooth-wheel-and-keyboard | completed |
| [add-ci-workflow](add-ci-workflow.md) | 推送后自动检查 | [add-ci](../../backlog/add-ci.md) | 工程 | — | in_progress |
| [keep-subpixel-scroll](keep-subpixel-scroll.md) | 保留不足一像素的滚动量 | [fix-slow-scroll](../../backlog/fix-slow-scroll.md) | 表现 | smooth-wheel-and-keyboard | in_progress |

## DoD

- [x] 所有任务状态为完成
- [x] 类型检查、构建与全部测试通过
- [x] 源文档已反哺更新
