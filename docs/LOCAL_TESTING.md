# 本地测试与交接

## 1. 验证仓库逻辑

```bash
node --version
npm test
npm run check:example
```

预期 `PASS: 34 bundled checks`；示例配置应显示 `0 enabled channels`。不需要 `npm install`。测试使用合成数据且不发起外部消息。

### 外观选样页（改动预览时）

用本地浏览器打开[外观对照页](../skills/website-contact-channels/assets/contact-style-preview.zh-CN.html)，无需服务或安装依赖。用 Tab 进入选项，方向键切换 A/B/C，空格切换窄屏；确认桌面上的索引侧栏、正文下方横条和销售名片确实不同。检查 320px 下各方案均为单列，联系资料未增减、未溢出；示例数据不可外呼，不影响实际项目配置。此检查不能替代目标站的 A03–A05 或渠道实测。

## 2. 验证真实公开配置

将 Skill 内的 `assets/contact-input.example.json` 复制到私有项目配置，填写真实值。只将可公开的地址放进构建配置；内部负责人、恢复信息另行保存。批准字段仅表明获准公开，不能替代真实验收。

```bash
node skills/website-contact-channels/scripts/check.mjs /absolute/path/to/contact.local.json
node skills/website-contact-channels/scripts/render-html.mjs /absolute/path/to/contact.local.json /absolute/path/to/contact-qa-fragments.html
```

仅校验 URL 和输入结构，不请求这些地址或发送消息。确认 Signal 使用 App 实际生成的完整链接；LINE 不保留 `YOUR_ID`。原生 HTML 文件是插入现有布局的片段，不是整个站点。

## 3. Astro 项目

按主手册复制参考组件，适配已有脚本、样式、i18n、路由。遵循项目锁文件与包管理器；在该项目运行已有检查、构建和预览。无需为本功能升级 Astro。

```bash
# 在实际 Astro 项目目录运行，命令以该项目 package.json 为准
npm run build
npm run preview
```

覆盖首页、产品、文章、联系页及每种语言；测试 320/390/768/1440px、200% 缩放、Tab 焦点、JS 关闭。侧栏若与正文或其他组件冲突，预留空间或改为文档流。

## 4. 客户联合验收

使用 [A01–A14清单](../skills/website-contact-channels/references/acceptance.md)。账号所有者与同意参与的测试者执行真实收发、回复和电话；按 PASS / FAIL / BLOCKED / NOT_APPLICABLE 留证。未执行项目记录 BLOCKED 及原因，不作通过声明。

## 5. 发布与回滚

仅按本项目已有发布授权执行。保存当前版本、配置、主题或数据备份；发布后清必要缓存并复测。出现错误链接或遮挡时恢复此前已验证版本。公开 issue 仅包含脱敏复现材料。
