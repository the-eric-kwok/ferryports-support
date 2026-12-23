## Context

五种语言共用静态站点样式，各自维护支持页和独立教程。

## Goals / Non-Goals

让一次选择控制整个支持页。独立教程保持原有主题，不改变用户的语言偏好。

## Decisions

页头复用原生单选按钮，按 data-protocol 过滤对应内容，未标记的内容始终可读。窄屏将语言选择放到第二行。

默认使用 FRP。通过 protocol=ssh 表达 SSH 选择，刷新和分享时可恢复。旧的 #ssh-jump 链接自动补齐参数。更新地址时保留原有 history.state，避免丢失 App 来源。

## Risks / Trade-offs

旧浏览器若不支持 CSS :has，由脚本通过 hidden 隐藏无关说明。五种语言需同步检查目录与正文。
