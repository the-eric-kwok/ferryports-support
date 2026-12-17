## Why

App 迁移到官网后，浏览器偏好可能覆盖 App 指定的语言。分享页面时，接收方仍应使用自己的语言偏好。

## What Changes

官网识别 App 入口，显示指定语言并清除临时来源参数。站内阅读和手动切换不影响普通浏览器偏好。

## Capabilities

### New Capabilities

无。

### Modified Capabilities

- `support-site-localization` 区分 App 入口、普通访问和旧版 GitHub Pages 链接。

## Impact

涉及 Pages 函数、语言脚本、五语言页面脚本版本及站点地址约定。
