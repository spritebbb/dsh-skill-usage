# 🐱 dsh-skill-usage — 实时技能显示小插件 ✨

> **English** · Real-time skill usage display for DeepSeek Harness Web GUI.
> **中文** · DeepSeek Harness 实时技能显示小插件，输入框下方的可爱小徽章～

---

## 🌟 这是什么？

一只安装在 DSH 输入框下方的小徽章，**实时告诉你「现在正在用什么技能」**，悬停还能看到本会话用过的技能历史。装上就能用，不需要任何配置～ 🎉

A tiny chip below the chat input box that shows the **currently active skill**
in real time. Hover to see the full skill history for this session. Zero config,
zero effort. ✨

---

## 🖼️ 截图效果

![Skill usage dock chip in action](docs/screenshot.svg)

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

**不需要任何配置。** 装上后，当模型加载某个技能、或你通过 `/name` 显式调用时，输入框下方会自动出现技能名称徽章。本会话用过多个技能时，悬停可查看完整历史。

**No configuration needed.** The chip appears automatically when the model
loads a skill or you invoke one via `/name`. Before any skill use, the dock
renders nothing.

---

## 🔧 技术原理

- 宿主侧注册 `skillUsage` 会话投影，监听 `skill` 工具调用和用户显式 `/name` 调用，折叠成 `{ active, history }` 状态
- 浏览器侧通过 `useProjection('skillUsage')` 实时读取，渲染到 `conversation.composer.dock` 槽位
- 纯投影模式，无轮询、无额外事件监听、无状态管理

---

## 🐾 Star us!

| English | 中文 |
|---------|------|
| Hey there, lovely human! 👋 If this little plugin made your DSH a tiny bit nicer to use, would you take one second to drop a **⭐ Star** on the repo? Every star is a cookie 🍪 that powers this small plugin — with enough of them, it can keep getting stronger and cuter! Pretty please, the star is just up there in the corner (´｡• ω •｡`) ♡ | 嘿，亲爱的小伙伴！🐾 如果你觉得这个小插件让你的 DSH 用起来更顺手了，能不能花一秒钟，给仓库点一颗 **⭐ Star** 呀？你的每一颗星星，都是给这个小插件充电的 **小饼干** 🍪💖 有了它们，我才有动力继续修炼，变得更强更好用！拜托拜托～星星就在右上角，点一下下就好啦 (´｡• ω •｡`) ♡ |
| —— a tiny plugin that works hard on every line of code 🐱✨ | ——— 一只认真敲代码的小插件 🐱✨ |

---

## License

MIT