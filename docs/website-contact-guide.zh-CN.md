# 外贸网站联系方式接入手册

**适用对象：企业负责人、销售、建站开发者、Coding Agent**
版本 1.1 · 官方资料核对日期 2026-11-27 · Astro 优先，WordPress 次选

## 01｜先确定要做什么

目标不是把一排社媒图标摆上网站，而是让海外买家在需要询价时，能找到真实的销售人员并得到回复。

推荐首期：企业邮箱 + 国际电话 + WhatsApp Business（实际可用时）+ 已经运营的 LinkedIn / Facebook 企业主页。保留原有询盘表单。主页是品牌展示入口，只有经过独立消息测试的渠道才算直接联系入口。

| 渠道 | 建议位置 | 能解决什么问题 |
|---|---|---|
| Email | 页脚 + 侧边栏 | 正式询价、图纸、报价与留档 |
| Phone | 页脚 + 侧边栏 | 紧急沟通、电话确认 |
| WhatsApp | 页脚 + 侧边栏 | 快速聊天与附件沟通 |
| LinkedIn、Facebook | 页脚 | 公司身份、品牌展示；可能支持站外私信 |
| Messenger、LINE、Telegram 等 | 按需求加入页脚；必要时替换侧栏一个渠道 | 买家习惯使用的即时通信 |
| 现有 Contact / RFQ 表单 | 保留原入口；必要时侧栏加入 Contact 链接 | 不安装 App、不登录社媒也能提交需求 |

**设计规则：** 页脚放全量已确认渠道；快捷联系区只放 2–4 个主要直接渠道，不要求固定在右侧。窄屏通常让它跟随正文排列；其他布局也可以，但不能遮挡内容或妨碍操作。优先显示文字，不只显示图标。邮件地址及电话号码必须可复制。所有联系方式从同一份配置维护，不为基础链接引入 API、SDK、MCP、聊天插件或服务器。

**先看效果，再选外观。** [打开三种外观对照（本地 HTML，无需安装）](../skills/website-contact-channels/assets/contact-style-preview.zh-CN.html)。同一张虚构工业配件页可以切换「规格索引」「询价横条」「销售名片」，也能模拟窄屏。实际接入不必从这三款里选。开发者可以全部另做，例如把联系入口放在买家选完型号的位置，而不再加一个浮动栏。请在你的网站页面上比较方案，选定后再接入；查看预览不表示同意上线。

## 02｜客户与开发者如何配合

### 开工资料表（复制给客户填写）

| 需要的信息 | 客户填写 |
|---|---|
| 企业英文名、官网、业务类型 |  |
| 目标市场 / 语言 |  |
| 可公开的业务邮箱 |  |
| 国际联系电话、服务时段（含时区） |  |
| WhatsApp Business 注册号码或官方短链 |  |
| LinkedIn / Facebook 公开主页 URL |  |
| 其他要接入的渠道及实际链接 |  |
| 主接待人及替补（内部记录，不公开个人信息） |  |
| 原有联系页 / 询盘页地址 |  |
| 允许公开上述地址、号码、链接 | 是 / 否 |

客户本人负责注册、验证码、实名/企业审核（如需要）、找回方式、双重验证、授权与接待；开发者负责核对格式、页面实现、测试与交接。账号属于客户，不用开发者个人手机号替代。平台地区可用性、账号资格和审核结果因主体及地区而异；不能注册或无法稳定接待就暂不展示，不使用虚假资料或规避限制的办法。已存在的可靠账号直接复用。

顺序：选择渠道 → 客户开通及配置 → 客户提供公开链接 → 对照项目预览、选定外观 → 开发者接入测试环境 → 客户联合验收 → 经同意上线 → 复测与维护。不要把真实密码、验证码、密钥发给 Agent。

## 03｜逐个开通渠道：从账号到链接

以下使用虚构示例 `sales@example.com`、北美保留示例号码 `+1 202 555 0123` 和 `REPLACE-ME`。**不能将这些示例发布到生产网站，也不要向示例账号发送消息。** 官方页面如无中文，下方是对应操作要点的中文说明，不是逐字全文翻译。菜单会随版本和账号状态变化，遇到不同界面以官方文档和实际后台为准。

### 3.1 邮箱：Email

1. 企业先确认有自有域名和可使用的业务邮箱，例如 `sales@企业域名`。已有邮箱不重复注册。没有邮箱时由企业用自己的管理账号向邮箱服务商开通，绑定域名、按后台配置 DNS（MX、SPF、DKIM、DMARC），创建销售账号；完整邮箱配置、发信策略与业务人员培训属于独立工作范围。
2. 用独立 Gmail / Outlook 账号给业务邮箱发送测试邮件，销售人员回复；附一个无敏感信息的小 PDF 测试附件。确认不是退信、未异常进入垃圾箱，记录时间。一次成功不保证未来所有邮件送达。
3. 把邮箱交给开发者，生成 `mailto:sales@example.com`。地址直接展示并可复制，点击只打开邮件客户端，并不会自动发送。

```html
<a href="mailto:sales@example.com">sales@example.com</a>
```

官方参考：[MDN HTML 链接元素（英文）](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a)；[MDN 中文](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/a)。中文要点：使用 `mailto:` 调起邮件应用；如果用户没有配置邮件应用，仍需能复制地址或使用表单。

### 3.2 国际电话：Phone

1. 确认由公司控制的手机号或固定电话、可接国际来电、有人值守，并确认国家码/区号。已有号码就复用，不为一个按钮单独购买虚拟号码。
2. 将可拨打的国际号码交给开发者。中国大陆手机号一般写为 `+86` 加实际手机号；固定电话按运营商规定去掉国内长途前缀（如国内区号前导 0），以实际拨通为准。注意不要误删号码中间的合法 0。
3. 展示可读号码和工作时间，例如 `Mon–Fri, 09:00–18:00 (UTC+8)`；链接使用无空格的国际格式。

```html
<a href="tel:+12025550123">+1 202 555 0123</a>
```

4. 从目标市场真实拨打（征得测试者同意），验证接通/留言及回呼；桌面没有拨号软件时仍可复制号码。按钮打开拨号器不等于电话已经接通。

官方参考：[MDN tel/mailto](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a)。

### 3.3 WhatsApp Business：优先用于即时询价

1. 客户从官方应用商店安装 WhatsApp Business（不是非官方修改版）。使用合法、企业可长期控制且符合平台注册条件的号码；避免把现有个人业务记录无备份地迁移。注册前确认地区、号码验证以及日常收发实际可用。
2. 打开应用，选择国家/地区，填写号码，确认并由本人通过短信或语音完成验证码。完善企业名称、类别、头像、网站、营业时间等可用字段。设置两步验证和恢复方式，按实际需求设置欢迎语和离线回复。
3. 在 Business App 的 Tools（工具）→ More（更多）→ Short link（短链接）复制系统生成的链接；菜单位置可能不同。也可以使用官方 `wa.me` 规则，从已确认注册的国际号码生成链接。
4. 示例号码 `+1 202 555 0123` 生成 `https://wa.me/12025550123`。去掉 `+`、空格、括号和国内拨号前缀，保留真实号码中的有效数字。可加预填文字，访客需要自行点击发送。

```js
const number = '+12025550123'; // 示例，必须换成真实号码
const text = 'Hello, I would like to request a quote.';
const href = `https://wa.me/${number.slice(1)}?text=${encodeURIComponent(text)}`;
```

5. 使用与销售账号不同的真实测试账号，从手机和电脑浏览器打开链接、核对业务名称、发送 `CONTACT-QA-20261127-01`，让销售回复；测试未安装 App 时能否使用网页或回到邮箱/表单。客户没有实际注册成功时隐藏按钮。

官方参考：[Business App 开通教程（英文）](https://whatsappbusiness.com/products/business-app-get-started/) · [Click to chat 官方链接规则（英文）](https://faq.whatsapp.com/5913398998672934/?locale=en_US) · [Business Short links（英文）](https://faq.whatsapp.com/502291734918768)。中文要点：官方链接会打开指定号码的会话；号码须已注册，预填文字只进入输入框。基础接入不需 Cloud API 或 Meta 商务验证流程；以后多人客服/自动化另立项目。

### 3.4 LinkedIn：企业身份展示为主

1. 有真实身份且获公司授权的成员注册/登录 LinkedIn，完成必要验证。公司应明确管理员与替补，不共享个人登录密码。
2. 官网右上角 For Business（商务）→ Create a Company Page（创建企业主页）→ Company（公司）。填写真实名称、公开 URL、行业、规模、官网；上传 Logo、封面，补充企业介绍。根据提示完成审核/验证（如有）。如果账号无创建权限，按官方指引处理，不绕过限制。
3. 复制公开主页 URL，例如 `https://www.linkedin.com/company/REPLACE-ME/`。用独立浏览器/账号核实公司身份和正确网址；网站页脚标注 `LinkedIn company page`。
4. 如果需要接收私信，在企业主页管理员视图进入 Inbox（收件箱）→ More（更多）→ Inbox settings（收件箱设置）→ Message button（消息按钮）打开 → 选择至少两个会话主题 → Save（保存）。只有具备功能的主页才可开启；另一个 LinkedIn 成员发送消息，管理员确认收到并回复。若不可用，保留主页，不标成 Chat。

官方参考：[创建企业主页（英文）](https://business.linkedin.com/advertise/linkedin-pages?src=s-bl) · [启用企业主页消息（英文）](https://www.linkedin.com/help/linkedin/answer/a1426073) · [企业主页消息说明（英文）](https://www.linkedin.com/help/linkedin/answer/a1469428)。不需要接入 LinkedIn API，不自行拼接未获官方确认的私信地址。

### 3.5 Facebook / Messenger：主页与聊天分开

1. 获授权的真实 Facebook 用户登录，打开 Pages（公共主页）→ Create（创建），填写名称、类别、官网、邮箱、电话、营业时间，上传头像/封面。给公司指定人员适当的主页管理权限。
2. 在主页中配置 Action button（操作按钮），确认消息设置和 Inbox（收件箱）可用。根据实际界面可以设为发送消息或已验证的 WhatsApp 等入口。
3. 从公开主页复制 `https://www.facebook.com/...`，非管理员访问核对品牌。网站页脚标注 `Facebook page`。
4. 如确实启用了 Messenger 私信，再从实际平台获取/确认 `https://m.me/实际主页标识` 链接，并使用独立用户发送消息、让管理员在 Inbox 回复。未确认直达链接时只用主页 URL，不编造。登录或安装 App 的要求不能由网站保证消除。

官方参考：[Meta 创建 Facebook 主页（英文）](https://business.facebook.com/business/learn/video/create-facebook-page) · [Meta Messenger 文档，m.me 链接说明（英文）](https://developers.facebook.com/docs/messenger-platform/marketing-messages/) · [对应中文参考](https://developers.facebook.com/docs/messenger-platform/marketing-messages/?locale=zh_CN)。后两篇包含营销消息 API 内容，本任务仅参考 m.me 链接概念，不需要营销订阅、API 或自动发送。

### 3.6 可选渠道：按客户习惯添加，不要全部注册

区域是选型线索而非最新市场份额排名。最可靠的证据是现有买家使用习惯、经销商反馈、目标市场实测及销售是否能维护。

| 场景 | 建议渠道 | 具体开通、接入与验收 |
|---|---|---|
| 视觉化产品、零售、消费品 | Instagram | 注册真实业务账号 → 转 Business/专业账号 → 填公司官网、简介、联系信息 → 复制公开主页链接 → 测试非管理员访问；私信另测 Primary / General / Requests 收件箱。 |
| 日本、台湾地区、泰国等市场有需求 | LINE Official Account | 官方管理器创建账号 → Business ID 登录 → 提交真实资料 → 确认聊天功能 → 复制官方分享 URL / QR；也可用官方 `https://line.me/R/oaMessage/%40YOUR_ID`（将实际 `@ID` 编码）。测试加好友、进入聊天和回复。 |
| 买家明确偏好 Telegram | Telegram | 官方 App 用合规号码注册 → Settings 设置公开 username → 检查手机号码可见性和两步验证 → `https://t.me/实际用户名`；必须是能接待的账号而非单纯广播频道，测试私聊往返。 |
| 买家偏好 Signal | Signal | 注册 → 设置个人资料中的 username → QR Code or Link 分享官方生成的唯一链接；不要按用户名猜 URL。测试消息请求、接受和回复。改名/更新链接后必须重新验收。 |
| 韩国、越南等特定买家群 | KakaoTalk、Zalo | 先由客户取得真实业务主页/官方分享地址或二维码，核对账号开通条件；以实际 App 生成内容为准。未验证不接入；保留邮箱。 |
| 明确存在 Viber 需求 | Viber | 先核对业务产品与官方链接；官方开发文档的 `viber://pa?chatURI=...` 属于 Bot，不适用于任意个人手机号，不默认接入或购买。 |
| 有维护内容资产 | YouTube、X、TikTok | 从实际企业主页复制公开 URL，验证公司归属，只作为品牌入口，不承诺私信。 |
| 现有客户习惯 | WeChat | 获得授权的业务二维码，使用另一个设备扫码验证及回复；在页面提供文字说明和备用邮箱。不要发布私人二维码或假设通用深链。 |

原始官方资料（中文操作摘要见表）：[Instagram Business](https://business-auth.facebook.com/business/learn/lessons/setting-up-instagram-business-account) · [LINE 官方账号创建](https://help.line.me/official_account/web/categoryId/20010172/pc?contentId=20013134&lang=en) · [LINE URL scheme](https://developers.line.biz/en/docs/messaging-api/using-line-url-scheme/) · [Telegram FAQ](https://telegram.org/faq/) · [Telegram 深链](https://core.telegram.org/api/links) · [Signal 用户名与隐私](https://support.signal.org/hc/en-us/articles/6712070553754-Phone-Number-Privacy-and-Usernames) · [KakaoTalk Channel](https://developers.kakao.com/docs/en/kakaotalk-channel/common) · [Viber Bot 深链](https://developers.viber.com/docs/tools/deep-links/)。Zalo、WeChat 普通业务账号的可公开链接未在本轮确认具体官方实现，不猜测 URI；以实际官方后台提供的分享功能为准。

## 04｜具体案例：Astro 网站（首选）

场景：虚构的工业配件企业要让客户在产品页发邮件、打电话或 WhatsApp 询价，页脚再放公司 LinkedIn、Facebook。使用现有 Astro 项目，不新增后台。

### 第一步：找到正确文件

在项目根目录查看 `package.json` 和 `src`。常见目录如下（不要求现有项目完全一致）：

```text
src/
  contact/contact.json         # 唯一公开联系方式配置
  contact/contact-links.mjs    # 格式校验与 URL 生成
  components/ContactLinks.astro
  components/ContactRail.astro
  components/Footer.astro     # 项目已有
  layouts/BaseLayout.astro    # 项目已有
```

从随附 `skill.zip` 解压 `website-contact-channels/assets/astro/src/`，复制 `contact/` 及两个 Contact 组件到实际项目 `src/` 对应目录。不要覆盖原有 Footer 或 BaseLayout；已有同名文件先审查差异。示例布局和 `contact-demo.astro` 仅供临时演示。

### 第二步：填写一次数据

在 `src/contact/contact.json` 中找到 email、phone、whatsapp、linkedin、facebook。用实际客户信息替换 `value`。仅对客户确认可公开的真实渠道设 `enabled: true`、`approved: true`，并填写接待角色 `owner`。侧栏只允许直接渠道，最多四个。当前模板全部关闭，避免误发假号码。下面演示一个邮箱项的格式，示例不允许通过生产校验：

```json
{"id":"email","value":"sales@example.com","enabled":false,"approved":false,"sidebar":true,"owner":"sales"}
```

邮箱填写纯地址，电话和 WhatsApp 填 `+国家码及号码`（无空格），其他社媒填完整的 HTTPS 官方公开 URL。可选渠道新增同结构一行，ID 参照 `contact-links.mjs` 的支持清单。现有 Contact/Form 路径在实际布局中按网站路由另行复用；输入模板的 `contactPage` 仅记录资料，不会自动生成路由。私人接待信息单独留存，不提交到公开仓库。

### 第三步：放到页脚与侧边栏

编辑现有 `src/components/Footer.astro`，在原本的 frontmatter（两行 `---` 包围的代码区）加入 import；在已有的 `<footer>` 内插入组件，保留原有内容：

```astro
---
import ContactLinks from './ContactLinks.astro';
---
<footer>
  <!-- 保留原有页脚内容 -->
  <ContactLinks placement="footer" />
</footer>
```

编辑现有 `src/layouts/BaseLayout.astro`（以你的文件名为准），在 frontmatter 导入 `ContactRail`，在主要内容后、现有 Footer 之前插入 `<ContactRail />`：

```astro
---
import ContactRail from '../components/ContactRail.astro';
import Footer from '../components/Footer.astro';
---
<!-- 示意：保留项目原有 html/head/body，不要整体覆盖 -->
<main><slot /></main>
<ContactRail />
<Footer />
```

参考组件默认宽屏固定右侧、窄屏回归文档流，阈值 1200px × 650px。必须预留约 14rem 内容空间或改为普通侧栏，否则可能覆盖正文。如果已有产品详情侧栏，直接在既有 `<aside>` 内使用 `<ContactLinks placement="sidebar" />`。按站点风格调整颜色、间距、移动端位置和多语言文案，避免与现有聊天/隐私弹窗冲突。

官方参考：[Astro Components 英文](https://docs.astro.build/en/basics/astro-components/) / [中文](https://docs.astro.build/zh-cn/basics/astro-components/)；[Layouts 英文](https://docs.astro.build/en/basics/layouts/) / [中文](https://docs.astro.build/zh-cn/basics/layouts/)。Astro 组件可以构建为普通 HTML，这个功能不需要 React 客户端水合或任何 API。

### 第四步：本地检查与上线

在终端执行（以下路径按实际位置改；假设 npm 项目、已有依赖）：

```bash
# 在 Astro 项目根目录
node /path/to/website-contact-channels/scripts/check.mjs src/contact/contact.json
npm run dev
# 打开终端给出的 localhost 地址，逐页点击测试
npm run build
npm run preview
```

如果原项目用 pnpm/yarn/bun，请使用其锁文件对应命令；依赖没安装时遵循项目说明，已有 npm 锁文件才使用 `npm ci`。不要为了添加链接升级 Astro。没有现有项目时可执行 `npm create astro@latest`，选最简模板、按提示安装后复制上述参考文件和 demo layout/page，再访问 `/contact-demo/`，生产前删除 demo 页面。

当前版本通过 34 项 Node 链接逻辑检查及 Skill 结构校验；Astro 真实项目构建、WordPress 接入及账号通信由使用者在本地完成。此前参考实现因环境网络限制未完成 Astro 编译，不能视为生产验收。

## 05｜WordPress：不用编程的优先路线

登录网站管理员后台，先备份数据库和主题，在测试站修改；确认是区块主题还是传统主题。已有页脚/侧栏构建器时优先使用它，不装新插件。

### A. 区块主题（后台有 外观 → 编辑器）

1. `Appearance → Editor → Patterns → Template Parts → Footer`（外观 → 编辑器 → 样板 → 模板部件 → 页脚）。打开已有 Footer，保留原版权、政策、导航等内容。
2. 添加 Paragraph/Buttons（段落/按钮）填写可见邮箱及电话。选中文字添加 `mailto:实际邮箱`、`tel:+实际国际号码`；预览确认链接未被编辑器错误改写。也可以添加 Custom HTML（自定义 HTML）块并粘贴安全的链接代码。
3. 添加 Social Icons（社交图标）块 → `+` 选择 WhatsApp、LinkedIn、Facebook 等 → 点击各图标输入实际 URL → Enter。尽可能打开 Show text（显示文字），确保链接目的明确。
4. 在实际使用的 Sidebar 模板部件或产品页模板添加同样的 2–4 个主要联系入口。没有侧栏则将主要渠道制作成同步样板，插入对应模板，移动端放在正文末尾；页脚可另外放品牌主页。没有全局侧栏支持时由开发者通过子主题实现，不修改父主题。保存时核对受影响的模板，逐页预览。

### B. 传统主题（后台有 外观 → 小工具 / 自定义）

1. `Appearance → Widgets` 或 `Appearance → Customize → Widgets`，找到主题真实提供的 Footer / Sidebar 区域。
2. 添加 Custom HTML 或支持的段落、社交图标块；也可在现有页面构建器的全局 Footer/Sidebar 中添加链接。若区域不存在，交给开发者使用子主题或现有构建器，不随意更换主题。
3. 粘贴示例（必须换为真实联系方式），保留其他小工具：

```html
<nav aria-label="Business contacts">
  <ul>
    <li><a href="mailto:sales@example.com">sales@example.com</a></li>
    <li><a href="tel:+12025550123">+1 202 555 0123</a></li>
    <li><a href="https://wa.me/12025550123">WhatsApp</a></li>
  </ul>
</nav>
```

如需浮动栏，用主题提供的可控设置或开发者添加 scoped CSS（仅针对联系模块的样式），在移动端改为普通文档流；没有经验证的浮动实现时优先普通侧栏。保存、清除页面/CDN 缓存、在未登录窗口检查。编辑权限可能导致 HTML 被过滤，检查前端结果，不绕过权限。回滚方法：恢复原模板/小工具及 CSS，必要时使用备份。

官方资料：[Site Editor](https://wordpress.org/documentation/article/site-editor/) · [Social Icons](https://wordpress.org/documentation/article/social-icons/) · [Template Parts](https://developer.wordpress.org/themes/templates/template-parts/) · [Classic Widgets](https://wordpress.org/documentation/article/manage-wordpress-widgets/)。中文操作说明见上述两条路线。

## 06｜兜底：其他架构、纯 HTML 或建站平台

如果网站只能编辑 HTML，使用原生 `<a>` 连接。若能运行 Node，使用 Skill 内的生成工具读取已确认的 JSON 配置：

```bash
cd /path/to/website-contact-channels
node scripts/check.mjs /path/to/real-contact.json
node scripts/render-html.mjs /path/to/real-contact.json fragments.html
```

打开生成的 `fragments.html`：将 Sidebar fragment 放入现有侧栏或正文之后，Footer fragment 放进原页脚，CSS 放到原样式文件（若站点安全策略不允许内联样式）。不要将整个片段覆盖已有 HTML。无法全局编辑的 SaaS 建站平台，使用其官方全局页脚、侧栏、自定义链接或联系页功能；不能实现浮动侧栏时采用普通联系区，记录限制并征得同意。

已有表单保留原有效链路；若没有，需另行设计数据存储、校验、反垃圾、隐私告知与邮件通知。这里不提供假表单提交接口，不把 `mailto` 当作可靠的表单后端。

## 07｜什么时候才需要升级到真正的在线聊天？

初期不需要。若多人轮班、多个社媒消息漏接、需要分配会话和统一历史，可考虑开源 [Chatwoot](https://github.com/chatwoot/chatwoot)。它提供网站聊天和多渠道客服能力，但社媒接入权限、版本功能及自托管成本需另核对。

实际网站聊天接入路线：开通客户拥有的 Chatwoot 实例 → Settings → Inboxes → Add Inbox → Website → 填网站名称/域名 → 分配客服 → 复制官方生成的代码 → 在测试站按现有隐私/同意策略加载 → 真实客户与客服测试、离线留言及回退。保留原有邮件、电话。参考：[Website live chat settings explained（英文）](https://app.chatwoot.com/hc/user-guide/articles/1677580558-website-live-chat-settings-explained)。不因网站有 WhatsApp 按钮就购买 WhatsApp API 或聊天插件。

## 08｜追踪效果（可选，不是基础接入前置条件）

区分点击、真实询盘、有效询盘、成交：点击只证明用户尝试联系。已有 GA4/GTM 的站可以增加 `contact_click` 事件，参数只传 `channel`（例如 whatsapp）与 `placement`（footer/sidebar），不传号码、邮箱、消息内容或完整外链。核对现有自动 outbound click 是否收集包含敏感信息的 URL，按需要关闭或脱敏，避免重复计数；遵守现有同意机制，不影响链接正常导航。

具体设置：在现有 GTM/代码中识别 `a[data-contact-channel]`（也识别其内部元素），读取 `data-contact-channel`、`data-contact-placement`，发送一次自定义事件；用调试视图和浏览器网络请求验证，不把点击直接标成已获得询盘。没有统计系统就暂不加。业务人员另用台账记录来源与是否有效。

原始资料：[GA4 出站点击教程（英文）](https://support.google.com/analytics/answer/13566436?hl=en) · [避免发送个人身份信息（英文）](https://support.google.com/analytics/answer/6366371?hl=en) · [Google Organization 结构化数据（英文）](https://developers.google.com/search/docs/appearance/structured-data/organization)。后者可选：将真实企业社媒主页写入已有 Organization.sameAs，核对电话与公开身份，不保证排名提升。

## 09｜联合验收：上线前必须完成的 14 项

每项状态：通过 / 失败 / 阻塞（含未执行） / 不适用（需说明）。以下为验收标准，不是已通过的结果。所有已启用渠道须通过相关检查；客户同意不启用的可选渠道才标记不适用。

| 编号 | 验收项 | 通过标准 / 证据 |
|---|---|---|
| A01 | 账号归属 | 客户批准公开地址；管理员、找回方式、双重验证及接待替补可控。 |
| A02 | URL 正确 | 生产配置无占位符或密钥；邮箱、国际号码、社媒官方地址、预填文字编码正确；保留校验输出。 |
| A03 | 外观与位置 | 对照客户选定的预览和调整意见（或记录沿用现有外观的原因）；页脚全量、侧栏仅主要直接渠道；首页、产品、文章、联系页及各语言实际检查，不破坏旧布局。 |
| A04 | 布局与遮挡 | 检查 320/390/768/1440px、200% 缩放、手机与电脑；滚动页面并打开已有菜单、隐私提示或客服组件，确认内容可读、控件可操作、无横向溢出。 |
| A05 | 无障碍 | 用键盘和触屏找到并启用链接，焦点清晰、名称可读，建议触控高度至少 44px。若有展开面板，不靠悬停也能开关，焦点不会被困住；关闭 JS 后基础链接仍有效。 |
| A06 | 邮件 | Gmail 和 Outlook 分别真实来信、销售回复，附件正常；没有邮件应用时可复制邮箱。 |
| A07 | 电话 | 手机拨号器显示真实国际号码；从目标市场拨通或留言并完成回呼。 |
| A08 | WhatsApp | 手机/电脑入口到正确业务账号；独立账号发送测试消息，销售收到并回复。 |
| A09 | 社媒主页 | 每个公开 URL 打开真实公司主页，非管理员验证；未开启私信不标为聊天。 |
| A10 | 其他聊天 | 对每个已启用直接聊天账号完成真实收发及回复；附加好友/登录要求明确。 |
| A11 | 降级 | 没安装 App、未配置邮件程序、无法登录社媒时，仍能看到邮箱/现有表单；没有空按钮。 |
| A12 | 数据统计 | 若在范围内，调试验证单次事件、同意机制及不传个人信息；点击不等于询盘。 |
| A13 | 发布 | 构建、检查、经授权部署、清缓存及生产复测；保存版本或备份、记录回滚方法。 |
| A14 | 客户交接 | 客户本人登录所有已启用账号，独立接收回复，会修改公开信息或联系维护者；确认接待时段。 |

验收记录格式：日期｜编号｜渠道｜页面/位置｜设备/浏览器｜状态｜证据位置｜负责人｜下一步。例：`2026-11-27｜A08｜WhatsApp｜产品页/侧栏｜Android｜阻塞｜等待客户测试账号｜销售｜完成收发复测`。截图隐藏手机号之外的私人信息、验证码和聊天内容；不要向不知情的第三方发送测试消息。

## 10｜故障排查与长期维护

| 现象 | 优先排查 |
|---|---|
| Email 点击没反应 | 设备是否有默认邮件应用；检查 mailto 语法；可复制地址并测试直接发信。 |
| 邮件能发但销售收不到 | 查看垃圾箱、退信、MX、身份验证、服务商限制；网站通知链路另查。 |
| WhatsApp 提示号码不存在 | 核对真实注册号码、国家码、国内前缀、是否更换号码；不猜新号码。 |
| LinkedIn/Facebook 能打开但不能聊天 | 功能资格、消息开关、管理员权限、登录状态；降级成企业主页入口。 |
| 侧栏挡住产品内容 | 预留空间，减少按钮，改成 in-flow；检查 cookie 条、已有浮动按钮和手机宽度。 |
| 修改后线上仍是旧链接 | 核对编辑的是实际布局/模板；重新构建部署或清 WordPress/CDN 缓存。 |
| 点击数多但无询盘 | 独立检查真实收发、销售接待、客户意图；不要用点击证明成交。 |

建议每月检查一次（与客户约定），账号更换、离职、域名、主题和布局变更后立即复测。交接时说明配置文件、账号管理员、接待人、备份、已测范围和未解决问题。开发者不得保留客户账号密码。

## 11｜如何使用配套 Skill

终端 Agent 的安装、调用和更新，请统一参考 [README.md — 安装与使用](https://github.com/wowayou/website-contact-channels#安装与使用)。实际执行以 [SKILL.md](https://github.com/wowayou/website-contact-channels/blob/main/skills/website-contact-channels/SKILL.md) 及其引用的资源为准。本手册为人工操作说明，不另维护 Agent 执行标准。

**验收边界：** 本手册与 Skill 是可复用交付材料；没有在真实客户网站上执行账号注册、消息收发或生产部署。实际接入必须按 A01–A14 记录证据。
