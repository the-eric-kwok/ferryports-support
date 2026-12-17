## Context

App 使用应用内 Safari 打开带语言目录的官网网址。浏览器和 App 可能选择不同语言。

## Goals / Non-Goals

App 入口遵从指定语言。普通浏览、复制分享和旧版入口继续保持各自的行为。

## Decisions

Pages 函数在读取语言偏好之前放行带有 source=app 的语言页面。前端以 history.replaceState 清除标记并在当前历史条目中记录来源。站内普通点击临时传递来源，不在可复制的链接中写入标记。

## Risks / Trade-offs

地址清理依赖 JavaScript。更新脚本版本以避开旧缓存。测试覆盖不同浏览器语言、分享链接和站内跳转。
