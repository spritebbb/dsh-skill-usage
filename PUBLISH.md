# 🐱 dsh-skill-usage — 侧边栏技能中心 ✨

> **English** · Sidebar skill hub for DeepSeek Harness Web GUI.
> **中文** · DeepSeek Harness 侧边栏技能中心，显示当前技能并可一次启用多个技能～

---

## 🌟 这是什么？

一只安装在 DSH 侧边栏底部的小徽章，**实时显示当前会话正在使用的技能**，
点击可查看本会话已用技能历史，以及**勾选一个或数个可用技能，一次「启用」**
——技能说明注入对话上下文，模型整轮可用。装上就能用，不需要任何配置～ 🎉

A sidebar badge that shows the **currently active skill** in real time.
Click to see the full skill history and **enable one or several skills at once**
— the selected skills are injected into the conversation so the model can use
them throughout. Zero config, zero effort. ✨

---

## 🖼️ 截图效果

![Skill usage sidebar hub in action](docs/screenshot.svg)

_占位截图：等 DSH 重启后换成真实截图（替换 `docs/screenshot.svg` 或另存为 `docs/screenshot.png`）_

---

## 📦 安装

### 从商店安装

```bash
dsh plugin --profile web add dsh-skill-usage
```

### 本地安装（自创作插件）

```bash
dsh plugin --profile web add /path/to/dsh-skill-usage
```

---

## 🎯 使用方法

**不需要任何配置。** 装上后，侧边栏底部会出现技能徽章。模型加载某个技能、
或你通过 `/name` 显式调用后，徽章显示当前技能。点击徽章打开面板：

- **本会话已使用** — 已用技能列表
- **可用技能** — 当前会话可用的技能目录，支持多选勾选
- **启用 (N)** — 把选中的技能（单个或数个）以 `/name` 手势一次发送，
  Host 自动注入技能说明，模型整轮对话可用

**No configuration needed.** The skill badge appears at the bottom of the
sidebar when the model loads a skill or you invoke one via `/name`. Click
the badge to open the panel:

- **Used this session** — skills used so far
- **Available skills** — the session's skill catalog, checkbox-selectable
- **Enable (N)** — send all selected skills as one `/name` prompt; the host
  injects each body, so they stay available for the whole conversation

---

## 🔧 技术原理

- 宿主侧注册 `skillUsage` 会话投影，监听 `skill` 工具调用和用户显式
  `/name` 调用，折叠成 `{ active, history }` 状态
- 浏览器侧通过 `sidebar.footer.action` 槽位渲染，投影值读取自全局
  `useSessions` 的列表行投影值（Host 已折叠入行）
- 启用技能：通过 `session.prompt` 发送 `/name1 /name2` 用户消息，Host
  的 tool-skill 预步自动识别手势并注入技能正文，纯 DSH 标准路径
- 无轮询、无额外事件监听、无状态管理

---

## 🐾 Star us!

| English | 中文 |
|---------|------|
| Hey there, lovely human! 👋 If this little plugin made your DSH a tiny bit nicer to use, would you take one second to drop a **⭐ Star** on the repo? Every star is a cookie 🍪 that powers this small plugin — with enough of them, it can keep getting stronger and cuter! Pretty please, the star is just up there in the corner (´｡• ω •｡`) ♡ | 嘿，亲爱的小伙伴！🐾 如果你觉得这个小插件让你的 DSH 用起来更顺手了，能不能花一秒钟，给仓库点一颗 **⭐ Star** 呀？你的每一颗星星，都是给这个小插件充电的 **小饼干** 🍪💖 有了它们，我才有动力继续修炼，变得更强更好用！拜托拜托～星星就在右上角，点一下下就好啦 (´｡• ω •｡`) ♡ |
| —— a tiny plugin that works hard on every line of code 🐱✨ | ——— 一只认真敲代码的小插件 🐱✨ |

---

## License

MIT