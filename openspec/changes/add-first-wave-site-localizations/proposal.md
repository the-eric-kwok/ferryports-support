## Why

FerryPorts 的 iOS、iPadOS 和 Android 将同步支持首批五种新增语言。用户应能从应用或商店进入同语言的官网，完成配置、排障和隐私核对。

## What Changes

- 增加德语、西班牙西语、拉美西语、俄语、巴西葡语、越南语六套内容，与既有五套合计十一套。
- 每套补齐首页、支持页、隐私政策、frp 介绍、frp NAS、SSH NAS 和 SSH 跳板机教程，覆盖对应平台说明、下载入口和无障碍文本。
- 更新语言选择、应用直达、站内导航、协议筛选和搜索引擎可发现性，保留旧链接、原语言偏好及两端分阶段上线的边界。

## Capabilities

### New Capabilities

无。

### Modified Capabilities

- `support-site-localization`：覆盖十一套页面及路由、平台说明、隐私、教程和商店入口。
- `frp-introduction`：首页摘要、介绍内容及同页互链覆盖十一套语言。

## Impact

配合应用仓库的 `add-first-wave-ios-localizations`。涉及语言目录、静态资源、站点路由、脚本、站点地图和地址契约。应用和两家商店的本地化在应用仓库规划。本变更不授权切换分支、推送或部署。
