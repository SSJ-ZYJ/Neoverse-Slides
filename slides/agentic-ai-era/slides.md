---
title: 欢迎来到 Agentic AI 时代
description: AI 能读题、写代码、跑测试，我们凭什么说它做对了？从社团巡礼周的一份作品目录出发，跟踪一次模型请求、一个 Agent 循环和一次真实交付的验收。
date: '2026-12-13'
updated: '2026-12-14'
category: Talk
tags: [Agentic AI, Agent, 软件工程, XCA]
status: published
cover: cover.webp
theme: neoverse
author: Shenshijun
lang: zh-CN
layout: field
plate: opening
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
mdc: true
twoslash: false
---

# **欢迎来到** *Agentic AI* **时代**

（当前内容为预览，实际演示可能与当前版本有所差异）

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
plate: title
---

# **欢迎来到** *Agentic AI* **时代**

Shenshijun

---
plate: cover
footnote: '改编自 [蒋炎岩 · 《生成式软件工程》](https://jyywiki.cn/GSE/2026/lect1.md)'
---

# 这份满分作业，*证明了谁的什么能力？&#8288;<sup class="field-note-ref">&#42;</sup>*

AI 读题、写代码、运行测试，交出了一份满分作业。

::aside::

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
eyebrow: 'AI 的发展历程'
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

# 智能体早于 ChatGPT，大模型改变了什么？

<EraTimeline :items="$frontmatter.milestones" :step="$clicks" />

---
chapter: 1
eyebrow: '国产 Agent · 社团巡礼周'
footnote: '截至 12 月 13 日，DeepSeek Harness 最新版本为开发者预览版 · [v0.3.0-rc.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1)'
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

模型发出 `ls`，人扮演 Linux 终端，把目录列表打回聊天框。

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
plate: pause
scene: agent-equation
---

# Agent = *Model* + Harness

**Model** 去分析信息并做出判断。**Harness** 管理上下文、工具和权限，把真实结果反馈给模型。

<v-click>

> 模型可以提出「读这个文件」。真正打开文件的是获准执行的程序。
>
> Agent 是最终呈现给我们的产品：是我们直接交互的对象。

</v-click>

---
chapter: 1
eyebrow: '从做题到做项目'
plate: pair
---

::title::

# 从做完一道题，到维护好一个项目

::default::

### 在 Dev-C++ 里做题

读题，写出解法，编译运行。

给一组输入，对照样例答案。

::aside::

### 接手一个有人在用的项目 ~~（比如 [XCA-Portal](https://www.github.com/XAUFE-CA/XCA-Portal) ）~~

跳到定义、打断点，弄清哪里能改。

看改动，跑检查，确认原有功能还能用。

---
chapter: 1
eyebrow: '人的选择'
footnote: '仅为概念示意，不代表实测数据。'
---

# 当 Agent 也能做设计，我们还负责什么？

<HumanResponsibility />

---
chapter: 1
eyebrow: '项目样本 · Neoverse-UI'
plate: spread
---

# 一个按钮点得动，就算做好了吗？

把两份样张放到一起，用组件库里的 `UiButton` 切换 A / B。

它切换的是**提取的文字**。换了版本，打开的文件也应该跟着换。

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

**Everyone can build anything**

这是愿景。实现门槛降低了，我们可以挑一个过去不敢做的想法，先试着做出 MVP。

::aside::

<PhotoPlate :photos="$frontmatter.photos" />

---
chapter: 1
eyebrow: '学习现场'
plate: spread
photos:
  - ["流派.jpg","Vibe Coding 时代的程序员流派"]
---

# 我们每天在做什么呢？

### 作业交了，思考真的发生了嘛？

> 看到一个作业：
>
> 复制问题（复制作业要求 word 文件）-> 给 AI Agent（或者甚至是 Chatbot） -> 复制答案（复制生成出的新 word 文件）-> 提交作业。

<v-click>

#### 幸运的是：在如今的 Agentic AI 时代，我们接触到的大多数 CS 作业，已经失去了意义。

#### 不幸的是：**我们已然逐渐失去了思考问题**，从零实践，查找错误（find bugs），不断调试（debug）**的能力**。

</v-click>

::aside::

<PhotoPlate :photos="$frontmatter.photos" />

---
chapter: 1
eyebrow: '我们的大学课堂'
plate: track
footnote: '引自 [蒋炎岩 · 《生成式软件工程》](https://jyywiki.cn/GSE/2026/lect1.md)'
---

# 大学课堂还能给我们什么？

<v-clicks at="+0">

1. ~~**信息差** 知道哪里有工具，哪里能找到证据。~~
2. **「能坐牢」** 一句黑色幽默：有人得为决定承担后果。☺️
3. ~~**能驾驭** 组织人、工具和反馈，把事情做成。~~

</v-clicks>

---
chapter: 1
eyebrow: 'AI Slop'
plate: spread
photos:
  - ["gpt-tease.webp","GPT - Tease"]
---

# 生成越来越快，项目怎么保持可控？

同一条规则写了好几遍，失败没有测试，需求一改就得重来。

> 我们先看一条消息：模型拿到了什么，又生成了什么？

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

# 说话像不像，和说得对不对

<PhotoPlate :photos="$frontmatter.photos" noted />

---
chapter: 2
eyebrow: '模型风格 · 社区梗图'
footnote: '趣味插图，仅为语言风格趣味示例.'
photos:
  - ["GPT语.webp","GPT 的防御式编程"]
  - ["模型梗图组.png","Gemini, Claude 与 DeepSeek"]
  - ["Gemini王朝.png","Claude、Codex 和 Gemini 漫画"]
---

# 模型也有自己的梗图

<PhotoPlate :photos="$frontmatter.photos" noted />

---
chapter: 2
eyebrow: '请求剖面 · 应用 → 模型服务'
plate: track
---

# 点下发送，应用交出了什么？

> 帮我写公开作品目录的一行：作品名是失物招领地图，展位是 A-17。

<v-clicks>

1. **相关指令** 这次要完成什么？
2. **选入的历史** 之前哪些消息还要用？
3. **本次输入** 作品名、展位号和写一行的请求。

</v-clicks>

<v-click>

「公开」没有说清楚交付的 PDF 还要**能搜索文字**。

</v-click>

---
chapter: 2
eyebrow: '请求剖面 · 模型服务内部'
footnote: '只画出输入的一小段；切分、向量与缓存均为示意。'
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
footnote: '概率仅供演示，并非模型实测；实际 Token 切分取决于 tokenizer。'
---

# 换个上下文，下一枚 Token 怎么选？<sup class="field-note-ref">*</sup>

<TokenTrace :step="$clicks" />

---
chapter: 2
eyebrow: '证据边界'
panels:
  - { mark: book, label: 幻觉, title: 'strtrim() 去空格？', detail: C11 标准库没有这个函数。查项目声明、库版本，再编译运行。 }
  - { mark: search, label: 上下文窗口, title: 项目太大怎么办？, detail: 先找字段筛选函数和对应测试，把相关内容带进请求。 }
  - { mark: file, label: 外部信息, title: 刚建的文件里有什么？, detail: 贴入内容，或授权工具读取并把结果交回模型。 }
---

# 哪些问题不能靠续写解决？

<FieldPanels :items="$frontmatter.panels" />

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

# 工具结果回到哪里，循环就在哪里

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

**Agent Loop**　成功才保留本问消息。失败或取消不回滚已执行的操作。

</v-click>

---
chapter: 3
eyebrow: '运行边界'
panels:
  - { mark: messages, label: 每个问题, title: 最多 5 轮模型请求, detail: 一轮可以有多次 Bash 调用，逐项执行和回填。 }
  - { mark: clock, label: 每次 Bash, title: 限时 5 秒, detail: 执行超时也会反馈给模型，由它决定下一步。 }
  - { mark: stop, label: 每次回传, title: '20,000 字符', detail: 标准输出和错误输出合并，结果正文超长就截断。 }
---

# 一问能跑多少轮？一次能带回多少结果？

<FieldPanels :items="$frontmatter.panels" />

<v-click at="2">

模型请求轮数、工具执行次数、回传文本长度，限制的是不同的事。

</v-click>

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

> 外层 Python 会把工具输出发给模型。只读不等于保密。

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

**证据：** 日志里有工具请求、返回值，以及与之相符的答复。

</v-click>

::aside::

### MVP · 验证用户价值

**问题：** 同学的 WSL 为什么跑不了课程示例？

<v-click at="2">

**证据：** 同学拿到可核对的建议，知道哪里失败，也能反馈建议是否有用。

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

从光标处的一行代码，  
到「为作品目录加一个公开版导出」。

---
chapter: 4
eyebrow: '开发工具'
plate: track
---

# 从写一行代码，到交付一个任务

<v-clicks at="+0" :every="2">

1. **改源码** 用编辑器改目录导出程序，再到终端编译、运行。
2. **停在导出入口** IDE 集成构建和断点调试，查看实际字段。
3. **跳到定义** 编辑器发送光标位置，clangd 返回定义位置。
4. **交付任务** 从补全、对话修改，到 Agent 查入口、改代码、跑检查、交 Diff。

</v-clicks>

---
chapter: 4
eyebrow: '任务与会话'
plate: pair
---

::title::

# 关掉窗口，任务还能继续吗？

::default::

### 继续运行

窗口关了，执行任务的程序还在吗？

独立运行的服务可以继续处理任务。

::aside::

### 重新接手

如果运行时也停了，保存过哪些状态？

得找回进度和结果，才知道从哪里接着做。

---
chapter: 4
eyebrow: 'RFC · 征求意见'
plate: pair
---

::title::

# 干脆把整页转成图片？

::default::

### 遮盖后转成图片

去掉原有文字层，联系信息不能直接复制了。

同学也没法搜「地图」、复制展位号了。

::aside::

### 从原始记录生成公开版

作品名和展位仍能搜索、复制。

需要原始资料，还要维护公开模板。

<v-click>

**RFC**（Request for Comments）把还没定下来的选择拿出来讨论。

</v-click>

---
chapter: 4
eyebrow: '任务单 · 可直接输入'
scene: demo
---

# 把约定写成能验收的任务

```text {all|1-2|3-5|6-7}
为社团巡礼周的作品展演导出公开版 PDF，保留现有目录版式。
排版程序只接收 title（作品名）和 booth（展位号）。
样例：失物招领地图，展位 A-17，演示联系人 litia，占位手机号 16767676767。
重新打开样张：能搜到「失物招领地图」和 A-17；
提取的文字里没有 litia 和 16767676767。
只处理学社自己的目录模板，不改原始记录，不上传文件。
先读相关实现与测试，给出修改计划；审查确认后再实施。
```

---
chapter: 4
eyebrow: 'ADR · 架构决策记录'
plate: route
---

# 公开版从哪里生成？

<v-clicks at="+0">

1. **决定** 从原始记录中选出作品名和展位号，用公开模板生成新文件。
2. **理由** 联系信息不进模板。以后新增的内部字段也不会自动公开。
3. **代价** 需要原始记录。只拿到别人发来的一份 PDF 时，这个办法用不了。

</v-clicks>

<v-click at="2">

**ADR（Architecture Decision Record）** 记录已经做出的取舍。交给 Agent 的是确认过的 **Spec** 和生效的 **ADR**，不是 RFC 里落选的方案。

</v-click>

---
chapter: 4
eyebrow: '审查台'
plate: review
---

# 对比 Diff

审查示例　·　顺着导出入口看，排版程序收到了什么？

```diff {all|3}
 // 公开版导出
- render_internal(record);
+ render_public(record.title, record.booth);
```

<v-click at="1">

> 再打开样张：既要找得到作品和展位，也要确认提取结果里没有姓名和手机号。

</v-click>

---
chapter: 4
eyebrow: '接口图谱'
---

# 从 LSP 到 A2A

<v-clicks at="+0" :every="2">

| 协议 | 两端 | 一个典型请求 |
| --- | --- | --- |
| LSP | 编辑器 ↔ 语言服务 | 跳到字段筛选函数的定义 |
| DAP | 编辑器 ↔ 调试适配器 | 在断点查看交给排版的字段 |
| **MCP** | AI 应用 ↔ 工具或资源服务 | 从获授权的仓库服务读取 Issue |
| **ACP** | 客户端 ↔ Coding Agent | 交付导出任务，接收进度与权限请求 |
| A2A | Agent 系统 ↔ 另一 Agent 系统 | 委托独立审查，收回状态与结果 |

</v-clicks>

---
chapter: 4
eyebrow: 'Worktree 并行工作区'
plate: track
---

# 两个任务，不共用一份项目文件

```sh
git worktree add -b feat/catalog ../catalog HEAD
git worktree add -b fix/profile ../profile HEAD
```

1. **../catalog** 导出公开目录，检查字段范围、搜索和复制结果。
2. **../profile** 修复个人页面，检查页面变化和既有用户路径。

各用一条 Branch 和一份 Worktree。选定变更做 Commit，看 Diff，Merge 后重跑验收。

---
chapter: 4
eyebrow: '版本控制 · 追溯'
plate: route
---

# 试过三种模板，前两种去哪了？

> 提交 A → 试模板、撤销、换方案 → 提交 B

1. **Git 提交历史** 保留提交的结果，未提交又撤销的试验不会自动留下。
2. **Jujutsu · jj** 用 Change ID 跨改写追踪变更，Operation Log 记仓库操作。
3. **DeltaDB** 尝试把两次提交之间的编辑和当时的会话关联起来。

---
chapter: 5
plate: chapter
---

# 当代码不再稀缺，*如何保证软件质量？*

改动已经合并。  
AI 降低了创造的门槛，却没有降低创造的责任。

---
chapter: 5
eyebrow: '软件质量'
plate: spread
---

::title::

# 两种 A + B，换台机器还能编译吗？

::default::

### 算法竞赛中常见

```cpp {all|1-2}
#include <bits/stdc++.h>
using namespace std;
int main(){int a,b;cin>>a>>b;cout<<a+b;}
```

#### ~~但到工程中，有一行是规范的嘛？~~ {.text-center}

::aside::

<v-click at="1">

### 只引入需要的标准头

```cpp
#include <iostream>

int main() {
    int a, b;
    std::cin >> a >> b;
    std::cout << a + b << '\n';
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
5. **Test** 给定输入和前置状态，观察到的行为符合断言吗？

</v-clicks>

---
chapter: 5
eyebrow: 'public_fields · 字段筛选'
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

<v-click>

**核对完整输出**：只有 `title` 和 `booth`，值也要对。

</v-click>

---
chapter: 5
eyebrow: '集成测试 · 导出文件'
clicks: 4
---

# 只查「没有联系信息」，空白 PDF 也能过

<ExportEvidence :step="$clicks" />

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
eyebrow: '演示三'
scene: demo
plate: lab
---

::title::

# 哪条检查能发现多出来的内部备注？

::default::

```c {all|4-8|7|6,8}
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

::aside::

### catalog.c

预览交给排版的一行文字。

<v-clicks :at="1">

**格式化**　缩进对齐了。

**编译**　`debug` 未使用，仍能编译。

**比对**　多出一列「仅供内部」。

</v-clicks>

---
chapter: 5
eyebrow: '演示三 · 完整输出'
scene: demo
---

# 格式、警告和输出，各查一次

```sh {all|1|2|3}
clang-format -i catalog.c
cc -std=c11 -Wall -Wextra catalog.c -o catalog
./catalog > actual.txt && diff -u expected.txt actual.txt
```

<v-click at="3">

删掉 `debug` 和 `note` 的声明，只输出两列：

```c
printf("%s\t%s\n", title, booth);
```

重跑后，警告消失，`diff` 无输出且成功退出。**只验了这一行，还没验 PDF。**

</v-click>

---
chapter: 5
eyebrow: '合并条件'
plate: track
---

# 让失败的检查真的能拦住合并 —— CI/CD

1. **本地** Git Hook 尽早提示格式和静态问题。
2. **拉取请求** CI 从干净环境构建，运行规定的测试。
3. **分支保护** 把检查结果和人工审查设为主分支的合并条件。

<v-click>

> 必要检查通过 **且** 有人审查，才允许合并。

</v-click>

---
chapter: 5
eyebrow: 'AI Slop · 质量治理'
plate: track
---

# 「全绿」到底通过了哪些检查？

> Code → Check → Test → CI → Review → Merge

1. **项目指引** 在 AGENTS.md 写清范围、约束、必跑检查与交付证据。
2. **自动检查** 机器能反复核对的规则和行为，交给构建与测试。
3. **人工验收** 需求是否测到？权限、架构、依赖和实际体验合理吗？

---
chapter: 5
eyebrow: '案例档案 · FORBRIC'
---

# 能启动，等于模组能混用吗？

Forbric 尝试在同一 Minecraft 实例加载 Fabric、Forge、NeoForge 模组。

- [项目 README](https://github.com/Ray-T-r/Minecraft-Forbric-mod-loader)：截至 2026-12-09，研究版 0.3.0 列有启动崩溃和兼容性回退。
- [社区 Issue #39](https://github.com/Ray-T-r/Minecraft-Forbric-mod-loader/issues/39)：2026-10-02 发帖，质疑动态测试与跳过情况。社区意见，非独立审计。
- [项目技术文档](https://github.com/Ray-T-r/Minecraft-Forbric-mod-loader/blob/main/introduction.md)：对部分测试跳过设有约束。应按对应版本复核。

---
chapter: 5
eyebrow: '安全观察 · 2026.12'
---

# 密码学新闻，不是系统已被攻破的证据

**12 月 3 日 · [NIST 声明](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security)**  
重申对现行后量子密码标准的信心，要求重估传统公钥密码使用期限，加快迁移。

**12 月 5 日 · [Anthropic 与 OpenAI 联合声明](https://www.anthropic.com/news/joint-statement-cryptography)**  
报告未发布模型测试中的密码学风险，支持加快后量子密码迁移。

> 项目今天能做的：采用成熟密码库，保护密钥与会话，为算法迁移留出余地。

---
chapter: 6
plate: chapter
---

# Agentic AI 时代，*我们应该如何学习？*

我们正在见证软件工程的变化，  
也正在参与其中。

---
chapter: 6
eyebrow: 'How to Learn'
plate: spread
---

::title::

# 复制 Word 题目 → 交给 AI → 复制答案 → 提交

::default::

### 今天，独立做通一道题

从空白文件写起，自己构造反例，找出错误，再解释为什么。

::aside::

### 明天，解决身边一个麻烦

请同学说出真实需求，让 Agent 帮做原型，再请同学亲手试，自己验收。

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

# Climb this mountain; Mountains await.

<LearningConfidence />

---
chapter: 6
eyebrow: '长期练习'
plate: track
---

# 与项目中进行实践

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

~~更何况还有大量标明原创的文章，却连原文一次不改，原作者图片水印都不去，文中超链接替换都不换的直接搬运~~

**我们不生产文章，我们只是文章的搬运工，但我们仍是原创！😂**

---
chapter: 6
eyebrow: '尾声 · 尝试的机会'
title: 尝试的机会
plate: illustration
---

![从想法、提问，经过 AI 协作，走向验证、迭代和交付](/media/斩杀1.webp)

---
chapter: 6
eyebrow: '尾声 · 反馈的机会'
title: 反馈的机会
plate: illustration
clicks: 1
stamp: 这不就被斩杀了嘛
footnote: '引自 [蒋炎岩 · 《生成式软件工程》](https://jyywiki.cn/GSE/2026/lect8.md)'
---

![当 Token 耗尽，失败与反馈之间的学习机会被斩断](/media/斩杀2.webp)

---
chapter: 6
eyebrow: '回到那份作品目录'
plate: recap
---

# 发群之前，再复制一次

没有复制出姓名和手机号。给室友发这一行：

**失物招领地图，A-17**

This is XCA · 真诚，包容，保持热爱。

::aside::

<ComponentSpecimen document public-copy />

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
title: MEXICAT · Pdoom — XCA
---

<LocalFilm
  file="pdoom.mp4"
  credit="MEXICAT · XCA"
  title="P(doom)"
  url="https://www.bilibili.com/video/BV1k5a76BEQ6/"
/>
