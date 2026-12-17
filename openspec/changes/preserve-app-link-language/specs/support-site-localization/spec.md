## ADDED Requirements

### Requirement: App 语言和分享链接

官网 SHALL 对语言路径中带 `source=app` 的请求使用路径语言，不读取或改变浏览器已保存的语言偏好。

#### Scenario: 打开并分享帮助页
- **WHEN** 浏览器偏好繁体中文，App 打开 `/zh/support?source=app&ref=test#ssh-jump`
- **THEN** 页面显示简体中文，地址变成 `/zh/support?ref=test#ssh-jump`，不新增历史条目
- **AND** 将清理后的网址复制到新标签页时按普通网站规则选择语言

#### Scenario: 继续阅读和切换语言
- **WHEN** 用户在 App 页面点击站内文章或切换语言
- **THEN** 页面遵循链接语言，地址继续隐藏临时标记，浏览器原来的 Cookie 和本地语言偏好保持不变
- **AND** 站内链接原文、下载地址和外部链接不附加来源标记
