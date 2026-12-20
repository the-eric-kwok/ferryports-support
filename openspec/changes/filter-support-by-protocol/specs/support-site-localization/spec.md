## MODIFIED Requirements

### Requirement: SSH 本地端口转发帮助

支持页 SHALL 以五种站点语言提供 SSH 转发教程入口。教程 SHALL 说明如何配置 SSH 转发、固定主机指纹，以及从其他 App 连接本机端口。

#### Scenario: 首次配置 SSH 转发

- **WHEN** 用户从任一语言的支持页打开 SSH 教程
- **THEN** 能找到设置 SSH 服务器、认证、指纹核对、回环端口和启用转发的说明

#### Scenario: 连接失败

- **WHEN** 服务器更换主机密钥
- **THEN** 页面说明通过可信渠道核对新指纹的方法

#### Scenario: 按协议查看帮助

- **WHEN** 用户打开任一语言的支持页
- **THEN** 页头右上角的协议选择器默认选择 FRP，可用键盘或点按切换到 SSH
- **AND** 添加连接、NAS、自动重连、连接排查和密钥说明仅显示当前协议的内容，目录同步变化
- **AND** 两种模式都保留后台运行和反馈说明，均不显示局域网直连排查问答

#### Scenario: 恢复 SSH 选择

- **WHEN** 用户选择 SSH 后刷新页面或从 SSH NAS 教程返回
- **THEN** 支持页继续显示 SSH 内容

#### Scenario: 家中没有公网 IP 时访问 NAS

- **WHEN** 用户从任一语言的支持页打开 SSH NAS 教程
- **THEN** 独立页面说明公网 VPS、家中设备和 iPhone 各自的 SSH 方向、账号、地址和端口
- **AND** 教程提供可下载的 VPS 与 systemd 配置示例、开机自启和断线重连的验证步骤

### Requirement: frp STCP NAS 教程

支持页 SHALL 提供五种站点语言的独立 frp STCP NAS 教程入口，并保留教程页面的同页语言切换。

#### Scenario: 从 iPhone 通过 frp 访问家中的 NAS

- **WHEN** 用户从支持页打开 frp NAS 教程
- **THEN** 教程说明 VPS 上的 frps、家中设备的 STCP proxy 和 iPhone 的 STCP Visitor 配置
- **AND** 教程说明 frps Token、STCP secretKey 和三个端口的用途，以及同一台 iPhone 上验证访问和排查故障的方法

#### Scenario: 在支持页选择 SSH 或 frp

- **WHEN** 用户阅读任一语言的支持页并查看 NAS 问答
- **THEN** 支持页只显示所选协议的 NAS 教程入口与适用条件
- **AND** 展开说明后，只显示该协议在家中断网和 iPhone 切换网络时的恢复方式

### Requirement: SSH 跳板机教程

五种语言的支持页 SHALL 仅在 SSH 模式显示跳板机目录项和问答，并从问答链接到同语言的独立教程 `ssh-jump.html`。教程 SHALL 区分 FerryPorts 连接跳板机与同一台 iPhone 上的 SSH 客户端登录内网主机这两个步骤。

#### Scenario: 打开旧跳板机链接

- **WHEN** 用户直接打开 support.html#ssh-jump
- **THEN** 自动选中 SSH，后续点击其他目录项时仍保持 SSH
- **AND** 切换到 FRP 后隐藏跳板机目录项及正文并清除跳板机锚点

#### Scenario: 从问答进入教程并切换语言

- **WHEN** 用户从支持页的跳板机问答进入教程并切换语言
- **THEN** 目标语言仍显示跳板机教程，返回链接指向该语言的 `support.html?protocol=ssh#ssh-jump`
- **AND** 站点地图收录五种语言的教程地址

#### Scenario: 通过本地端口登录内网主机

- **WHEN** 用户按教程配置 SSH 本地转发
- **THEN** 教程说明跳板机需允许转发并能访问目标，列出本地地址、端口及目标地址、端口，解释目标填写 `127.0.0.1` 时指向跳板机自身
- **AND** 教程分别说明两台主机的账号、凭据和指纹核对，示范在同机客户端执行 `ssh -p 2222 alice@127.0.0.1`，并用 `hostname` 验证登录目标

#### Scenario: 跳板机已连接但内网主机登录失败

- **WHEN** 用户在跳板机连接成功后仍无法登录目标
- **THEN** 教程说明如何检查本机端口占用、跳板机到目标的连通性、转发权限和内网主机凭据

#### Scenario: 在 Safari 访问内网网页

- **WHEN** 用户希望访问内网主机上的 HTTP 服务
- **THEN** 教程说明如何另加一条从 `127.0.0.1:18080` 到 `10.0.0.20:8080` 的转发，并在 Safari 打开 `http://127.0.0.1:18080`
