# 终端 Agent 使用说明

适用：Codex CLI、Claude Code、Pi，以及能读取本地文件的其他 Coding Agent。此仓库提供可复用 Skill，并非完整网站应用。不要把仓库本身部署到客户网站。

## 1. 获取 Skill

以下命令适用于 Bash / Zsh（Linux、macOS、WSL）。先检查已有目录，不要覆盖自己的修改。

```bash
mkdir -p "$HOME/.local/share/agent-skills-src"
git clone https://github.com/wowayou/website-contact-channels.git "$HOME/.local/share/agent-skills-src/website-contact-channels"
SKILL_DIR="$HOME/.local/share/agent-skills-src/website-contact-channels/skills/website-contact-channels"
test -f "$SKILL_DIR/SKILL.md"
```

完整目录包含 SKILL.md、references、assets、scripts。不能只复制 SKILL.md。请先审阅内容和脚本，再决定安装。使用前进入**需要修改的真实网站项目根目录**，而非本技能仓库。

## 2. 选择一种安装或调用方法

### A. 通用方式：不安装

启动你使用的终端 Agent，在对话中提供 SKILL.md 的实际绝对路径，并要求读取其引用文件。这也是客户端不支持 Skills 自动发现时的兜底方式。

### B. Codex CLI

用户级目录为 ~/.agents/skills/；项目级目录为目标仓库的 .agents/skills/。以下仅演示用户级安装；如果目录已存在，请先比较内容，不要覆盖。

```bash
mkdir -p "$HOME/.agents/skills"
test ! -e "$HOME/.agents/skills/website-contact-channels" && cp -R "$SKILL_DIR" "$HOME/.agents/skills/"
codex
```

在交互输入框使用 `$website-contact-channels` 加上任务描述，或通过 /skills 选择技能（以安装版本为准）。

### C. Claude Code

用户级目录为 ~/.claude/skills/；项目级目录为 .claude/skills/。

```bash
mkdir -p "$HOME/.claude/skills"
test ! -e "$HOME/.claude/skills/website-contact-channels" && cp -R "$SKILL_DIR" "$HOME/.claude/skills/"
claude
```

在交互输入框使用 `/website-contact-channels` 加上任务描述。Claude Code 的仓库级常驻指导通常使用 CLAUDE.md；不要假定它一定自动读取 AGENTS.md，维护本仓库时明确要求读取。

### D. Pi

可以临时加载，不必复制到全局目录：

```bash
pi --skill "$SKILL_DIR"
```

在 Pi 交互输入框使用 `/skill:website-contact-channels` 加上任务描述。也可将整个目录复制到 ~/.pi/agent/skills/（用户级）或 .pi/skills/（项目级）。支持共享 .agents/skills 的版本可复用该位置，避免重复安装。

以上调用表达式属于 Agent 对话输入，不是 Bash 命令。新安装后建议启动新会话，先确认技能名和实际路径。

## 3. 直接交给 Agent 的任务

```text
使用 website-contact-channels Skill。若未自动发现，请读取
<本地绝对路径>/skills/website-contact-channels/SKILL.md 及必要引用。

在当前网站项目中接入已获客户授权公开的联系方式。
先检查项目规则、框架、布局、现有表单和联系渠道。
Astro 优先，WordPress 次选；保持已有视觉风格与功能。
页脚展示完整已确认渠道，侧栏展示主要直接渠道，移动端无遮挡。
集中维护公开联系方式配置；未确认渠道默认关闭。
按 A01–A14 逐项验收，输出真实测试结果、证据、阻塞项和回滚方式。
未经授权不外发消息、不部署、不推送。
```

提供真实且获准公开的邮箱、国际电话、WhatsApp、企业社媒链接、接待角色与时段；参考 assets/contact-input.example.json。客户本人负责注册、验证码与真实消息往返。不要提交内部资料、密钥或真实聊天内容。

## 4. 检查结果

- 维护本技能仓库时运行 npm test 和 npm run check:example，要求 Node.js 20+，无需安装第三方依赖。
- 在实际网站项目运行该项目自己的检查、构建和预览命令，并检查移动端、键盘操作及真实联系方式。
- A01–A14 未执行的项不得标为通过；语法检查不代表真实消息送达。
- 如果还要建立可靠企业邮箱和网站表单通知，请结合 [enterprise-email-operations](https://github.com/wowayou/enterprise-email-operations)。

## 5. 更新与排查

源仓库没有本地改动时可使用 git pull --ff-only 更新。复制安装的版本不会自动更新：先检查已有技能目录是否存在个人修改，再备份并替换完整目录。重启 Agent，确认使用的是目标版本。未发现技能时，优先检查路径、目录名、SKILL.md 和会话工作目录，或直接采用 A 方案。不要为简单链接开启无限权限。

官方资料（核对日期 2026-11-27）：
- [Codex Skills](https://developers.openai.com/codex/skills)
- [OpenAI CLI 文档中的技能安装目录](https://developers.openai.com/api/reference/cli)
- [Claude Code Skills](https://code.claude.com/docs/en/skills)
- [Pi Skills](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md)

客户端版本和设置可能不同；本说明为依据文档编写的命令示例，尚未在三款终端中逐一执行。
