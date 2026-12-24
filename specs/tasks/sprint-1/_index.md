# Sprint 1

**状态**: in_progress

## 任务索引

| Task | 名称 | 来源 PBI | 架构层级 | 依赖 | 状态 |
|------|------|---------|---------|------|------|
| [scaffold-astro-project](scaffold-astro-project.md) | 搭建 Astro 工程 | [modernize-site](../../backlog/modernize-site.md) | 工程 | — | completed |
| [migrate-home-page](migrate-home-page.md) | 迁移首页内容与样式 | [modernize-site](../../backlog/modernize-site.md) | 表现 | scaffold-astro-project | completed |
| [migrate-mobile-layout](migrate-mobile-layout.md) | 迁移首页移动端布局 | [modernize-site](../../backlog/modernize-site.md) | 表现 | migrate-home-page | completed |
| [create-book-list](create-book-list.md) | 小说改为书目 | [modernize-site](../../backlog/modernize-site.md) | 表现 | migrate-home-page | completed |
| [implement-keyboard-scroll](implement-keyboard-scroll.md) | 键盘横向滚动 | [modernize-site](../../backlog/modernize-site.md) | 表现 | migrate-home-page | completed |
| [implement-wheel-scroll](implement-wheel-scroll.md) | 滚轮横向滚动 | [modernize-site](../../backlog/modernize-site.md) | 表现 | implement-keyboard-scroll | completed |
| [implement-drag-scroll](implement-drag-scroll.md) | 拖拽与惯性 | [modernize-site](../../backlog/modernize-site.md) | 表现 | implement-wheel-scroll | completed |
| [implement-edge-scroll](implement-edge-scroll.md) | 边缘自动滚动 | [modernize-site](../../backlog/modernize-site.md) | 表现 | implement-drag-scroll | completed |
| [implement-anchor-scroll](implement-anchor-scroll.md) | 锚点平滑跳转 | [modernize-site](../../backlog/modernize-site.md) | 表现 | implement-edge-scroll | completed |
| [implement-gallery-open](implement-gallery-open.md) | 作品弹层打开 | [modernize-site](../../backlog/modernize-site.md) | 表现 | migrate-home-page | completed |
| [implement-gallery-close](implement-gallery-close.md) | 作品弹层关闭 | [modernize-site](../../backlog/modernize-site.md) | 表现 | implement-gallery-open | completed |
| [migrate-profile-page](migrate-profile-page.md) | 迁移个人页 | [modernize-site](../../backlog/modernize-site.md) | 表现 | scaffold-astro-project | completed |
| [implement-panel-switch](implement-panel-switch.md) | 个人页面板切换 | [modernize-site](../../backlog/modernize-site.md) | 表现 | migrate-profile-page | completed |
| [remove-legacy-files](remove-legacy-files.md) | 删除旧文件 | [modernize-site](../../backlog/modernize-site.md) | 工程 | 其余全部任务 | completed |

## DoD

- [x] 所有任务状态为完成
- [x] 类型检查、构建与全部测试通过
- [x] 新旧站外观对照通过
- [x] 源文档已反哺更新
