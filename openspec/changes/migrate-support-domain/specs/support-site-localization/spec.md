## ADDED Requirements

### Requirement: 支持网站域名迁移

站点 SHALL 使用 https://ferryports.erickk.app 作为规范来源，保留五种语言的页面和 App 链接语义。

#### Scenario: 访问历史地址
- **WHEN** 用户访问 ferryports.app 的已有网址
- **THEN** Cloudflare 返回 301，目标为新域名下的相同路径并保留查询字符串
- **AND** 原 GitHub Pages 的文章在启用 JavaScript 时跳转至对应规范页面并保留查询和锚点

#### Scenario: 发现新站页面
- **WHEN** 搜索引擎读取网页、站点地图和 robots.txt
- **THEN** 规范网址、语言备选网址、站内结构化数据和站点地图都使用新域名
