# BugShare 卡片主题与组件使用说明

`bugshare` 主题配合一组 `Bs*` 内置组件，用于把普通 Markdown 渲染成「软件推荐 / 效率工具」类公众号文章的卡片排版（红珊瑚主色 `#e74c3c`、Hero 头卡、大号章节水印、渐变摘要卡、文末互动卡等）。

## 启用主题

在编辑器顶部「主题」下拉中选择 **卡片**（`bugshare`），或调用 MCP `render_markdown` 时传 `theme: "bugshare"`，或 CLI `md_wechat_render` 传 `theme: "bugshare"`。

主题本身负责正文、标题、行内代码、代码块、列表、引用等基础样式；卡片结构由下面的组件产生。组件输出内联 `<section style="...">`，可安全经过 DOMPurify 与复制到微信时的 CSS 内联（`juice`）。

## 行内语法

| Markdown     | 渲染效果                            |
| ------------ | ----------------------------------- |
| `**重点**`   | 红色加粗（主题色）                  |
| `==重点==`   | 浅红渐变高亮底 + 红字加粗           |
| `` `code` `` | 浅灰底粉色等宽行内代码              |
| 普通正文     | 16px `#334155`、行高 1.85、两端对齐 |

## 组件速查

组件均为块级、自闭合标签，写在 Markdown 中独占一行，前后各留一个空行。

### `<BsHero>` — 文章头部卡片

| 属性       | 必填 | 默认值 | 说明                                            |
| ---------- | ---- | ------ | ----------------------------------------------- |
| `category` | 是   | —      | 分类标签，如「效率工具」「开源推荐」            |
| `title`    | 是   | —      | 文章主标题（28px）                              |
| `subtitle` | 否   | —      | 副标题                                          |
| `minutes`  | 否   | `4`    | 预计阅读分钟数                                  |
| `words`    | 否   | —      | 字数；填写后才显示「预计阅读 … 分钟 · 共 … 字」 |
| `tags`     | 否   | —      | 话题标签，逗号或空格分隔                        |

```markdown
<BsHero category="效率工具" title="Winc：一款轻快好用的 Rust 代码编辑器" subtitle="打开几个 GB 的大文件也很流畅" minutes="4" words="1479" tags="#Winc, #Rust, #代码编辑器" />
```

### `<BsChapter>` — 章节分隔

| 属性    | 必填 | 默认值         | 说明                                                 |
| ------- | ---- | -------------- | ---------------------------------------------------- |
| `num`   | 是   | —              | 两位章节号，如 `01`                                  |
| `title` | 是   | —              | 章节中文标题                                         |
| `en`    | 否   | `INTRODUCTION` | 英文副标题，如 `INSTALLATION`、`FEATURES`、`SUMMARY` |

```markdown
<BsChapter num="01" title="简介" en="INTRODUCTION" />
```

> 效果说明：60px 半透明红色数字作背景水印，中文标题用 `margin-top:-60px; margin-left:50px` 叠在数字右半部分，属于原版杂志式设计，并非样式错乱。

### `<BsFeature>` — 编号小标题

| 属性    | 必填 | 说明                |
| ------- | ---- | ------------------- |
| `num`   | 是   | 两位数序号，如 `01` |
| `title` | 是   | 24px 粗标题         |

```markdown
<BsFeature num="01" title="方式一：命令安装" />
```

### `<BsCallout>` — 渐变摘要卡

| 属性    | 必填 | 默认值  | 说明                                                                          |
| ------- | ---- | ------- | ----------------------------------------------------------------------------- |
| `badge` | 否   | `TL;DR` | 左上角红色徽章，如 `TL;DR`、`PERFORMANCE`                                     |
| `title` | 是   | —       | 22px 卡片主标题                                                               |
| `desc`  | 否   | —       | 14px 灰色说明文字                                                             |
| `tags`  | 否   | —       | 胶囊标签，逗号/空格分隔或 JSON 数组                                           |
| `body`  | 否   | —       | 卡片正文，**支持行内 Markdown**（`**加粗**`、`==高亮==`、`` `代码` ``、链接） |

```markdown
<BsCallout badge="TL;DR" title="一个窗口管理所有服务器" desc="终端、文件传输、远程桌面与 AI 助手全部整合" tags="#开源, #免费, #跨平台" body="**Motty** 是一款开源桌面 SSH 客户端，==不依赖 Electron==。" />
```

标签中含空格时用 JSON 数组并用单引号包裹属性：

```markdown
<BsCallout badge="PERFORMANCE" title="官方性能数据（macOS）" tags='["#95 ms 冷启动", "#35 MB 内存"]' body="冷启动只需要 ==95 毫秒==。" />
```

### `<BsBanner>` — 红色渐变横幅

| 属性   | 必填 | 说明                                             |
| ------ | ---- | ------------------------------------------------ |
| `text` | 是   | 居中提示文字，常用于安装包获取、公众号回复关键词 |

```markdown
<BsBanner text="关注公众号 BugShare，回复 Winc 获取对应系统的安装包" />
```

### `<BsCompare>` — BEFORE / AFTER 对比

| 属性          | 必填 | 默认值 | 说明           |
| ------------- | ---- | ------ | -------------- |
| `before`      | 是   | —      | 「以前」的描述 |
| `after`       | 是   | —      | 「现在」的描述 |
| `beforeTitle` | 否   | `以前` | 上方小标题     |
| `afterTitle`  | 否   | `现在` | 下方小标题     |

```markdown
<BsCompare before="SSH、SFTP、端口转发和远程桌面需要使用不同软件" after="全部整合到一个窗口中，减少工具切换" />
```

### `<BsTags>` — 胶囊标签组

| 属性      | 必填 | 默认值  | 说明                                 |
| --------- | ---- | ------- | ------------------------------------ |
| `tags`    | 是   | —       | 逗号/空格分隔或 JSON 数组            |
| `variant` | 否   | `light` | `light`（浅红底）或 `dark`（深色底） |

```markdown
<BsTags tags="macOS, Windows, Linux, 免费开源" variant="dark" />
```

### `<BsReactions>` — 文末互动卡

| 属性        | 默认值                  | 说明       |
| ----------- | ----------------------- | ---------- |
| `title`     | `感谢你的阅读与支持！`  | 结语标题   |
| `subtitle`  | `喜欢就互动一下吧～ ♥️` | 结语副标题 |
| `like`      | `喜欢就点个赞吧`        | 点赞提示   |
| `share`     | `分享给更多朋友`        | 转发提示   |
| `recommend` | `推荐给身边的人`        | 推荐提示   |

默认使用无参写法 `<BsReactions />`，即默认红心（♥️）与默认提示文案，不要另行指定 `subtitle`。

```markdown
<BsReactions />
```

## 从普通 Markdown 改造成卡片版

| 原 Markdown                                   | 推荐转换                                  |
| --------------------------------------------- | ----------------------------------------- |
| YAML front matter / `# 标题`                  | `<BsHero>`（避免与 MD 标题重复）          |
| `## 简介` / `## 安装` / `## 功能` / `## 最后` | `<BsChapter num="01" title="…" en="…" />` |
| 开头一段「一句话总结」                        | `<BsCallout badge="TL;DR" … />`           |
| 性能数字、核心指标                            | `<BsCallout badge="PERFORMANCE" … />`     |
| `### 方式一：…`、`### 功能点`                 | `<BsFeature num="01" title="…" />`        |
| 平台支持列表（Windows/macOS/Linux）           | `<BsTags tags="…" />`                     |
| 公众号回复关键词获取安装包                    | `<BsBanner text="…" />`                   |
| 「以前要开多个软件，现在一个窗口」            | `<BsCompare before="…" after="…" />`      |
| 文末「感谢阅读 / 点赞转发」                   | `<BsReactions />`                         |

## 公众号名片

文章末尾（`<BsReactions>` 之前）插入公众号名片，使用内置 `MpProfile` 组件：

```markdown
<MpProfile mpId="MzIzNzI3NjYyMA==" nickname="开元俱乐部" headimg="https://cdn.dog.alianga.com/2026/12/24/472a5354597d3262.png" signature="为求知打造更便捷的服务" serviceType="1" verifyStatus="1" />
```

## 语法注意事项

1. 组件标签必须**独占一行**，且标签名首字母大写；`<Bs... />` 自闭合，非自闭合需另起一行写 `</Bs...>`。
2. 属性用双引号时，值内**不能出现未转义的双引号**；需要引号时改用单引号包裹属性，或使用中文引号「」。
3. `tags` 含空格时必须用单引号包裹的 JSON 数组，例如 `tags='["#95 ms 冷启动"]'`。
4. `body` 是行内 Markdown，不要在里面写多行列表或块级 HTML；需要列表时写在组件外的正文里。
5. 组件内部已携带内联样式，无需再手写 `<section style="...">`。
6. 若文章未使用 `bugshare` 主题，组件仍可渲染，但正文基础排版会沿用所选主题。

## 完整示例

可直接复制到编辑器预览：[`docs/examples/bugshare-article.md`](./examples/bugshare-article.md)。

## AI 自动生成

仓库内提供 `bugshare-markdown` skill（`/bugshare-markdown`），可直接要求 AI「把这篇 Markdown 改成 BugShare 卡片版」或「按 BugShare 风格写一篇 XX 软件推荐文章」。详见 [`.agents/skills/bugshare-markdown/SKILL.md`](../.agents/skills/bugshare-markdown/SKILL.md)。
