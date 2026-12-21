## Context

同一份站点由 Cloudflare Pages 和 GitHub Pages 发布。现有应用可能仍指向历史网址。

## Goals / Non-Goals

保留文章、路径、查询和页内定位。不发布其它功能变更。

## Decisions

先验证子域名，再发布规范网址和站点地图，最后用 Cloudflare 规则将旧主机的全部路径 301 到新主机。GitHub Pages 只在原项目路径上按各页规范网址替换浏览器历史记录。

## Risks / Trade-offs

原域名失效后跳转将停止。保留旧域名所有权验证记录，停止续费前评估历史流量。出现故障时先停用重定向，再回滚 Pages 部署。
