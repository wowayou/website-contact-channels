# Website Contact Channels

为外贸网站接入可靠的联系方式：**Astro 优先，WordPress 次选，原生 HTML 兜底**。

An English agent skill, Chinese operator guide, and lightweight reference components for international business website contact links.

## 内容

- [中文操作手册](docs/website-contact-guide.zh-CN.md)：账号准备、官方英文资料、中文操作说明、页脚/侧栏接入和联合验收。
- [浏览器阅读版](docs/website-contact-guide.zh-CN.html)：下载后打开，支持目录跳转、代码复制与打印。
- [英文 Skill](skills/website-contact-channels/SKILL.md)：可供 Coding Agent 按项目情况执行。
- [本地测试与交接](docs/LOCAL_TESTING.md)：可运行命令、待验证范围、问题记录。
- [更新记录](CHANGELOG.md)。

基础方式是原生 `mailto:`、`tel:` 和平台官方 HTTPS 链接。默认不安装聊天 SDK，不需要 API 密钥或 MCP。页脚显示已确认的渠道，侧栏只保留最多四个主要直接联系方式；窄屏回到文档流。

支持 Email、Phone、WhatsApp、LinkedIn、Facebook、Messenger、Instagram、Telegram、LINE、Signal，以及经过核实的其他企业主页。主页和直接聊天分开标注，真实消息收发须由账号所有者参与验证。

## 快速开始

需要 Node.js 20 或以上；本仓库基础检查没有第三方 npm 依赖。

```bash
git clone https://github.com/wowayou/website-contact-channels.git
cd website-contact-channels
npm test
npm run check:example
```

复制 `skills/website-contact-channels/` 到目标 Agent 支持的技能目录，或直接要求 Agent 读取该目录下的 `SKILL.md`。客户端技能目录请按其当前文档确认。不要将整个技能目录部署到生产网站。

Astro 集成：从 `skills/website-contact-channels/assets/astro/src/` 复制 `contact/` 和两个 Contact 组件，按中文手册接入现有 Footer 与 BaseLayout。默认配置全部关闭；填入客户批准的真实公开信息后再启用。现有网站的依赖、构建和视觉测试在目标项目完成。

## 终端 Agent 使用与维护

- [终端 Agent 使用说明](docs/AGENT_USAGE.md)：Codex CLI、Claude Code、Pi 的安装、调用、更新与排查。
- [AGENTS.md](AGENTS.md)：维护本仓库时遵循的项目规范，不是客户网站的执行 Skill。

## 可以直接给 Agent 的任务

```text
读取 skills/website-contact-channels/SKILL.md，检查当前项目规范、布局和已有联系方式。
保留现有设计与无关修改，使用客户确认的公开信息，集中维护配置。
页脚放已批准的全部渠道，侧栏放主要直接联系入口；窄屏不遮挡内容。
完成本地实现和实际可做的检查，按 A01–A14 记录证据及尚缺条件。
真实账号验证、外发消息、发布和费用按已有授权范围执行。
不要把参考示例的测试结果当作本项目已验收。
```

## 已验证和未验证

2026-11-27：34 项 Node 链接逻辑检查通过；Skill 结构校验通过。修复了 Signal fragment 分享链接、LINE 示例占位符和邮箱域名标签校验。

**待本地验证：**真实 Astro 编译/类型检查、实际 WordPress 主题集成、视觉/移动端/无障碍及 A01–A14 的真实账号往返。此前参考环境未能访问 npm registry，因此未完成 Astro 编译。本仓库不是已经验证可直接部署的完整 Astro 应用。

语法检查不证明账号归属、服务可用性或消息送达。示例号码和地址不得用于实际业务；不要提交密码、验证码、API key 或客户私密信息。

## Contributing

欢迎通过 issue/PR 提供实际环境、复现步骤、预期与实际结果；请删除私人联系方式和凭据。保持零依赖基础链接路线，新增平台时给出官方原始资料并补充有意义的验证用例。

## License

[MIT](LICENSE). Third-party service names and linked documents belong to their respective owners. The license covers this repository's original code and documentation, not external platform content or trademarks.
