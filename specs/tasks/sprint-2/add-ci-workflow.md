# 推送后自动检查

**Sprint**: Sprint 2
**状态**: completed

- **改动范围**: `.github/workflows/ci.yml`、`playwright.config.ts`（CI 并发数）、拖拽惯性用例的事件时间
- **依赖**: 无
- **需求来源**: [add-ci](../../backlog/add-ci.md)
- **不变量**: 站点代码与测试断言不因 CI 放宽；工作流只有读权限

## DoD

- [x] 检查在 Linux 环境通过，重复运行结果一致（最终代码在 PR 与 `master` 上各一次）
- [x] 本机已有用例无回归
