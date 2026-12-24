# 保留不足一像素的滚动量

**Sprint**: Sprint 2
**状态**: in_progress

- **改动范围**: `src/scripts/side-scroll.ts`
- **依赖**: smooth-wheel-and-keyboard
- **需求来源**: [fix-slow-scroll](../../backlog/fix-slow-scroll.md)、[F-001 验收用例 T23](../../test/features/F-001-site-modernization/acceptance/site-tests.md)
- **不变量**: 浏览器自行滚动后，从实际位置继续累加

## DoD

- [ ] 用例 T23 通过
- [ ] 已有用例无回归
