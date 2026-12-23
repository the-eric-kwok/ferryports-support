## MODIFIED Requirements

### Requirement: 译文语义和事实边界一致

非英语译文（`zh`、`zh-Hant`、`ja`、`ko`）MUST 与实施时核对的英语基线具有相同的功能及隐私含义，覆盖全部实质性章节，不增删承诺。译文 MUST 保持数字、URL、邮箱、命令和配置键，操作名称 SHALL 对照现有 App 对应语言的资源；翻译本身 MUST NOT 改变隐私政策生效或更新时间的含义。

#### Scenario: 支持说明审校
- **WHEN** 对照简体中文、繁体中文、日语、韩语支持页与当前英语支持页
- **THEN** 入门、连接排障、后台定位、证书导入和反馈说明均得到完整翻译
- **AND** 保留后台连接受 iOS 调度及网络条件限制、单文件 1 MiB、PKCS#12 与加密私钥尚不支持、TLS 与 SSH 私钥使用本机钥匙串、旧版迁移及证书目录排除备份等当前事实
- **AND** 命令 `openssl pkey -in encrypted.key -out private.pem` 及 `certFile`、`keyFile`、`trustedCaFile` 保持原值

#### Scenario: 隐私政策审校
- **WHEN** 对照简体中文、繁体中文、日语、韩语隐私政策与当前英语隐私政策
- **THEN** 加密配置与本机钥匙串的区别、私钥迁移、定位及连接记录、服务器及第三方处理、删除与 Keychain 残留、网站托管及联系渠道披露保持等义
- **AND** 译文不作无网络传输、永久后台在线或卸载必然删除所有密钥的承诺

#### Scenario: 联系渠道
- **WHEN** 用户阅读任一语言的反馈及隐私联系说明
- **THEN** 明确 GitHub Issues 公开可见，邮件直接发送作者且不公开展示，提醒勿提供凭据、完整配置、私钥、个人位置或敏感日志
- **AND** 实际 GitHub Issues、邮箱和第三方隐私链接目标与英语基线一致
