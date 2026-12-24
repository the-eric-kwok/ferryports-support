## MODIFIED Requirements

### Requirement: 支持语言页面完整覆盖

支持网站 SHALL 在 `en/`、`zh/`、`zh-Hant/`、`ja/`、`ko/` 下提供主页、支持页、隐私政策、frp 介绍及全部现有教程。各页 MUST 使用对应语言完整表达内容，品牌、作者署名、技术标识和命令保持原值。

#### Scenario: 根路径选择语言

- **WHEN** 用户访问根路径 `/`
- **THEN** 根据已保存的有效语言 Cookie 或浏览器 Accept-Language 选择语言，没有匹配则选择英语
- **AND** 保留查询参数

#### Scenario: 显式语言链接保持稳定

- **WHEN** 用户直接访问任一语言下任一页面，无论浏览器语言、已保存的偏好、外部分享或 App 入口如何
- **THEN** 页面显示 URL 明确指定的语言，不由服务端或客户端自动切换
- **AND** 页面自身的 canonical、hreflang、查询参数和片段保持原有契约

#### Scenario: 语言切换

- **WHEN** 用户主动选择语言菜单的目标
- **THEN** 打开同类目标语言页面，普通网站的选择影响后续根路径访问；App 入口仍不改变普通网站语言偏好

## ADDED Requirements

### Requirement: App 语言和分享链接保持稳定

本变更替代此前 `preserve-app-link-language` 中普通分享链接根据接收方偏好选语言的行为。

#### Scenario: 打开并分享帮助页

- **WHEN** 浏览器偏好繁体中文，App 打开 `/zh/support?source=app&ref=test#ssh-jump`
- **THEN** 页面显示简体中文，地址变成 `/zh/support?ref=test#ssh-jump`，不新增历史条目
- **AND** 将清理后的网址复制到新标签页仍显示指定的简体中文

#### Scenario: 继续阅读和切换语言

- **WHEN** 用户在 App 页面点击站内文章或手动切换语言
- **THEN** 页面遵循链接语言，地址继续隐藏临时来源标记，浏览器原来的 Cookie 和本地语言偏好保持不变
- **AND** 站内链接原文、下载地址和外部链接不附加来源标记
