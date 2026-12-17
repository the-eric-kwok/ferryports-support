## Why

FerryPorts 增加 SSH 本地端口转发。使用现有 SSH 服务器的用户需要知道如何核对主机密钥、从同一设备的其他 App 访问本机端口，以及如何排查局域网权限。

## What Changes

五种语言的支持页统一提供可切换 frp 和 SSH 协议的连接排查，比较两种方式的自动恢复，并链接到 SSH 跳板机教程和两篇独立的 NAS 教程。跳板机教程说明如何从同一台 iPhone 登录内网主机或访问内网网页。

## Capabilities

### New Capabilities

无。

### Modified Capabilities

- `support-site-localization`：五种语言的支持页提供 SSH 帮助、跳板机教程和两篇 NAS 教程的入口。

## Impact

涉及各语言目录下的 `support.html`、`ssh-jump.html`、`ssh-nas.html`、`frp-nas.html`、站点地图、共享样式和配置示例。
