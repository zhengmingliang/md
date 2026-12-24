import { describe, expect, it } from 'vitest'
import { initRenderer } from '../renderer/renderer-impl'
import { processCSS } from '../theme/cssProcessor'
import { wrapCSSWithScope } from '../theme/cssScopeWrapper'
import { postProcessHtml, renderMarkdown, sanitizeHtml } from '../utils/markdownHelpers'
import { BUILT_IN_COMPONENTS, getBuiltInRegistry } from './component'

function render(md: string): string {
  return renderMarkdown(md, initRenderer({})).html
}

describe(`bugShare components`, () => {
  it(`registers all BugShare components as built-ins`, () => {
    const registry = getBuiltInRegistry()
    for (const name of [`BsHero`, `BsChapter`, `BsFeature`, `BsCallout`, `BsBanner`, `BsCompare`, `BsTags`, `BsReactions`]) {
      expect(BUILT_IN_COMPONENTS.find(c => c.name === name)?.builtIn).toBe(true)
      expect(registry[name]).toBeDefined()
    }
  })

  it(`renders BsHero with category, title, reading time, subtitle and tags`, () => {
    const html = render(`<BsHero category="效率工具" title="Winc：一款轻快好用的 Rust 代码编辑器" subtitle="打开几个 GB 的大文件也很流畅" minutes="4" words="1479" tags="#Winc, #Rust" />`)
    expect(html).toContain(`效率工具`)
    expect(html).toContain(`Winc：一款轻快好用的 Rust 代码编辑器`)
    expect(html).toContain(`1479`)
    expect(html).toContain(`#Winc`)
    expect(html).toContain(`border-radius:14px`)
  })

  it(`renders BsChapter with big numeric watermark and bilingual title`, () => {
    const html = render(`<BsChapter num="01" title="简介" en="INTRODUCTION" />`)
    expect(html).toContain(`CHAPTER 01`)
    expect(html).toContain(`font-size:60px`)
    expect(html).toContain(`简介`)
    expect(html).toContain(`INTRODUCTION`)
  })

  it(`renders BsFeature with numbered red badge`, () => {
    const html = render(`<BsFeature num="03" title="代码格式化" />`)
    expect(html).toContain(`width:28px;height:28px;border-radius:5px;background:#e74c3c`)
    expect(html).toContain(`代码格式化`)
  })

  it(`renders BsCallout with badge, title, desc and tags`, () => {
    const html = render(`<BsCallout badge="TL;DR" title="一个窗口管理所有服务器" desc="全部整合" tags="#开源, #免费" />`)
    expect(html).toContain(`TL;DR`)
    expect(html).toContain(`一个窗口管理所有服务器`)
    expect(html).toContain(`#开源`)
    expect(html).toContain(`radial-gradient`)
    expect(html).toContain(`border:1px solid rgba(231,76,60,0.2)`)
  })

  it(`parses inline Markdown in BsCallout body with dark bold`, () => {
    const html = render(`<BsCallout badge="PERFORMANCE" title="性能" tags="#95 ms" body="**Motty** 支持 ==95 毫秒== 和 \`code\`。" />`)
    expect(html).not.toContain(`**Motty**`)
    expect(html).not.toContain(`==95 毫秒==`)
    expect(html).toContain(`<strong style="color:rgb(85,85,85);font-weight:700;">Motty</strong>`)
    expect(html).toContain(`<span class="markup-highlight">95 毫秒</span>`)
    expect(html).toContain(`<code`)
    expect(html).toContain(`border:1px solid #e74c3c33`)
  })

  it(`renders BsTags in light and dark variants`, () => {
    const light = render(`<BsTags tags="macOS, Windows, Linux" />`)
    expect(light).toContain(`background:#e74c3c18`)
    expect(light).toContain(`macOS`)
    const dark = render(`<BsTags tags="免费开源" variant="dark" />`)
    expect(dark).toContain(`background:#263238`)
    expect(dark).toContain(`免费开源`)
    const json = render(`<BsTags tags='["#95 ms 冷启动", "#35 MB 内存"]' />`)
    expect(json).toContain(`#95 ms 冷启动`)
    expect(json).toContain(`#35 MB 内存`)
  })

  it(`renders BsBanner, BsCompare and BsReactions`, () => {
    const banner = render(`<BsBanner text="关注公众号 BugShare" />`)
    expect(banner).toContain(`linear-gradient(135deg,#e74c3c,#c44133)`)
    expect(banner).toContain(`关注公众号 BugShare`)

    const compare = render(`<BsCompare before="以前要开多个软件" after="现在一个窗口" />`)
    expect(compare).toContain(`BEFORE`)
    expect(compare).toContain(`AFTER`)
    expect(compare).toContain(`以前要开多个软件`)
    expect(compare).toContain(`现在一个窗口`)

    const reactions = render(`<BsReactions />`)
    expect(reactions).toContain(`感谢你的阅读与支持`)
    expect(reactions).toContain(`点赞`)
    expect(reactions).toContain(`转发`)
    expect(reactions).toContain(`推荐`)
    expect(reactions).toContain(`<svg`)
    // Leaf sections must declare text-align:center explicitly, otherwise juice
    // inlines base.css's `section { text-align: left }` over their centering.
    const leafSections = (reactions.match(/<section style="[^"]*">/g) || [])
      .filter(s => s.includes(`font-size:`) || s.includes(`width:`))
    expect(leafSections.length).toBeGreaterThan(10)
    expect(leafSections.every(s => s.includes(`text-align:center`))).toBe(true)
  })

  it(`escapes user-provided attribute values`, () => {
    const html = render(`<BsBanner text="<script>alert(1)</script>" />`)
    expect(html).not.toContain(`<script>`)
    expect(sanitizeHtml(html)).not.toContain(`<script>`)
  })

  it(`survives sanitizeHtml and postProcessHtml without losing inline styles`, () => {
    const md = [
      `<BsHero category="开源推荐" title="Motty" />`,
      ``,
      `<BsChapter num="01" title="简介" en="INTRODUCTION" />`,
      ``,
      `正文内容，包含 **重点** 和 \`code\`。`,
      ``,
      `<BsReactions />`,
    ].join(`\n`)
    const html = postProcessHtml(render(md), { text: `body`, time: 0.5, words: 100, minutes: 1 }, initRenderer({}))
    expect(html).toContain(`class="container"`)
    expect(html).toContain(`border-radius:14px`)
    expect(html).toContain(`<svg`)
    expect(html).toContain(`<strong`)
  })

  it(`provides examples for all components`, () => {
    for (const def of BUILT_IN_COMPONENTS.filter(c => c.name.startsWith(`Bs`))) {
      expect(def.example).toBeTruthy()
      expect(def.example).toContain(`<${def.name}`)
    }
  })
})

describe(`bugShare theme CSS`, () => {
  it(`scopes the theme and resolves CSS variables`, () => {
    const css = [
      `section.container { color: #334155; }`,
      `p { font-size: var(--md-font-size); }`,
    ].join(`\n`)
    const scoped = wrapCSSWithScope(css, `#output`)
    expect(scoped).toContain(`#output p`)
    expect(scoped).toContain(`#output section.container`)
    expect(processCSS(`:root { --md-font-size: 16px; }\n${scoped}`)).toContain(`font-size: 16px`)
  })
})
