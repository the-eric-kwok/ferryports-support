## Why

显式语言路径的自动跳转使搜索结果与分享地址无法保证语言一致。新旧域名迁移期间，Google 已对日语首页报告规范网址不一致；该问题的成因尚未确定。遵循 Google 多语言站点指南，取消已明确指定语言的地址的自动语言重定向。

## What Changes

- 仅在访问根路径 `/` 时使用语言 Cookie 和 Accept-Language 自动选择语言。
- 所有显式语言路径（包括教程、支持和隐私政策）始终显示路径所指语言。
- 保留手动语言选单、根路径的已选语言偏好、App 来源标记的清理和隔离，以及旧域名迁移规则。分享的显式语言地址不再自动切换为接收方偏好语言。

## Capabilities

- Modified: `support-site-localization`。

## Impact

Cloudflare Pages 中间件、共享语言切换脚本和 35 个页面的脚本缓存版本；覆盖原有“普通访问按浏览器偏好切换语言”的行为，不修改任何译文、canonical、hreflang 或 sitemap。
