---
title: XCA 计算机学社社团大会兼 Agentic AI 时代技术分享活动
description: 认识 XCA 计算机学社，走进我们的开源项目、学社门户和在线评测。再从社团巡礼周的一份作品目录出发，看 Agent 怎样工作、我们怎样验收。
date: '2026-12-13'
updated: '2026-12-15'
category: Talk
tags: [Agentic AI, Agent, 软件工程, XCA]
status: published
cover: cover.webp
theme: neoverse
author: Shenshijun
lang: zh-CN
layout: field
plate: meeting
scene: assembly
footer: false
transition: { name: field-morph, css: false }
aspectRatio: 16/10
canvasWidth: 992
colorSchema: dark
selectable: true
defaults:
  layout: field
fonts:
  provider: none
comark: true
twoslash: false
slidevCheck:
  # 脚注 12px 中的上标按 0.68em 渲染为约 8.2px，是版面设计的一部分。
  min-font-size: [warn, { min: 8 }]
  # 时间线一页承载 7 组模型与 Agent 对照，正文长度按 550 字控制。
  max-body-characters: [warn, { max: 550 }]
---

# <span>XCA 计算机学社</span>社团大会<small>兼 <em>Agentic AI</em> 时代技术分享会</small>

<time datetime="2026-12-16T19:00:00+08:00">2026.12.16　19:00–21:00</time>　三教五楼 520

---
title: 本次参会人员构成
plate: meeting
scene: members
footer: false
---

# **16** 名正式成员

0 人旁听

---
plate: meeting
scene: agenda
footnote: '各部分时间可能会随分享进度动态调整，具体请以实际安排为准.'
agenda:
  - [关于学社与未来目标, 30]
  - [休息, 5]
  - [Agentic AI 技术分享, 75]
  - [机动时间, 10]
---

# 会议流程

<MeetingAgenda start="19:00" :items="$frontmatter.agenda" />

---
part: 1
plate: chapter
footer: false
---

# 关于学社与未来目标

XCA · Collinor

---
plate: meeting
scene: society
footer: false
---

# XCA 计算机学社

- 真诚
- 包容
- 和谐
- 热爱

重视平等交流、相互尊重与知识共享，<br>欢迎不同学习阶段、技术方向的同学参与。

---
plate: meeting
scene: github
---

# GitHub 组织

- **找项目** 从[公开仓库](https://github.com/orgs/XAUFE-CA/repositories)里找到 XCA-Portal。
- **提问题** 在对应仓库开 Issue，写清复现步骤。
- **交改动** 发 Pull Request，说明改了什么、怎么验证。

[![GitHub 组织二维码](/media/assembly-github-qr.png) 打开组织主页](https://github.com/XAUFE-CA)

---
scene: movie
footer: false
title: XCA Portal 与 XCA OJ
---

<SlidevVideo
  aria-label="XCA Portal 与 XCA OJ 产品短片"
  autoplay
  controls
  playsinline
  preload="metadata"
  print-timestamp="4.2"
  @ended="$nav.currentSlideNo === $page && $nav.go($page + 1)"
>
  <source src="./media/xca-portal-oj.mp4" type="video/mp4" />
</SlidevVideo>

---
plate: meeting
scene: portal
---

# XCA Portal <small>学社门户</small>

### [活动中心](https://portal.xcac.net/activities)

查看近期的技术分享、工作坊和学社会议。

### [关于学社](https://portal.xcac.net/about)

了解学社理念，看看怎样参与。

[![学社门户二维码](/media/assembly-portal-qr.png) portal.xcac.net](https://portal.xcac.net/)

---
plate: meeting
scene: oj-home
footnote: '页面截图为早期预览版本，正式发布后可能会有所变动，请以实际体验为准.'
---

::title::

# XCA OJ <small>在线评测系统预览</small>

第一次来，可以从「整数运算入门」开始。

::default::

![XCA OJ 首页，训练「整数运算入门」共 4 道题，已完成 75%](/media/oj-home.webp)

---
plate: meeting
scene: oj-library
footnote: '页面截图为早期预览版本，正式发布后可能会有所变动，请以实际体验为准.'
---

::title::

# 题库

按题名搜索，试试「闰年判断」。

::default::

![题库的搜索栏和题卡，卡片上显示得分、通过率和题目标签](/media/oj-library.webp)

---
plate: meeting
scene: oj-leap
title: J0029 · 闰年判断
footnote: '页面截图为早期预览版本，正式发布后可能会有所变动，请以实际体验为准.'
---

::default::

![J0029 闰年判断，时间限制 1000 ms，内存限制 256 MiB](/media/oj-leap.webp)

::aside::

# 1900 年和 2000 年，<br>哪个是闰年？

---
plate: meeting
scene: oj-activity
footnote: '页面截图为早期预览版本，正式发布后可能会有所变动，请以实际体验为准.'
---

::title::

# 个人主页

提交了 68 次，通过了 7 道题。

::default::

![左栏展示个人资料、社区统计和题目标签，右侧展示通过题数和提交热力图，共 10 个活跃日，最长连续 4 天](/media/oj-activity.webp)

---
plate: meeting
scene: judge
---

::title::

# 评测结果

读题和样例　→　提交程序　→　查看评测结果

<p v-click class="judge-prompt">样例都过了，为什么还是 WA？试着找一个能让程序出错的最小输入。</p>

::default::

### Accepted

通过了全部评测用例。

::aside::

### Wrong Answer

至少有一个用例的输出与预期不符。

---
plate: meeting
scene: question
footnote: '参考 Eric S. Raymond、Rick Moen · [《提问的智慧》中文译本](https://github.com/ryanhanwu/How-To-Ask-Questions-The-Smart-Way/blob/master/README-zh_CN.md)'
---

<div v-click.hide="2" class="question-example">

# 提问的智慧

先查已有资料与文档，再给出能让人复现的案例。

<p class="vague-question">“为什么会抽搐？”</p>

<div v-click="1" class="question-case">

固定摄像机后，角色还抽搐吗？

角色坐标与平台之间有什么关系？

固定屏幕刷新率，现象是否有缓解？

</div>
</div>

<p v-click="2" class="question-outro">又或者是一些<strong>学术问题……</strong></p>

---
part: 2
plate: chapter
footer: false
---

# 技术分享

XCA · Shenshijun

---
scene: movie
footer: false
title: LGTM (Looks Good to Me) · Claude Opus 5.5
---

<LocalFilm
  file="lgtm.mp4"
  credit="Claude Opus 5.5 · Music Video"
  title="LGTM (Looks Good to Me)"
  @ended="$nav.currentSlideNo === $page && $nav.go($page + 1)"
/>

---
plate: opening
footer: false
---

# <span>欢迎来到</span> *Agentic AI* <span>时代</span>

---
plate: cover
scene: score
footnote: '改编自 [蒋炎岩 · 《生成式软件工程》](https://jyywiki.cn/GSE/2026/lect1.md)'
---

# 这份满分作业，*证明了谁的什么能力？&#8288;<sup class="field-note-ref">&#42;</sup>*

AI 读题、写代码、运行测试，交出了一份满分作业。

### 那些所谓的“比赛”呢？“建模大赛”呢？……

一份漂亮的报告，又能说明什么？……（不言而喻）

---
chapter: 1
plate: chapter
---

# 我们正在经历*怎样的变化？*

当 AI 已经能做规划、编代码、写测试、跑 CI/CD ，我们还能做什么？  
AI 给出的结果，我们如何进行判断？

---
chapter: 1
eyebrow: 'AI 的发展历程 · 智能体早于 ChatGPT'
plate: timeline
clicks: 4
milestones:
  - year: 2017
    model: [Transformer, 用自注意力关联远处的词，训练时并行处理整段文本。]
    agent: [AlphaZero, "只给棋规，让它自己对弈\n根据输赢改进落子的策略"]
  - year: 2020
    model: [GPT-3, "看几组例句和译文，\n不调参数也能翻译新句子。"]
    agent: [BUTLER, "先在文字环境里练习家务\n去虚拟厨房洗苹果再冷藏"]
  - year: 2022
    model: [ChatGPT, 沿用对话上文，可以追问、补充条件、修改答案。]
    agent: [ReAct, "检索资料，看证据够不够\n再决定继续检索还是作答"]
  - year: 2023
    model: [LLaVA, 看图回答问题，还能追问。训练数据和模型权重公开。]
    agent: [Voyager, "在《Minecraft》中学做工具\n把成功的代码存进技能库"]
  - year: 2024
    model: [GPT-4o, "读文字、看图、听声音，\n能听出语气，直接开口作答。"]
    agent: [SWE-agent, "读问题、查仓库、改代码\n再跑项目测试来验证改动"]
  - year: 2025
    model: [DeepSeek-R1 → GPT-5, "从推理模型到带搜索的回答，\n有了来源，仍要核对原文。"]
    agent: [Codex, "在独立环境中并行写代码\n再将改动交给开发者审查"]
  - year: 2026
    model: [GPT-6.3 Astra, "Claude Opus / Sonnet 4.6\nGPT-6 Astra → Claude Opus 5.5"]
    agent: [Claude Code, "多个智能体分工写编译器\n用它编译内核，检验结果"]
---

# 从 ReAct 到 Agent 大爆发，*SE 开始颤抖*

<EraTimeline :items="$frontmatter.milestones" :step="$clicks" />

---
chapter: 1
eyebrow: '国产 Agent · 社团巡礼周'
footnote: '截至 12 月 15 日，DeepSeek Harness 最新版本为开发者预览版 · [v0.3.0-rc.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2)'
---

# 做一份能搜索的作品目录，模型还缺什么？

<v-clicks at="+0">

| 产品或框架 | 接入什么 | 用在作品目录上 |
| --- | --- | --- |
| [腾讯 WorkBuddy](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Knowledge-Base/Tencent-Doc) | 腾讯文档 | 从已授权的报名表中，只提取作品名和展位号。 |
| [Qoder](https://docs.qoder.com/zh/qoder/quickstart) | 代码仓库、终端 | 给目录加上按作品名搜索的功能，运行测试。 |
| [TRAE](https://docs.trae.ai/ide/browser-use?_lang=zh) | 浏览器 | 搜「失物招领地图」，核对展位是不是 A-17。 |
| [DeepSeek Harness](https://www.deepseek.com/harness/zh/)<sup class="field-note-ref">*</sup> | 模型、工具、沙箱插件 | 自己搭一个 Agent，在沙箱里跑目录测试。 |

</v-clicks>

<v-click at="3">

> 如果模型只能发消息，谁来点「搜索」，再把结果告诉它？

</v-click>

---
chapter: 1
eyebrow: '人扮演终端'
plate: film
photos:
  - ["GPT改bug图1.jpg","模型要求列目录，人返回文件列表"]
  - ["GPT改bug图2.jpg","对话记录 · 2"]
  - ["GPT改bug图3.jpg","对话记录 · 3"]
  - ["GPT改bug图4.jpg","对话记录 · 4"]
  - ["GPT改bug图5.jpg","对话记录 · 5"]
  - ["GPT改bug图6.jpg","对话记录 · 6"]
  - ["GPT改bug图7.jpg","对话记录 · 7"]
  - ["GPT改bug对话1.png","当时的反应（一）"]
  - ["GPT改bug对话2.png","当时的反应（二）"]
---

::title::

# 2022 年（四年前），谁在执行这条命令？

::default::

那时候 GPT 会修一个 Bug，就够让人震惊瘫坐了。

模型发出 `ls`，我们扮演 Linux 终端，把目录列表打回聊天框。

<v-click>

**命令是模型写的，观察结果是人提供的。**

</v-click>

::aside::

<PhotoPlate :photos="$frontmatter.photos" film />

---
chapter: 1
eyebrow: '一份真实的案例'
plate: spread
---

# 这份目录，能发到活动群了吗？

**社团巡礼周 · 作品展演**

逛展的同学要能搜作品、复制展位。参展人的姓名和手机号只给组织者用。

我们让工具把联系方式涂黑了。

::aside::

<ComponentSpecimen document />

---
chapter: 1
eyebrow: '一条需求 · 两道落差'
plate: track
---

# 从「想要什么」到「做出了什么」

<v-clicks at="+0">

1. **Intent · 意图** 能搜到作品和展位，又不公开联系人。
2. **Specification · 规格** 只写「涂黑」，漏掉了文件里不能有联系信息。
3. **Implementation · 实现** 在明文上画黑框，文字依然能复制。

</v-clicks>

<v-click>

> 如果规格说明中已写明「公开文件不得写入联系信息」，再画黑框就是实现错误。

</v-click>

<v-click>

### Intent - Spec - Impl 之间始终存在的 Gap（差距） {.text-center}

</v-click>

---
chapter: 1
eyebrow: '作品目录 · 文字提取'
plate: spread
---

# 复制出来的文字，差在哪里？

**PDF A**　黑框下面还有 `litia` 和 `16767676767`。

**PDF B**　能找到「失物招领地图」和 `A-17`，没有提取到姓名和手机号。

::aside::

<ComponentSpecimen public-copy />

---
chapter: 1
eyebrow: '从模型到工具'
plate: focus
scene: agent-equation
---

# Agent = *Model* + Harness

**Model** 分析信息，做出判断。

**Harness** 管理上下文、工具和权限，把真实结果反馈给模型。

<v-click>

> 模型可以提出「读这个文件」。真正打开文件的是获准执行的程序。
>
> Agent 是最终呈现给我们的产品：是我们直接交互的对象。

</v-click>

---
chapter: 1
eyebrow: '模型评测 · 榜单快照'
footnote: '[Artificial Analysis](https://artificialanalysis.ai/leaderboards/models) Intelligence Index v5.0.2.'
photos:
  - ["AA榜单.png","Artificial Analysis · Intelligence Index v5.0.2"]
---

# 至少在当下，“没有什么能够阻挡 Scaling law 了”

<PhotoPlate :photos="$frontmatter.photos" class="tall-photo-plate" noted />

---
chapter: 1
eyebrow: '开发工具 · 另一头已经到哪了？'
plate: spread
photos:
  - ["我没claude聪明.jpg","我没 Claude 聪明"]
---

::title::

# 我们还停留在哪里？*——或许还是 Dev-C++？*

::default::

连最最基础的 **LSP 和代码补全** 都没用上。

而另一头，代码已经能交给 Agent 写了，测试也能让它跑。

<v-click>

如果在几个月前，我们可能还会说，我们存在的价值是进行「规划、设计」……

**但如今连这两件事，AI 多半时候也比我们做得更好。**

</v-click>

::aside::

<PhotoPlate :photos="$frontmatter.photos" />

---
chapter: 1
eyebrow: '人的选择'
footnote: '仅为概念示意，不代表实测数据.'
---

# 当 Agent 也能做设计，我们还负责什么？

<HumanResponsibility />

---
chapter: 1
eyebrow: '项目样本 · Neoverse-UI'
plate: spread
---

# 预览和 PDF 要同步切换

用 `UiButton` 切到 **B · 公开版**，  
右侧最后一行只剩展位号 `A-17`。

如果「打开 PDF」仍指向 A，  
群里的人照样能复制出姓名和手机号。

::aside::

<ComponentSpecimen compare />

---
chapter: 1
eyebrow: '从 GPT-6.3 Astra 展望 2027'
plate: spread
photos:
  - ["SEer未来.webp","关于软件工程未来的讨论"]
---

# 「许愿式编程」会走多远？

**Everyone can build anything** 的时代已经到来。

实现门槛降低了，我们可以挑一个过去不敢做的想法，先试着做出 MVP。

GPT-6.3 Astra 发布了，大大加强了三维空间推理、3D 建模与前端审美等能力。我们可以持续震惊瘫坐了。

[Case 1](https://shuto-edenfall.tokengremlin.chatgpt.site/)，[Case 2](https://norio.github.io/tokyo-platform/) {.text-center}

::aside::

<PhotoPlate :photos="$frontmatter.photos" />

---
chapter: 1
eyebrow: '学习现场'
plate: spread
photos:
  - ["流派.jpg","Vibe Coding 时代的程序员流派"]
---

::title::

# 我们每天在做什么呢？

::default::

### 作业交了，思考真的发生了嘛？

> 复制 Word 题目 → 交给 AI → 复制答案 → 提交

<v-click>

<div class="homework-outcomes">

**幸运的是**  
在如今的 Agentic AI 时代，我们接触到的大多数 CS 作业，已经失去了意义。

**不幸的是**  
我们已然逐渐失去了思考问题，从零实践，查找错误（find bugs），不断调试（debug）与修复它们（fix bugs）的能力。

</div>

</v-click>

::aside::

<PhotoPlate :photos="$frontmatter.photos" />

---
chapter: 1
eyebrow: '我们的大学课堂'
plate: track
clicks: 3
footnote: '引自 [蒋炎岩 · 《生成式软件工程》](https://jyywiki.cn/GSE/2026/lect1.md)'
---

# 大学课堂还能给我们什么？

<div class="classroom-answers" :data-struck="$clicks >= $frontmatter.clicks">

<v-clicks at="+0">

1. ~~**信息差** 知道哪里有工具，哪里能找到证据。~~
2. <strong class="classroom-focus">「能坐牢」</strong> 一句黑色幽默：有人得为决定承担后果。☺️
3. ~~**能驾驭** 组织人、工具和反馈，把事情做成。~~

</v-clicks>

</div>

---
chapter: 1
eyebrow: 'AI Slop'
plate: spread
photos:
  - ["gpt-tease.webp","GPT - Tease"]
---

# 生成越来越快，*AI Slop 也堆得越来越多*

同一条规则写了好几遍，失败没有测试，需求一改就得重来。

> 我们还能做什么呢？——或许（在这几个月）还可以先让自己的项目别失控（能驾驭）。

> 每一行代码都 review 已经变得越来越不现实。

::aside::

<PhotoPlate :photos="$frontmatter.photos" />

---
chapter: 2
plate: chapter
---

# AI 究竟是*如何工作的？*

只请模型写目录里的一行，  
它拿到了什么？

---
chapter: 2
eyebrow: '一行目录 · 三个概念'
plate: route
---

# 模型能用到哪些信息？

> `title`　失物招领地图　　　 `booth`　A-17

<v-clicks at="+0">

1. **Token · 处理单位** 分词器把文本切成片段，每一块都有一个 Token ID。
2. **Context · 上下文** 指令、问题、选入的历史，以及已经生成的内容。
3. **模型参数** 决定模型怎样利用这些信息，预测下一个 Token。

</v-clicks>

---
chapter: 2
eyebrow: '分词 · Token'
---

# 一个 Token *不一定是一个字符*

分词器把文本切成片段，每个片段对应一个编号（Token ID）。

<TokenSplit />

<v-click at="2">

词的一部分、空格也可能单独成块。**具体怎么切，取决于分词器。**

</v-click>

---
chapter: 2
eyebrow: '训练与推理'
plate: pair
---

::title::

# 改一句指令，模型就重新学了一遍吗？

::default::

### Training · 训练

给出前文，预测下一个 Token。

<v-click at="1">

按预测误差**调整参数**，在大量数据上反复练习。

</v-click>

::aside::

### Inference · 推理

用已有参数和当前上下文做预测。

<v-click at="1">

把选出的 Token **接到末尾**，再预测下一枚。

</v-click>

---
chapter: 2
eyebrow: '语言风格'
footnote: '仅为语言风格趣味示例.'
photos:
  - ["像Deepseek一样说话.webp","DeepSeek"]
  - ["如何像豆包一样说话.webp","豆包"]
  - ["如何像GPT一样说话.webp","GPT"]
---

# 不同模型，不同语言风格

<PhotoPlate :photos="$frontmatter.photos" noted />

---
chapter: 2
eyebrow: '模型风格 · 社区梗图'
footnote: '图片仅供娱乐，仅为趣味示例.'
photos:
  - ["Gemini梗图-抠图.webp","Gemini","Gemini梗图.jpg"]
  - ["claude梗图-抠图.webp","Claude","claude梗图.jpg"]
  - ["Deepseek梗图-抠图.webp","DeepSeek","Deepseek梗图.png"]
---

# 不同风格，不同“行为”

<PhotoPlate :photos="$frontmatter.photos" overview="模型梗图组.png" noted />

---
chapter: 2
eyebrow: '模型风格 · 社区梗图'
footnote: '图片仅供娱乐，仅为趣味示例；Gemini 优惠截止日期为 11 月 31 日.'
photos:
  - ["GPT语.webp","GPT 的防御式编程"]
  - ["claude是一个好模型-抠图.webp","Claude ·「我是一个好模型吗？」","claude是一个好模型.jpg"]
  - ["Gemini王朝.png","Gemini 王朝 · Claude、Codex 与 Gemini"]
---

# 不同行为，不同“结果”

<PhotoPlate :photos="$frontmatter.photos" noted />

---
chapter: 2
eyebrow: '请求剖面 · 应用 → 模型服务'
plate: track
---

# 点下发送，应用交出了什么？

> 这份作品目录要公开发布。请把作品名「失物招领地图」和展位号 A-17 写在同一行。

<v-clicks>

1. **应用指令** 只输出目录内容，不要额外解释。
2. **历史消息** 上一轮用户说：「把展位号放在作品名前面。」
3. **本次输入** 把作品名和展位号写在同一行。

</v-clicks>

<v-click>

### <AiReply>示例输出：A-17｜失物招领地图 <br>「公开」没有说清楚交付的 PDF 还要能搜索文字</AiReply>

</v-click>

---
chapter: 2
eyebrow: '请求剖面 · 模型服务内部'
footnote: '只画出输入的一小段；切分、向量与缓存均为示意.'
---

# 从输入文本到下一枚 Token<sup class="field-note-ref">*</sup>

<TokenPipeline />

<v-click at="3">

遇到结束标记，或达到生成上限，就停下来。

</v-click>

---
chapter: 2
eyebrow: '请求剖面 · 模型服务 → 屏幕'
clicks: 8
footnote: '概率仅供演示，并非模型实测；实际 Token 切分取决于 tokenizer.'
---

# 换个上下文，下一枚 Token 怎么选？<sup class="field-note-ref">*</sup>

<TokenTrace :step="$clicks" />

---
chapter: 2
eyebrow: '证据边界'
panels:
  - { mark: book, label: 幻觉, title: '`strtrim()` 去空格？', detail: C11 标准库没有这个函数。查项目声明、库版本，再编译运行。 }
  - { mark: search, label: 上下文窗口, title: 项目太大怎么办？, detail: 先找字段筛选函数和对应测试，把相关内容带进请求。 }
  - { mark: file, label: 外部信息, title: 刚建的文件里有什么？, detail: 贴入内容，或授权工具读取并把结果交回模型。 }
---

# 哪些问题不能靠续写解决？

<FieldPanels :items="$frontmatter.panels" replies />

<v-click at="2">

**Hallucination · 幻觉**　模型可能把合理的猜测当作事实说出来。

</v-click>

---
chapter: 3
plate: chapter
---

# 从 Chatbot *到 Agent*

刚建的文件没有进上下文，  
模型怎么知道里面有什么？

---
chapter: 3
eyebrow: '从对话到行动'
plate: spread
photos:
  - ["AI与Agent.png","AI、LLM 与 Agent"]
---

::title::

# 对话框一样，背后的程序未必一样

::default::

**Chatbot** 描述的是交互方式：你发一句，它回一句。

**Assistant** 描述用途：帮人办事。两者都可以接工具。

**Agent** 看运行过程：模型拿到真实结果后，怎样选下一步？

### 两次实验

一次请求 → 拿到文本 → 结束

提出任务 → 工具取证 → 反馈 → 再决定

::aside::

<PhotoPlate :photos="$frontmatter.photos" />

---
chapter: 3
eyebrow: '演示一　 hello_llm.py'
scene: demo
plate: lab
---

::title::

# 一次调用：发出 hello，然后结束

::default::

```python {all|5-8|10}
from openai import OpenAI

client = OpenAI()

response = client.responses.create(
    model="deepseek-flash",
    input="hello",
)

print(response.output_text)
```

::aside::

### 在 lec0/demo/ 中运行

`python hello_llm.py`

<v-click at="1">

**请求**　模型收到 `hello`，生成回复。

</v-click>

<v-click at="2">

**显示**　`print` 把返回的文字写到终端。

</v-click>

![深度求索中…](/media/深度求索中.gif)

---
chapter: 3
eyebrow: '演示二　 agent.py'
plate: track
scene: demo
---

# 这一次，让它查本机

`python agent.py`　·　`agent$`　·　唯一工具：Bash

> 请查看操作系统和本地时间，告诉我现在几点，以及用什么命令列出当前目录的文件。

<v-clicks at="+0">

1. **[模型请求工具]** 模型提出调用。
2. **[程序执行结果]** Python 执行，拿到输出。
3. **[反馈]** 原始结果交回模型。
4. **[最终回答]** 对照证据核实。

</v-clicks>

---
chapter: 3
eyebrow: '同一会话 · 追问'
plate: focus
scene: timezone
---

# 它用的还是刚才那个时刻吗？

> 把刚才查到的时间换算成北京时间，不要重新查时间。

<v-clicks>

**核对原始输出。** 用第一次的时刻和 UTC 偏移，换算到 `+08:00`。

**核对调用。** 用原时刻做换算，还是又读了一次时钟？

**输入 `exit` 后**，这个脚本不再保留会话。

</v-clicks>

---
chapter: 3
eyebrow: '工具调用循环'
---

# 恭喜你，你发明了 Agent Loop

```mermaid
flowchart LR
  Q([问题和历史]) --> M{请求模型}
  M -->|已完成，有调用| T(校验并执行 Bash)
  T -->|按调用回填结果或错误| R{还有轮次？}
  R -->|有| M
  R -->|用尽| S([停止本问])
  M -->|未完成或失败| S
  M -->|完成，无调用| A{有非空文本？}
  A -->|有| F([保留回答])
  A -->|无| S
```

<v-click>

<AiReply>**本例中**，只有拿到最终回答，才会将本次对话带入下一问。失败或取消不会自动撤销已执行的操作。</AiReply>

</v-click>

---
chapter: 3
eyebrow: 'agent.py · 运行边界'
footnote: '这三项上限由本地演示脚本 demo/agent.py 设定，并非所有 Agent 的通用限制。'
panels:
  - { mark: messages, label: 每个问题, title: 最多 5 轮模型请求, detail: 一轮可以有多次 Bash 调用，逐项执行和回填。 }
  - { mark: clock, label: 每次 Bash, title: 限时 5 秒, detail: 执行超时也会反馈给模型，由它决定下一步。 }
  - { mark: stop, label: 每次回传, title: '20,000 字符', detail: 标准输出和错误输出合并，结果正文超长就截断。 }
---

# 一问能跑多少轮？一次能带回多少结果？<sup class="field-note-ref">*</sup>

<FieldPanels :items="$frontmatter.panels" />

---
chapter: 3
eyebrow: '终端 · 趣味示意'
photos:
  - ["powershell咬deepseek.webp","PowerShell 与 DeepSeek"]
---

# 工具执行，未必按模型的计划走

<PhotoPlate :photos="$frontmatter.photos" />

---
chapter: 3
eyebrow: 'Bubblewrap · 工具边界'
plate: route
---

# Bash 没有网络，文件里的秘密就安全了吗？

<v-clicks at="+0">

1. **网络** Bash 的网络隔离；沙箱启动失败，不执行命令。
2. **写入** 只开放 demo/agent-slop/，其他目录只读。
3. **读取** 当前账号有权读的文件，Bash 仍可能读到。

</v-clicks>

<v-click>

<AiReply>外层 Python 会把工具输出发给模型。只读不等于保密。</AiReply>

</v-click>

---
chapter: 3
eyebrow: '两种验收'
plate: pair
---

::title::

# 跑通循环，还不是做出了产品

::default::

### PoC · 验证可行性

**问题：** 模型能依据真实工具结果回答吗？

<v-click at="1">

**证据：** 对照演示日志：程序用 `date` 查到的时间，和模型最终报出的时间一致。

</v-click>

::aside::

### MVP · 验证用户价值

**问题：** 我的 WSL 为什么跑不了 agent.py？

<v-click at="2">

**证据：** 让遇到报错的同学试用。比如照建议补装缺少的依赖，再跑 `agent.py` 时不再报原来的错。

</v-click>

---
chapter: 3
eyebrow: '扩展实验'
plate: route
---

# 从查时钟，到改一个项目

把时钟换成**搜索代码、读取文件、运行测试**，模型就能根据项目的实际状态决定下一步。

<v-clicks at="+0">

1. **状态** Planning 排步骤，Memory 记进度，Skills 复用检查顺序。
2. **审批** Sandbox 管工具能碰什么。发布前由人确认影响范围。
3. **协作** 一个子任务查导出入口，另一个查测试，最后合看证据。

</v-clicks>

---
chapter: 4
plate: chapter
---

# 软件开发*工具的演进*

从「这个函数写在哪儿？」  
到「给作品目录加一个公开版导出」。

---
chapter: 4
eyebrow: '开发环境 · IDE 与语言服务'
plate: spread
scene: demo
---

::title::

# 按下 F12，编辑器怎么知道往哪跳？

::default::

````md magic-move {duration:420}
```c {3}
// catalog.c
void export_catalog(Record record) {
    render_internal(record);
}
```

```c {5-6}
// layout.c
void render_internal(Record record) {
    draw(record.title);
    draw(record.booth);
    draw(record.contact_name);
    draw(record.phone);
}
```
````

::aside::

### 编辑器发出请求

光标停在 `render_internal` 上。编辑器通过 **LSP** 把文件路径和光标位置发给语言服务器 `clangd`。

<v-click at="1">

### 语言服务器返回定义位置

编辑器跳到 `layout.c`。原来姓名和手机号是在这里写进目录的。

</v-click>

---
chapter: 4
eyebrow: '开发环境 · 从补全到 Coding Agent'
panels:
  - { mark: code, label: 代码补全, title: 帮我写完这一行, detail: '输入 `record.` 后，从候选字段里选出 `title`。' }
  - { mark: messages, label: 对话改写, title: 帮我改这一段, detail: 选中排版函数，请 AI 去掉输出姓名和手机号的两行。 }
  - { mark: loop, label: Coding Agent, title: 帮我做公开版导出, detail: 让 Agent 自己找入口、读模板、改代码，再根据测试结果调整。 }
---

# 同一个需求，谁来决定下一步？

<FieldPanels :items="$frontmatter.panels" />

---
chapter: 4
eyebrow: '开发环境 · 一种接入方式'
---

# 只发一个链接，Agent 怎么读到任务？

在编辑器里告诉 Agent：「按这条 Issue，给作品目录加个公开版导出。」

```mermaid
flowchart LR
  E(编辑器) -->|LSP · 查定义| L(语言服务器 clangd)
  E -->|ACP · 交任务| A(Coding Agent)
  A -->|MCP · 读 Issue| R(仓库服务)
```

<v-click>

> **Issue 示例**　把联系方式藏起来，做一份能发到群里的目录。

</v-click>

---
chapter: 4
eyebrow: '交接任务 · 原型与维护'
plate: spread
photos:
  - ["vibecoder与developer.jpg","Vibe Coder 与 Software Engineer"]
---

# 按钮看着一样，改起来呢？

两个版本都能把联系方式藏起来。

如果明天报名表多了一栏**内部备注**，我们还要回来改一次公开版吗？

::aside::

<PhotoPlate :photos="$frontmatter.photos" class="tall-photo-plate" />

---
chapter: 4
eyebrow: '交接任务 · RFC 与 ADR'
clicks: 1
---

# 先排完再遮，还是只排公开字段？

<CatalogDecision :decided="$clicks > 0" />

---
chapter: 4
eyebrow: '交接任务 · 规格与验收'
scene: demo
---

# 把一句需求写成能验收的任务单

<div class="catalog-handoff">

<details class="catalog-prompt" @click.stop>
<summary @keydown.enter.stop @keydown.space.stop>查看完整任务 · 可复制</summary>

```text
为社团巡礼周的作品目录新增公开版 PDF 导出，保留内部版导出和现有版式。
公开版排版程序只接收 title（作品名）和 booth（展位号）。
样例：失物招领地图，展位 A-17，演示联系人 litia，占位手机号 16767676767。
重新打开样张：能搜到「失物招领地图」和 A-17；
提取的文字里没有 litia 和 16767676767。
只处理学社自己的目录模板，不改原始记录，不上传文件。
先读相关实现与测试，给出修改计划；审查确认后再实施。
```

</details>

<div class="catalog-ticket">

<div>

### 公开版 PDF

保留内部版和现有版式。公开模板只接收 `title` 和 `booth`。

**边界**　只改学社模板，不改原始记录，不上传文件。

**顺序**　先读实现和测试，审完计划再改。

</div>

<div class="catalog-ticket-proof">

### 拿样张验证

**搜得到**　失物招领地图、`A-17`

**提取不到**　`litia`、`16767676767`

</div>

</div>

</div>

把这份**规格**（Spec）写回 Issue，附上选 B 的理由和演示样张。

---
chapter: 4
eyebrow: '并行开发 · Git Worktree'
plate: track
---

# Agent 在改目录，我还能同时修个人页吗？

```sh
git worktree add -b feat/catalog ../catalog HEAD
git worktree add -b fix/profile ../profile HEAD
```

1. **Agent 在 `../catalog`** 在 `feat/catalog` 分支上做公开版导出，生成样张。
2. **我在 `../profile`** 在 `fix/profile` 分支上修个人页，刷新浏览器看效果。

一个仓库，两个分支。**工作树**（Worktree）让两套文件同时留在磁盘上。

---
chapter: 4
eyebrow: '并行开发 · 会话与进程'
plate: spread
photos:
  - ["SEer救赎.webp","软件工程师的「救赎」"]
---

# 想让 Agent 跑一夜

**今晚关掉窗口，它还在跑吗？** <AiReply>看谁在执行。关掉本地窗口，<br>独立运行的服务器进程仍可以继续工作。</AiReply>

<v-click>

**明早能接着做吗？** <AiReply>看保存了什么。改动在哪个分支？<br>样张生成了吗？还在等谁确认？</AiReply>

</v-click>

::aside::

<PhotoPlate :photos="$frontmatter.photos" class="tall-photo-plate" />

---
chapter: 4
eyebrow: '审查改动 · 版本与决策'
plate: route
---

# Agent 试了三种写法，只提交了最后一种

<v-clicks at="+0">

1. **最后改了什么？** <AiReply>在目录分支用 `git show` 看最新提交的说明和代码差异。</AiReply>
2. **为什么选方案 B？** <AiReply>回看 ADR：转成图片，大家就搜不到作品和展位了。</AiReply>
3. **前两版怎么写的？** <AiReply>找当时的编辑记录。没提交就撤销的改动，不会出现在提交历史里。</AiReply>

</v-clicks>

---
chapter: 4
eyebrow: '审查改动 · 从 Diff 到成品'
plate: review
---

::title::

# 这一行改对了，目录就能发群了吗？

::default::

还记得按 F12 找到的 `render_internal` 吗？它会把手机号写进文件。

```diff {all|3}
 // 公开版导出
- render_internal(record);
+ render_public(record.title, record.booth);
```

::aside::

<v-click at="1">

### 点一次「导出公开版」

打开**刚下载的 PDF**，照任务单验收。

搜「失物招领地图」，能复制 `A-17` 吗？

全选复制，会带出姓名和手机号吗？

</v-click>

---
chapter: 5
plate: chapter
---

# 当代码不再稀缺，*如何保证软件质量？*

合并这份改动之前，我们想看到哪些证据？

---
chapter: 5
eyebrow: '软件质量'
plate: spread
clicks: 2
cppStandards: true
---

::title::

# 这三行“竞赛代码”，在项目中还能用嘛？

::default::

### 算法竞赛中常见

```cpp {all|1-2}
#include <bits/stdc++.h>
using namespace std;
int main(){int a,b;cin>>a>>b;cout<<a+b;}
```

#### 但到工程中，有一行是规范的嘛？…… {.text-center}

::aside::

<v-click at="1">

### 规范的 C++ 代码示例

```cpp
#include <iostream>

int main() {
    long long a{};
    long long b{};
    if (!(std::cin >> a >> b)) {
        return 1;
    }

    std::cout << a + b << '\n';
    return 0;
}
```

</v-click>

---
chapter: 5
eyebrow: '检查的边界'
plate: route
---

# 测试中的每盏绿灯，都只回答一个问题

<v-clicks at="+0" :every="2">

1. **Format** 缩进、空格、换行符合约定吗？
2. **Lint** 命中了未使用导入等静态规则吗？
3. **Type Check** 传入与返回的值符合类型约束吗？
4. **Build** 能用当前工具链构建出产物吗？
5. **Test** 点「导出公开版」，下载的文件里还有手机号吗？

</v-clicks>

---
chapter: 5
eyebrow: '测试选型'
panels:
  - { mark: code, label: Unit, title: 单元测试, detail: 调用字段选择函数，逐项核对返回的键和值。 }
  - { mark: file, label: Integration, title: 集成测试, detail: 重开 PDF，作品和展位可搜，提取不到联系信息。 }
  - { mark: browser, label: E2E, title: 端到端测试, detail: 在浏览器点「导出公开版」，检查真正下载到的文件。 }
---

# 同一个导出按钮，三类测试，能发现哪些问题？

<FieldPanels :items="$frontmatter.panels" />

<v-click at="2">

> 如果按钮连错了接口，前两层测试都可能通过。

</v-click>

---
chapter: 5
eyebrow: '单元测试 · public_fields 字段筛选'
---

# 姓名和手机号删掉了。新增的备注呢？

<v-clicks at="+0" :every="2">

| 报名字段 | 旧做法：删掉已知联系字段 | 预期：只保留公开字段 |
| --- | --- | --- |
| `title`：失物招领地图 | 保留 | 保留 |
| `booth`：A-17 | 保留 | 保留 |
| `contact_name`：litia | 删除 | 不输出 |
| `phone`：16767676767 | 删除 | 不输出 |
| `note`：仅供内部 | **保留** | 不输出 |

</v-clicks>

---
chapter: 5
eyebrow: '集成测试 · 导出文件'
clicks: 4
---

# 只查「没有联系信息」，空白 PDF 也能过

<ExportEvidence :step="$clicks" />

---
chapter: 5
eyebrow: '端到端测试 · 导出故障推演'
plate: spread
clicks: 2
footnote: '演示用预制样张。两次下载的文件名相同，卡片展示预先提取的文字。'
---

::title::

# Agent 补了 12 个单测，可问题未必解决

::default::

### 防御性编程：拦住异常输入

作品名、展位号各测 6 种异常：  
缺字段、`null`、空串、全空格、数字、数组。

> 假设单测全过。单独生成的 PDF B 也通过了文字检查。

<v-click at="1">

**首次失败**　按钮指向旧版 A，仍能提取出姓名和手机号。

</v-click>

<v-click at="2">

**修正后重测**　改指 B，能搜到作品和展位，未检出联系信息。

</v-click>

::aside::

### 端到端测试（E2E）

用 Playwright 在浏览器里点按钮，等下载完成，重新打开**刚下载的 PDF**。

<v-click at="1">

<ComponentSpecimen download :public-copy="$clicks >= 2" />

</v-click>

---
chapter: 5
eyebrow: '演示三'
scene: demo
plate: lab
footnote: '格式化示例：[clang-format](https://clang.llvm.org/docs/ClangFormatStyleOptions.html) 以 LLVM 风格为基础，缩进设为 4 空格.'
---

::title::

# 哪条检查能发现多出来的内部备注？

::default::

````md magic-move {duration:420}
```c
#include <stdio.h>

int main(void) {
const char   title[]= "失物招领地图";
    const char booth[]="A-17";
  const char  note[] ="仅供内部";
 int debug = 0;
  printf("%s\t%s\t%s\n",title, booth , note);
   return 0;
}
```

```c {4-9|7|6,8}
#include <stdio.h>

int main(void) {
    const char title[] = "失物招领地图";
    const char booth[] = "A-17";
    const char note[] = "仅供内部";
    int debug = 0;
    printf("%s\t%s\t%s\n", title, booth, note);
    return 0;
}
```

```c
#include <stdio.h>

int main(void) {
    const char title[] = "失物招领地图";
    const char booth[] = "A-17";
    printf("%s\t%s\n", title, booth);
    return 0;
}
```
````

::aside::

### catalog.c

<CatalogDiagnostics :step="$clicks" />

---
chapter: 5
eyebrow: '演示三 · 完整输出'
scene: demo
footnote: '以 C/CPP 格式化工具 clang-format 为例.'
---

# 格式、警告和输出，各查一次

```sh {all|1|2|3}
clang-format --style='{BasedOnStyle: LLVM, IndentWidth: 4}' -i catalog.c
cc -std=c11 -Wall -Wextra catalog.c -o catalog
./catalog > actual.txt && diff -u expected.txt actual.txt
```

<v-click at="3">

用修好的 `catalog.c` 重跑：警告消失，`diff` 无输出且成功退出。**这一行对了，用户下载的 PDF 呢？**

</v-click>

---
chapter: 5
eyebrow: '合并条件'
plate: track
---

# 让失败的检查真的能拦住合并 —— CI/CD

1. **本地** Git Hook 尽早提示格式和静态问题。
2. **拉取请求** CI 在干净环境构建，跑单元、集成和关键流程的端到端测试。
3. **分支保护** 把检查结果和人工审查设为主分支的合并条件。

<v-click>

> 把「导出公开版」的 **E2E 测试**列为必要检查。下载到旧版就拦住合并。

</v-click>

---
chapter: 5
eyebrow: 'AI Slop · 质量治理'
plate: track
---

# 「全绿」到底通过了哪些检查？

> Code → Check → Test → CI → Review → Merge

1. **项目指引** 在 AGENTS.md 写清范围、约束、必跑检查与交付证据。
2. **自动检查** 单测覆盖异常输入，端到端测试走完用户的关键操作。
3. **人工验收** 看断言：只查了下载成功，还是也查了文件内容？

---
chapter: 5
eyebrow: '作品目录发布 · 一种人机分工'
clicks: 2
workflow:
  - lead: human
    steps:
      - [Intent, 观众要查展位，只有组织者能看联系方式。]
      - [Specification, 约定排版接口只收作品名和展位号，公开 PDF 必须可搜。]
  - lead: automation
    steps:
      - [Implementation, Coding Agent 实现字段筛选、排版和下载。]
      - [Automated Verification, CI 做静态分析、类型检查和安全扫描，跑三类测试。]
      - [Independent Review, 另一个 Agent 对照规格，检查实现和测试有无遗漏。]
  - lead: human
    steps:
      - [Human Review, 审查架构和权限风险，沿下载路径核对验收证据。]
      - [Release & Observability, 发布后监测异常，发现错发就停发并回滚。]
---

# 从 Code Review 转向 *Engineering Review*

代码该 review 还是要 review 的。

<ReviewFlow :groups="$frontmatter.workflow" />

---
chapter: 5
eyebrow: 'AI Slop 案例档案 · FORBRIC'
---

# 能启动，等于模组能混用吗？

Forbric 尝试在同一 Minecraft 实例加载 Fabric、Forge、NeoForge 模组。

- [项目 README](https://github.com/Ray-T-r/Minecraft-Forbric-mod-loader)：截至 2026-12-09，研究版 0.3.0 列有启动崩溃和兼容性回退。
- [社区 Issue #39](https://github.com/Ray-T-r/Minecraft-Forbric-mod-loader/issues/39)：2026-10-02 发帖，质疑动态测试与跳过情况。社区意见，非独立审计。
- [项目技术文档](https://github.com/Ray-T-r/Minecraft-Forbric-mod-loader/blob/main/introduction.md)：对部分测试跳过设有约束。应按对应版本复核。

> **端到端测试设想**：选定一组模组，进入世界，触发跨模组交互，存档重进后核对结果。

---
chapter: 5
eyebrow: '安全观察 · 2026.12'
scene: crypto-migration
footnote: '[NIST · 2026-12-03](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security)　[Anthropic & OpenAI · 2026-12-05](https://www.anthropic.com/news/joint-statement-cryptography)'
---

# 当 AI 开始参与*密码分析*

Anthropic 和 OpenAI 的研究人员在测试新模型时，分别发现了部分加密方案的数学弱点。

### 两家公司的后量子密码迁移计划<sup class="field-note-ref">*</sup>

~~数年后~~ → **2027 年上半年** <span>关键系统更早迁移</span> {.migration-shift}

<AiReply>假如学社门户今晚更换签名算法，**明早大家还得重新登录吗？**</AiReply>

---
chapter: 6
plate: chapter
---

# Agentic AI 时代，*我们又该何去何从？*

我们正在见证软件工程的变化，  
也正在参与其中。

---
chapter: 6
eyebrow: '何以为学'
plate: focus
scene: shortcuts
---

# 大学教育、实际工程<br>与我们有限的时间

我们每天在做什么呢：「复制题目 → 交给 AI → 复制答案 → 进行提交」

“两组一线”：Ctrl + C | Ctrl + V

<v-click>

### 把省下的时间，用来试试以前不会去碰的问题

> 为什么有的网页断网后还能打开？

<AiReply>让 Agent 搭两个最小网页，只给其中一个加离线缓存。先联网打开，再断网刷新，自己看看结果有什么不同。</AiReply>

</v-click>

---
chapter: 6
eyebrow: '学习实验 · C 指针'
scene: demo
plate: spread
clicks: 2
---

::title::

# 让 AI 出一题

::default::

```c {1|2|3}
int x = 3;
int *p = &x;
*p = 5;
```

先预测最后 `x` 的值，再运行程序核对。

<v-click at="2">

换一个变量重做一遍，解释为什么。

</v-click>

::aside::

<PointerTrace :step="$clicks" />

---
chapter: 6
eyebrow: '自我判断'
footnote: '流行示意，并非原始研究的实测曲线.'
---

# Climb this mountain; mountains await.

<LearningConfidence />

---
chapter: 6
eyebrow: '长期练习'
plate: track
---

# 与我们虚构的案例中进行的实践

<v-clicks at="+0" :every="2">

1. **计算机基础** 解释为什么盖上黑框，文字还可以复制。
2. **软件工程** 用版本管理保留改动，把复现步骤写成测试。
3. **思考判断** 分清「没实现规格」和「规格没满足意图」。
4. **沟通协作** 找参展同学确认，哪些信息可以公开。

</v-clicks>

---
chapter: 6
eyebrow: '古法训练'
plate: track
---

# 古法练习仍然不可或缺
### 从空白文件开始，数一行里有几个 a：

<v-clicks at="+0">

1. **Look** 空行是 0，banana 里有 3 个 a。
2. **Coding in C** 用这两组输入验算，自己定位一次错误。
3. **解释循环** 它在什么条件下结束？最后才请 AI 提反例或审查。

</v-clicks>

---
chapter: 6
eyebrow: '开源记录 · 贡献与署名'
---

# 参与、负责、主导，各自意味着什么？

## 包装 —— 过度包装 —— 造假

[动察 Beating · 关于 DeerFlow 贡献范围的报道](https://www.beating.news/flash/377724)

---
chapter: 6
eyebrow: '写技术博客 · 一个假设'
plate: pause
---

# AI 改写过，就能勾选「原创」吗？

> 改得最彻底的，是把作者改成了自己。

哪里是引用、哪里是翻译、哪里是转载和自己的实践……署名不能代替所需授权。

**真诚**　AI 帮了什么？我们亲手验证了什么？

~~更何况还有大量标明原创的文章，却连原文一字不改，原作者图片水印都不去，文中超链接替换都不换的直接搬运~~

**“我们不生产文章，我们只是文章的搬运工，但我们仍标原创！”😂**

---
chapter: 6
eyebrow: '尾声 · 跑分与开销'
footnote: '[Artificial Analysis](https://artificialanalysis.ai/leaderboards/models) v4.1（2026-07-31）；[AI 十项全能](https://octathlon.wendystars.com/decathlon/leaderboard/)（2026-12-15）；两套评测的分数不直接比较.'
photos:
  - ["deepseek0731斩杀线.png","DeepSeek V4 Flash 0731 · 加权单题成本，美元（对数轴）"]
  - ["gpt6.3astra斩杀线.png","GPT-6.3 Astra · 测试开销，人民币（订阅折算）"]
---

# 模型的「斩杀线」：分数更高，成本更低

<PhotoPlate :photos="$frontmatter.photos" class="tall-photo-plate" noted />

---
chapter: 6
eyebrow: '尾声 · 尝试的机会'
title: 尝试的机会
plate: illustration
footnote: '引自 [蒋炎岩 · 《生成式软件工程》](https://jyywiki.cn/GSE/2026/lect1.md)'
---

# 「没有 token 的 CS 学生应该立即退学。」&#8288;<sup class="field-note-ref">&#42;</sup>

![从想法、提问，经过 AI 协作，走向验证、迭代和交付](/media/斩杀1.webp)

「去探索、去梦想、去发现」 !=  Tokenmaxing

---
chapter: 6
eyebrow: '尾声 · 反馈的机会'
title: 反馈的机会
plate: illustration
clicks: 1
stamp: 这不就被斩杀了嘛
footnote: '引自 [蒋炎岩 · 《生成式软件工程》](https://jyywiki.cn/GSE/2026/lect8.md)'
---

# “为什么我要招你，*而不是买一个 Claude Max？*” &#8288;<sup class="field-note-ref">&#42;</sup>

![当 Token 耗尽，失败与反馈之间的学习机会被斩断](/media/斩杀2.webp)

---
chapter: 6
eyebrow: '回到那份作品目录'
plate: recap
---

# 发群之前，再复制一次

没有复制出姓名和手机号。给同学发这一行：

**失物招领地图，A-17**

::aside::

<ComponentSpecimen document public-copy />

---
plate: meeting
scene: society-close
footer: false
title: 这就是 XCA 计算机学社
---

# <small>这就是</small><br>XCA 计算机学社

在有限时间内，一起去做些真正有意义的事☺️

**拥抱 `{paradigm}` 变化，找寻 `{self}` 位置。**

作为 “博学立诚” 的 XUFEer，  
可以不是草台班子的一部分。

---
chapter: 6
eyebrow: '片尾'
scene: movie
footer: false
title: OpenAI DevDay · 片尾
---

<SlidevVideo autoplay controls playsinline preload="metadata" print-timestamp="last" @ended="$nav.currentSlideNo === $page && $nav.go($page + 1)">
  <source src="./media/devday.mp4" type="video/mp4" />
</SlidevVideo>

---
chapter: 6
eyebrow: '片尾'
scene: movie
footer: false
title: MEXICAT · Pdoom — XCA 计算机学社
---

<LocalFilm
  file="pdoom.mp4"
  credit="MEXICAT · XCA 计算机学社"
  title="P(doom)"
  url="https://www.bilibili.com/video/BV1k5a76BEQ6/"
/>
