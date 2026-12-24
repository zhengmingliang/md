import type { CustomComponentDef } from '@md/shared/types'
import { Marked } from 'marked'
import { markedMarkup } from './markup'

/**
 * BugShare editorial card components. Emit inline-styled `<section>` markup so
 * the output survives DOMPurify and WeChat's paste-time CSS inlining (juice).
 * Color literals are fixed rather than var()-based because these components
 * also render in MCP / CLI / VS Code where CSS variables are not injected.
 */

// Inline Markdown parser for card body props (**bold**, `code`, ==highlight==, links).
// `marked.parseInline` runs the inline tokenizer chain, and the markup extension
// supplies the same highlight/underline tokens as the main renderer.
const inlineMarkdown = new Marked()
inlineMarkdown.use(markedMarkup())

function renderInlineMarkdown(text: string): string {
  return inlineMarkdown.parseInline(text) as string
}

/** Split a comma/、/space-separated tag string (or JSON array) into pill labels. */
function splitTags(tags: string): string[] {
  if (tags.trim().startsWith(`[`)) {
    try {
      const parsed = JSON.parse(tags)
      if (Array.isArray(parsed))
        return parsed.map(item => String(item))
    }
    catch {
      // fall through to delimiter splitting
    }
  }
  return tags
    .split(/[,，、\s]+/)
    .map(tag => tag.trim())
    .filter(Boolean)
}

function tagsHtml(tags: string, style: `light` | `dark` = `light`): string {
  const list = splitTags(tags)
  if (!list.length)
    return ``
  const pillStyle = style === `dark`
    ? `display:inline-flex;align-items:center;gap:4px;padding:4px 12px;border-radius:999px;font-size:13px;font-weight:600;background:#263238;color:#eceff1;border:1px solid #455a64;line-height:1.6;`
    : `display:inline-flex;align-items:center;gap:4px;padding:4px 12px;border-radius:999px;font-size:13px;font-weight:600;background:#e74c3c18;color:#e74c3c;border:1px solid #e74c3c50;line-height:1.6;`
  return `<section style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0;align-items:center;">${list
    .map(tag => `<span style="${pillStyle}">${escape(tag)}</span>`)
    .join(``)}</section>`
}

function escape(text: string): string {
  return text
    .replace(/&/g, `&amp;`)
    .replace(/</g, `&lt;`)
    .replace(/>/g, `&gt;`)
    .replace(/"/g, `&quot;`)
    .replace(/'/g, `&#39;`)
}

// Explicit fill on each path (not inherited from <svg>) survives WeChat's
// SVG sanitization, which rewrites inherited paints to currentColor.
const THUMB_SVG = `<svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="插图"><path fill="#e8636f" d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"></path></svg>`
const SHARE_SVG = `<svg viewBox="0 0 24 24" width="28" height="28" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="插图"><path fill="#5fa55a" d="M21 12l-7-7v4C7 10 4 15 3 20c2.5-3.5 6-5.1 11-5.1V19l7-7z"></path></svg>`
const HEART_SVG = `<svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="插图"><path fill="#f3c885" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>`

export const BUGSHARE_COMPONENTS: CustomComponentDef[] = [
  {
    id: `builtin-bs-hero`,
    name: `BsHero`,
    description: `BugShare 文章头部卡片：分类、阅读时长、标题、副标题与话题标签`,
    builtIn: true,
    props: [
      { name: `category`, description: `分类标签，如「效率工具」`, required: true },
      { name: `title`, description: `文章主标题`, required: true },
      { name: `subtitle`, description: `副标题` },
      { name: `minutes`, description: `预计阅读分钟数`, default: `4` },
      { name: `words`, description: `字数` },
      { name: `tags`, description: `话题标签，逗号或空格分隔` },
    ],
    template: `<section style="margin:0 0 30px;box-shadow:rgba(15,23,42,0.15) 0 0 10px;border-radius:14px;border:1px solid rgba(229,231,235,0.9);overflow:hidden;background:linear-gradient(135deg,rgb(248,250,252) 0%,rgb(238,244,251) 100%);"><section style="padding:20px;background:rgba(255,255,255,0.92);"><section style="margin:0 0 10px;white-space:nowrap;"><span style="margin:0;padding:0;font-size:10px;color:#e74c3c;letter-spacing:2.4px;text-transform:uppercase;font-weight:800;">{{category}}</span>{{#if words}}<span style="margin:0 0 0 12px;display:inline-block;font-size:10px;color:rgb(148,163,184);font-weight:700;letter-spacing:0.3px;line-height:1;">预计阅读&nbsp;<span style="font-size:12px;font-weight:900;color:#e74c3c;">{{minutes}}</span>&nbsp;分钟 · 共 {{words}} 字</span>{{/if}}</section><p style="margin:0;font-size:28px;font-weight:900;color:#111827;line-height:1.2;letter-spacing:-0.5px;word-break:break-all;">{{title}}</p>{{#if subtitle}}<p style="margin:0;padding:10px 0 0;font-size:14px;color:rgb(71,85,105);line-height:1.7;font-weight:400;">{{subtitle}}</p>{{/if}}{{#if tags}}<section style="margin:0;padding:10px 0 0;font-size:0;line-height:1.8;">{{#each tags}}<span style="display:inline-block;margin:0 8px 0 0;font-size:10px;color:rgb(87,107,149);font-weight:700;letter-spacing:0.02em;"><span leaf>{{item}}</span></span>{{/each}}</section>{{/if}}</section></section>`,
    example: `<BsHero category="效率工具" title="Winc：一款轻快好用的 Rust 代码编辑器" subtitle="打开几个 GB 的大文件也很流畅" minutes="4" words="1479" tags="#Winc, #Rust, #代码编辑器" />`,
  },
  {
    id: `builtin-bs-chapter`,
    name: `BsChapter`,
    description: `BugShare 章节分隔：CHAPTER 编号、大号水印数字、中英双标题`,
    builtIn: true,
    props: [
      { name: `num`, description: `章节编号，如 01`, required: true },
      { name: `title`, description: `章节中文标题`, required: true },
      { name: `en`, description: `章节英文副标题`, default: `INTRODUCTION` },
    ],
    template: `<section style="margin:36px 0 24px;clear:both;">
  <section style="display:flex;align-items:center;margin:0;padding-bottom:12px;">
    <span style="font-size:10px;font-weight:800;color:rgb(148,163,184);letter-spacing:2.6px;text-transform:uppercase;">CHAPTER {{num}}</span>
    <section style="flex:1;border-top:1px solid rgb(229,231,235);margin:0 0 0 12px;height:0;"><span leaf><br></span></section>
  </section>
  <section style="margin:0;">
    <strong style="display:block;font-size:60px;line-height:1;color:#e74c3c;letter-spacing:-3px;white-space:nowrap;opacity:0.25;">{{num}}</strong>
    <strong style="display:block;font-size:30px;font-weight:900;color:#111827;line-height:1.26;letter-spacing:-0.8px;margin-top:-60px;margin-left:50px;word-break:break-all;">{{title}}</strong>
    <span style="display:block;margin-left:50px;font-size:11px;color:#e74c3c;font-weight:700;text-transform:uppercase;letter-spacing:1.6px;">{{en}}</span>
  </section>
</section>`,
    example: `<BsChapter num="01" title="简介" en="INTRODUCTION" />`,
  },
  {
    id: `builtin-bs-feature`,
    name: `BsFeature`,
    description: `BugShare 编号小标题：红色圆角数字方块 + 24px 粗标题`,
    builtIn: true,
    props: [
      { name: `num`, description: `序号，如 01`, required: true },
      { name: `title`, description: `功能标题`, required: true },
    ],
    template: `<section style="margin:32px 0 20px;display:flex;align-items:center;gap:8px;">
  <section style="flex-shrink:0;display:flex;align-items:center;">
    <section style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:5px;background:#e74c3c;">
      <span style="font-size:14px;font-weight:900;color:#fff;line-height:1;">{{num}}</span>
    </section>
  </section>
  <section style="font-size:24px;font-weight:800;color:#111827;line-height:1.4;letter-spacing:-0.3px;word-break:break-all;">{{title}}</section>
</section>`,
    example: `<BsFeature num="01" title="代码编辑" />`,
  },
  {
    id: `builtin-bs-callout`,
    name: `BsCallout`,
    description: `BugShare 渐变高亮卡片：TL;DR / PERFORMANCE 等带徽章的重点摘要`,
    builtIn: true,
    props: [
      { name: `badge`, description: `左上角徽章文字，如 TL;DR`, default: `TL;DR` },
      { name: `title`, description: `卡片主标题`, required: true },
      { name: `desc`, description: `卡片说明文字` },
      { name: `tags`, description: `底部标签，逗号或空格分隔` },
      { name: `body`, description: `卡片正文，可写 Markdown 或 HTML` },
    ],
    template: `<section style="margin:24px 0;padding:28px 24px;background:radial-gradient(60px at 92% 30px,rgba(231,76,60,0.15) 96%,transparent 100%),linear-gradient(135deg,rgba(231,76,60,0.15),rgba(255,255,255,0.8));border:1px solid rgba(231,76,60,0.2);border-radius:16px;"><span style="display:inline-block;padding:4px 12px;background:#e74c3c;color:#fff;border-radius:6px;font-size:11px;font-weight:700;letter-spacing:1px;margin-bottom:12px;">{{badge}}</span><p style="margin:0 0 8px;font-size:22px;font-weight:800;color:#1a1a1a;line-height:1.4;">{{title}}</p>{{#if desc}}<p style="margin:0 0 12px;font-size:14px;color:#666;">{{desc}}</p>{{/if}}{{#if tags}}<section style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">{{#each tags}}<span style="display:inline-block;padding:3px 10px;border-radius:12px;font-size:11px;font-weight:600;background:rgba(255,255,255,0.8);color:#e74c3c;border:1px solid #e74c3c33;">{{item}}</span>{{/each}}</section>{{/if}}{{#if body}}<section style="font-size:14px;color:rgb(85,85,85);line-height:1.8;margin-top:8px;">{{body}}</section>{{/if}}</section>`,
    example: `<BsCallout badge="TL;DR" title="一个窗口管理所有服务器" desc="终端、文件传输、远程桌面与 AI 助手全部整合" tags="#开源, #免费, #跨平台" />`,
  },
  {
    id: `builtin-bs-banner`,
    name: `BsBanner`,
    description: `BugShare 红色渐变横幅：用于获取安装包、公众号提示等强调信息`,
    builtIn: true,
    props: [
      { name: `text`, description: `横幅文字`, required: true },
    ],
    template: `<section style="margin:24px 0;padding:32px 24px;background:linear-gradient(135deg,#e74c3c,#c44133);border-radius:16px;text-align:center;color:#fff;">
  <span style="display:inline-block;padding:12px 32px;background:rgba(255,255,255,0.2);border-radius:8px;font-weight:700;letter-spacing:1px;">{{text}}</span>
</section>`,
    example: `<BsBanner text="关注公众号 BugShare，回复 Winc 获取对应系统的安装包" />`,
  },
  {
    id: `builtin-bs-compare`,
    name: `BsCompare`,
    description: `BugShare BEFORE / AFTER 对比卡片`,
    builtIn: true,
    props: [
      { name: `beforeTitle`, description: `之前的小标题`, default: `以前` },
      { name: `before`, description: `之前的内容`, required: true },
      { name: `afterTitle`, description: `之后的小标题`, default: `现在` },
      { name: `after`, description: `之后的内容`, required: true },
    ],
    template: `<section style="display:flex;flex-direction:column;gap:12px;margin:24px 0;">
  <section style="padding:16px;background:rgb(250,251,254);border-radius:12px;">
    <p style="margin:0 0 4px;font-size:10px;font-weight:700;color:rgb(153,153,153);letter-spacing:2px;">BEFORE</p>
    <p style="margin:0 0 8px;font-size:14px;font-weight:700;color:rgb(51,65,85);">{{beforeTitle}}</p>
    <p style="margin:4px 0;font-size:14px;color:rgb(100,116,139);line-height:1.6;">{{before}}</p>
  </section>
  <section style="padding:16px;background:rgb(250,251,254);border-radius:12px;">
    <p style="margin:0 0 4px;font-size:10px;font-weight:700;color:#e74c3c;letter-spacing:2px;">AFTER</p>
    <p style="margin:0 0 8px;font-size:14px;font-weight:700;color:rgb(51,65,85);">{{afterTitle}}</p>
    <p style="margin:4px 0;font-size:14px;color:rgb(100,116,139);line-height:1.6;">{{after}}</p>
  </section>
</section>`,
    example: `<BsCompare before="SSH、SFTP、端口转发和远程桌面需要使用不同软件" after="全部整合到一个窗口中，减少工具切换" />`,
  },
  {
    id: `builtin-bs-tags`,
    name: `BsTags`,
    description: `BugShare 圆角胶囊标签组`,
    builtIn: true,
    props: [
      { name: `tags`, description: `标签列表，逗号或空格分隔`, required: true },
      { name: `variant`, description: `样式：light（红底浅色）或 dark（深色底）`, default: `light` },
    ],
    template: `<section style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0;align-items:center;"><span style="display:inline-flex;align-items:center;gap:4px;padding:4px 12px;border-radius:999px;font-size:13px;font-weight:600;background:#e74c3c18;color:#e74c3c;border:1px solid #e74c3c50;line-height:1.6;">{{tags}}</span></section>`,
    example: `<BsTags tags="macOS, Windows, Linux, 免费开源" />`,
  },
  {
    id: `builtin-bs-reactions`,
    name: `BsReactions`,
    description: `BugShare 文末点赞 / 转发 / 推荐三栏互动卡片`,
    builtIn: true,
    props: [
      { name: `title`, description: `结语标题`, default: `感谢你的阅读与支持！` },
      { name: `subtitle`, description: `结语副标题`, default: `喜欢就互动一下吧～ ♥️` },
      { name: `like`, description: `点赞提示`, default: `喜欢就点个赞吧` },
      { name: `share`, description: `转发提示`, default: `分享给更多朋友` },
      { name: `recommend`, description: `推荐提示`, default: `推荐给身边的人` },
    ],
    template: `<section style="margin:24px 0;padding:0;">
  <section style="background:linear-gradient(135deg,rgba(232,99,111,0.05) 0%,rgba(95,165,90,0.05) 50%,rgba(243,200,133,0.05) 100%);border-radius:16px;padding:24px 16px 20px;overflow:hidden;border:1px dashed rgba(229,231,235,0.9);">
    <section style="text-align:center;margin-bottom:20px;">
      <section style="text-align:center;font-size:18px;font-weight:700;color:#333;letter-spacing:1px;line-height:1.5;">{{title}}</section>
      <section style="text-align:center;font-size:13px;color:#888;margin-top:4px;">{{subtitle}}</section>
    </section>
    <section style="display:flex;justify-content:center;align-items:flex-start;gap:0;">
      <section style="flex:1;text-align:center;padding:0 6px;">
        <section style="text-align:center;width:48px;height:48px;border-radius:50%;background:#fff;margin:0 auto 10px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(232,99,111,0.15);">${THUMB_SVG}</section>
        <section style="text-align:center;font-size:15px;font-weight:700;color:#e8636f;margin-bottom:3px;letter-spacing:2px;">·&nbsp;点赞&nbsp;·</section>
        <section style="text-align:center;font-size:11px;color:#999;margin-bottom:6px;">{{like}}</section>
        <section style="text-align:center;width:24px;height:2px;border-radius:2px;background:#e8636f;margin:0 auto;opacity:0.5;"><span leaf><br></span></section>
      </section>
      <section style="flex:1;text-align:center;padding:0 6px;border-left:1px dashed #e0e0e0;border-right:1px dashed #e0e0e0;">
        <section style="text-align:center;width:48px;height:48px;border-radius:50%;background:#fff;margin:0 auto 10px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(95,165,90,0.15);">${SHARE_SVG}</section>
        <section style="text-align:center;font-size:15px;font-weight:700;color:#5fa55a;margin-bottom:3px;letter-spacing:2px;">·&nbsp;转发&nbsp;·</section>
        <section style="text-align:center;font-size:11px;color:#999;margin-bottom:6px;">{{share}}</section>
        <section style="text-align:center;width:24px;height:2px;border-radius:2px;background:#5fa55a;margin:0 auto;opacity:0.5;"><span leaf><br></span></section>
      </section>
      <section style="flex:1;text-align:center;padding:0 6px;">
        <section style="text-align:center;width:48px;height:48px;border-radius:50%;background:#fff;margin:0 auto 10px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(243,200,133,0.15);">${HEART_SVG}</section>
        <section style="text-align:center;font-size:15px;font-weight:700;color:#f3c885;margin-bottom:3px;letter-spacing:2px;">·&nbsp;推荐&nbsp;·</section>
        <section style="text-align:center;font-size:11px;color:#999;margin-bottom:6px;">{{recommend}}</section>
        <section style="text-align:center;width:24px;height:2px;border-radius:2px;background:#f3c885;margin:0 auto;opacity:0.5;"><span leaf><br></span></section>
      </section>
    </section>
  </section>
</section>`,
    example: `<BsReactions />`,
  },
]

export const BUGSHARE_COMPONENT_RENDERERS: Record<string, (props: Record<string, string>) => string> = {
  BsTags: props => tagsHtml(props.tags || ``, props.variant === `dark` ? `dark` : `light`),
  BsHero: (props) => {
    const tags = splitTags(props.tags || ``)
    const tagsHtmlStr = tags.length
      ? `<section style="margin:0;padding:10px 0 0;font-size:0;line-height:1.8;">${tags
        .map(tag => `<span style="display:inline-block;margin:0 8px 0 0;font-size:10px;color:rgb(87,107,149);font-weight:700;letter-spacing:0.02em;"><span leaf>${escape(tag)}</span></span>`)
        .join(``)}</section>`
      : ``
    const reading = props.words
      ? `<span style="margin:0 0 0 12px;display:inline-block;font-size:10px;color:rgb(148,163,184);font-weight:700;letter-spacing:0.3px;line-height:1;">预计阅读&nbsp;<span style="font-size:12px;font-weight:900;color:#e74c3c;">${escape(props.minutes || `4`)}</span>&nbsp;分钟 · 共 ${escape(props.words)} 字</span>`
      : ``
    const subtitle = props.subtitle
      ? `<p style="margin:0;padding:10px 0 0;font-size:14px;color:rgb(71,85,105);line-height:1.7;font-weight:400;">${escape(props.subtitle)}</p>`
      : ``
    return `<section style="margin:0 0 30px;box-shadow:rgba(15,23,42,0.15) 0 0 10px;border-radius:14px;border:1px solid rgba(229,231,235,0.9);overflow:hidden;background:linear-gradient(135deg,rgb(248,250,252) 0%,rgb(238,244,251) 100%);"><section style="padding:20px;background:rgba(255,255,255,0.92);"><section style="margin:0 0 10px;white-space:nowrap;"><span style="margin:0;padding:0;font-size:10px;color:#e74c3c;letter-spacing:2.4px;text-transform:uppercase;font-weight:800;">${escape(props.category || ``)}</span>${reading}</section><p style="margin:0;font-size:28px;font-weight:900;color:#111827;line-height:1.2;letter-spacing:-0.5px;word-break:break-all;">${escape(props.title || ``)}</p>${subtitle}${tagsHtmlStr}</section></section>`
  },
  BsCallout: (props) => {
    const tags = splitTags(props.tags || ``)
    // Original articles use a softer border for TL;DR tags and a slightly
    // stronger one for PERFORMANCE stat pills.
    const tagBorder = props.badge === `TL;DR` ? `rgba(231,76,60,0.2)` : `#e74c3c33`
    const tagsHtmlStr = tags.length
      ? `<section style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">${tags
        .map(tag => `<span style="display:inline-block;padding:3px 10px;border-radius:12px;font-size:11px;font-weight:600;background:rgba(255,255,255,0.8);color:#e74c3c;border:1px solid ${tagBorder};">${escape(tag)}</span>`)
        .join(``)}</section>`
      : ``
    const desc = props.desc
      ? `<p style="margin:0 0 12px;font-size:14px;color:#666;">${escape(props.desc)}</p>`
      : ``
    // Original callout body uses dark bold (`<strong>` inherits body ink),
    // not the theme's primary-color bold used in article prose.
    const body = props.body
      ? `<section style="font-size:14px;color:rgb(85,85,85);line-height:1.8;margin-top:8px;">${renderInlineMarkdown(props.body).replace(/<strong>/g, `<strong style="color:rgb(85,85,85);font-weight:700;">`)}</section>`
      : ``
    return `<section style="margin:24px 0;padding:28px 24px;background:radial-gradient(60px at 92% 30px,rgba(231,76,60,0.15) 96%,transparent 100%),linear-gradient(135deg,rgba(231,76,60,0.15),rgba(255,255,255,0.8));border:1px solid rgba(231,76,60,0.2);border-radius:16px;"><span style="display:inline-block;padding:4px 12px;background:#e74c3c;color:#fff;border-radius:6px;font-size:11px;font-weight:700;letter-spacing:1px;margin-bottom:12px;">${escape(props.badge || `TL;DR`)}</span><p style="margin:0 0 8px;font-size:22px;font-weight:800;color:#1a1a1a;line-height:1.4;">${escape(props.title || ``)}</p>${desc}${tagsHtmlStr}${body}</section>`
  },
}
