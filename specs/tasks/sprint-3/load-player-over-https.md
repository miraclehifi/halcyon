# 手机上的音乐播放器通过 HTTPS 加载

**Sprint**: Sprint 3
**状态**: in_progress

- **改动范围**: `src/layouts/Base.astro`
- **依赖**: [deploy-from-ci](deploy-from-ci.md)
- **需求来源**: [publish-to-pages](../../backlog/publish-to-pages.md)（上线检查发现：网易云对手机访问会跳转到 `http://` 地址，被 HTTPS 页面拦截）
- **不变量**: 页面外观不变；开发服务器仍可用局域网 HTTP 地址访问

## DoD

- [ ] T26 通过，已有用例无回归
- [ ] 线上以手机尺寸访问时 9 个播放器都能显示
