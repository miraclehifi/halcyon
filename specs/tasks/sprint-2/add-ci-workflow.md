# 推送后自动检查

**Sprint**: Sprint 2
**状态**: in_progress

- **改动范围**: `.github/workflows/ci.yml`、`playwright.config.ts`（构建等待时间）
- **依赖**: 无
- **需求来源**: [add-ci](../../backlog/add-ci.md)
- **不变量**: 站点代码与测试断言不因 CI 放宽；工作流只有读权限

## DoD

- [ ] PR 上的检查在 Linux 环境通过，重复运行结果一致
- [ ] 本机已有用例无回归
