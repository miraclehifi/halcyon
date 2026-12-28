# 检查通过后自动发布

**Sprint**: Sprint 3
**状态**: in_progress

- **改动范围**: `.github/workflows/ci.yml`、仓库的 Pages 设置（来源为 GitHub Actions）
- **依赖**: [serve-under-base-path](serve-under-base-path.md)
- **需求来源**: [publish-to-pages](../../backlog/publish-to-pages.md)
- **不变量**: 只发布通过测试的构建产物；只有发布步骤拥有写权限；PR 不触发发布

## DoD

- [ ] `master` 推送后自动发布成功
- [ ] 线上两个页面的本站资源全部可访问，无脚本错误
