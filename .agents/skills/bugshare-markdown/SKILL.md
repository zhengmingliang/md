---
name: bugshare-markdown
description: >-
  Write or convert Markdown articles into the BugShare card-style WeChat layout
  used by doocs/md's `bugshare` theme and `<Bs*>` built-in components. Use when
  the user asks for a BugShare-style article, a software/tool recommendation in
  card layout, or to reformat existing Markdown with Hero/Chapter/Callout/Banner/
  Compare/Reactions cards for WeChat publishing.
---

# BugShare Markdown Skill

把普通 Markdown 改写为 doocs/md 的 `bugshare` 卡片版，或从零生成该风格的软件推荐文章。

## 何时使用

- 用户要求「按 BugShare 风格写/改文章」「转成卡片版」「生成公众号推荐文」
- 用户给出软件/工具的资料，希望输出可直接粘贴进微信公众号的 Markdown
- 用户提到 `BsHero`、`BsChapter`、`BsCallout`、`bugshare` 主题

## 输出契约

1. 只输出 Markdown 正文（除非用户额外要求解释）。不要输出 HTML 包裹、`<style>` 块或说明性文字。
2. 假定渲染时已选择 `bugshare` 主题；常规段落直接写 Markdown，卡片结构使用下面的 `<Bs*>` 组件。
3. 组件标签独占一行，前后各留一个空行；自闭合写法 `<BsX ... />`。
4. 组件属性中**不要写未转义的双引号**；需要引号时用中文引号「」或单引号包裹属性。
5. 不要在正文里重复写 `# 文章标题` 或 `## 章节标题`——标题信息放在 `BsHero` / `BsChapter` 里。
6. 不要手写 `<section style="...">` 或内联 CSS，组件已内置与原公众号一致的内联样式。
7. 正文里用 `**词**` 标红重点、用 `==词==` 做浅红渐变高亮、用 `` `code` `` 表示命令/参数名；每段 2–4 句，避免大段文字。

## 组件参考

### `<BsHero>` — 文章头部（每篇 1 个，置顶）

必填：`category`、`title`。可选：`subtitle`、`minutes`、`words`、`tags`（逗号或空格分隔的话题标签）。

```markdown
<BsHero category="效率工具" title="Winc：一款轻快好用的 Rust 代码编辑器" subtitle="打开几个 GB 的大文件也很流畅" minutes="4" words="1479" tags="#Winc, #Rust, #代码编辑器" />
```

分类常用值：`效率工具`、`开源推荐`、`开发神器`、`AI 工具`。`words` 与 `minutes` 可按正文估算填写；只填 `words` 时才会显示「预计阅读 … 分钟 · 共 … 字」。

### `<BsChapter>` — 章节分隔（通常 4 个）

必填：`num`（两位数字）、`title`（中文标题）。可选：`en`（英文大写副标题，默认 `INTRODUCTION`）。

标准结构：

```markdown
<BsChapter num="01" title="简介" en="INTRODUCTION" />
<BsChapter num="02" title="安装" en="INSTALLATION" />
<BsChapter num="03" title="功能" en="FEATURES" />
<BsChapter num="04" title="最后" en="SUMMARY" />
```

若章节主题不同，可替换为 `USAGE`、`ADVANCED`、`TIPS`、`CONCLUSION` 等。`num` 从 `01` 递增。

### `<BsFeature>` — 编号小标题

必填：`num`（两位数字）、`title`。用于「方式一/二」「功能点 01/02…」等二级条目，替代 `###`。

```markdown
<BsFeature num="01" title="方式一：命令安装" />
```

### `<BsCallout>` — 渐变摘要卡

必填：`title`。可选：`badge`（默认 `TL;DR`）、`desc`、`tags`、`body`。

- `body` 支持行内 Markdown（`**加粗**`、`==高亮==`、`` `代码` ``、链接），**不要写多行列表或块级 HTML**。
- `tags` 含空格时用单引号包裹的 JSON 数组。
- `badge="TL;DR"` 用于开头一句话总结；`badge="PERFORMANCE"` 用于核心指标/性能数据；也可用 `HIGHLIGHTS`、`NOTE` 等。

```markdown
<BsCallout badge="TL;DR" title="一个窗口管理所有服务器" desc="终端、文件传输、远程桌面与 AI 助手全部整合" tags="#开源, #免费, #跨平台" body="**Motty** 是一款开源桌面 SSH 客户端，==不依赖 Electron==。" />
```

```markdown
<BsCallout badge="PERFORMANCE" title="官方性能数据（macOS）" desc="冷启动、内存占用与大文件打开表现" tags='["#95 ms 冷启动", "#35 MB 内存"]' body="冷启动到首帧只需要 ==95 毫秒==，打开 3.9 GB 大文件仅 ==154 毫秒==。" />
```

### `<BsBanner>` — 红色渐变横幅

必填：`text`。用于「关注公众号回复关键词获取安装包」等强提示，一般放在「安装」章节末尾。

```markdown
<BsBanner text="关注公众号 BugShare，回复 Winc 获取对应系统的安装包" />
```

### `<BsCompare>` — BEFORE / AFTER 对比

必填：`before`、`after`。可选：`beforeTitle`（默认「以前」）、`afterTitle`（默认「现在」）。适合放在「最后」章节，对比使用前/后的体验。

```markdown
<BsCompare before="SSH、SFTP、端口转发和远程桌面需要使用不同软件" after="全部整合到一个窗口中，减少工具切换" />
```

### `<BsTags>` — 胶囊标签组

必填：`tags`。可选：`variant`（`light` 浅红底 / `dark` 深色底，默认 `light`）。常用于平台支持、许可证、特性关键词。

```markdown
<BsTags tags="macOS, Windows, Linux, 免费开源" variant="dark" />
```

### `<BsReactions>` — 文末互动卡（每篇 1 个，置底）

固定使用无参写法 `<BsReactions />`，即默认红心（♥️）与默认提示文案，不要自定义 `subtitle`（例如不要换成绿色心 💚）。如需自定义才传 `title`、`like`、`share`、`recommend`。

```markdown
<BsReactions />
```

## 标准文章骨架

按这个顺序组织，可稳定复刻参考文章的节奏：

```markdown
<BsHero category="开源推荐" title="{软件名}：{一句话定位}" subtitle="{补充亮点}" minutes="4" words="1500" tags="#标签1, #标签2" />

<BsChapter num="01" title="简介" en="INTRODUCTION" />

<BsCallout badge="TL;DR" title="{一句话价值}" desc="{功能清单简述}" tags="#开源, #免费" body="**{软件名}** 是 {定位}，=={最突出的特点}==。" />

{1–2 段正文：背景、开发语言、开源协议、与主流工具的差异}

<BsChapter num="02" title="安装" en="INSTALLATION" />

<BsTags tags="Windows, macOS, Linux" />

<BsFeature num="01" title="方式一：命令安装" />

{一段说明} + ```bash 代码块

<BsFeature num="02" title="方式二：安装包" />

<BsBanner text="关注公众号 BugShare，回复 {关键词} 获取对应系统的安装包" />

<BsChapter num="03" title="功能" en="FEATURES" />

{可选：一张软件截图 ![...](url)}

<BsFeature num="01" title="{功能点名称}" />

{2–3 句正文，重点用 **加粗** 或 ==高亮==}

... (共 5–10 个功能点，编号递增)

<BsChapter num="04" title="最后" en="SUMMARY" />

<BsCompare before="{传统方式的麻烦}" after="{使用该软件后的改善}" />

<BsTags tags="macOS, Windows, Linux, 免费开源" variant="dark" />

{1–2 段总结与适用人群}

<MpProfile mpId="MzIzNzI3NjYyMA==" nickname="开元俱乐部" headimg="https://cdn.dog.alianga.com/2026/12/24/472a5354597d3262.png" signature="为求知打造更便捷的服务" serviceType="1" verifyStatus="1" />

<BsReactions />
```

### 公众号名片 `<MpProfile>`

用户自己的公众号名片固定放在文末总结之后、`<BsReactions>` 之前，直接原样复制下面这一行，不要改动 `mpId`、`headimg`、`signature` 等任何属性：

```markdown
<MpProfile mpId="MzIzNzI3NjYyMA==" nickname="开元俱乐部" headimg="https://cdn.dog.alianga.com/2026/12/24/472a5354597d3262.png" signature="为求知打造更便捷的服务" serviceType="1" verifyStatus="1" />
```

## 改写已有 Markdown 的映射规则

| 原内容 | 转换为 |
| --- | --- |
| `# 标题` / front matter 中的 title | `<BsHero title="…" />`，并补 `category`、`subtitle`、`tags` |
| 开头的摘要 / 导读 | `<BsCallout badge="TL;DR" … />` |
| `## 简介/安装/功能/最后` | `<BsChapter num="01..04" title="…" en="…" />` |
| `### 方式一/功能点` | `<BsFeature num="01.." title="…" />` |
| 平台/特性行内列表 | `<BsTags tags="…" />` |
| 公众号回复关键词 | `<BsBanner text="…" />` |
| 前后对比段落 | `<BsCompare before="…" after="…" />` |
| 文末致谢、点赞转发 | `<BsReactions />` |
| `**重点**` / `==高亮==` | 保留；正文中的强调尽量用这两种语法 |

改写时保留原文全部事实、命令、链接与图片，只调整结构与卡片化表达；不要编造软件功能、性能数据或下载方式。

## 自检清单

输出前逐项检查：

- [ ] 有且仅有 1 个 `BsHero`（置顶）和 1 个 `BsReactions`（置底），两者之间有 1 个原样的 `<MpProfile>` 公众号名片
- [ ] `BsChapter` 编号从 `01` 连续递增，不与 `BsFeature` 的编号混淆
- [ ] 所有组件标签独占一行，属性引号成对，无未转义双引号
- [ ] `tags` 含空格的项使用单引号包裹的 JSON 数组
- [ ] `BsCallout.body` 只含行内 Markdown，无换行列表或块级标签
- [ ] 正文没有残留的 `#`/`##`/`###` 标题与 `<section style=...>`
- [ ] 未虚构参数、性能数字、安装命令或获取方式

## 完整示例

见 [`docs/bugshare-theme.md`](../../../docs/bugshare-theme.md) 与 [`packages/core/src/extensions/bugshare-components.ts`](../../../packages/core/src/extensions/bugshare-components.ts)（组件真实属性与模板）。
