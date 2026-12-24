<BsHero category="效率工具" title="Winc：一款轻快好用的 Rust 代码编辑器" subtitle="打开几个 GB 的大文件也很流畅" minutes="4" words="1479" tags="#Winc, #Rust, #代码编辑器" />

<BsChapter num="01" title="简介" en="INTRODUCTION" />

<BsCallout badge="PERFORMANCE" title="官方性能数据（macOS）" desc="冷启动、内存占用与大文件打开表现" tags='["#95 ms 冷启动", "#35 MB 内存", "#154 ms 打开大文件"]' body="- **冷启动**：冷启动到显示首帧只需要 ==95 毫秒==；- **内存占用**：打开 100 MB 文件占用约 ==35 MB== 内存" />

平时写代码，编辑器用得最多。==VS Code== 功能丰富，但插件装多了容易变得臃肿。**Winc** 是一款使用 Rust 和自研界面库 CPUI 开发的桌面代码编辑器，主打轻量、快速。

<BsChapter num="02" title="安装" en="INSTALLATION" />

<BsTags tags="Windows, macOS, Linux" />

<BsFeature num="01" title="方式一：命令安装" />

使用 `winget` 或 `brew` 即可安装：

```bash
# Windows winget 或 Scoop
winget install DEEIX-AI.Winc
scoop bucket add extras; scoop install extras/winc

# macOS Homebrew
brew install --cask winc
```

<BsFeature num="02" title="方式二：安装包" />

<BsBanner text="关注公众号 BugShare，回复 Winc 获取对应系统的安装包" />

<BsChapter num="03" title="功能" en="FEATURES" />

<BsFeature num="01" title="代码编辑" />

支持多光标、查找替换、分屏编辑，常见语言语法高亮，打开 **GB 级别** 的大文件也能流畅滚动。

<BsFeature num="02" title="Git 与内置终端" />

内置 Git 差异对比、多仓库工作树和分屏终端，不用频繁切换软件。

<BsChapter num="04" title="最后" en="SUMMARY" />

<BsCompare before="编辑器启动慢，打开大文件容易卡顿，插件越装越臃肿" after="轻快流畅，代码编辑、Git、终端与远程开发一站式整合" />

<BsTags tags="macOS, Windows, Linux, 免费" variant="dark" />

如果你平时需要处理大文件，又不想使用占用较高的编辑器，不妨体验一下 **Winc**。

<MpProfile mpId="MzIzNzI3NjYyMA==" nickname="开元俱乐部" headimg="https://cdn.dog.alianga.com/2026/12/24/472a5354597d3262.png" signature="为求知打造更便捷的服务" serviceType="1" verifyStatus="1" />

<BsReactions />
