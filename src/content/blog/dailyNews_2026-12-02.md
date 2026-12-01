---
title: "Daily News #2026-12-02"
date: "2026-12-02 08:00:00"
description: >
  我的代码我做主 - 肘子的 Swift 周报 #164 The power and limitations of using Swift statements as expressions 在 Qwen 的半年研究：走向模型原生的视觉 Token 压缩 GitHub 能流畅打开百万行 PR 了，但人类审查 200 行就开始掉质量 详解 COINS 和 BIS 算力新规：遏制中国前沿科技的三连招 Netomi 基于 OpenAI 前沿模型推出 ADX Studio，为企业解锁智能体式 Web 体验
tags:
- "周报"
- "半导体"
- "AI 政策"
- "AI Agent"
- "智能体架构"
- "前端性能"
- "表达式"
- "GitHub"
- "视觉语言模型"
- "合规"
- "语言特性"
- "推理优化"
- "科技地缘政治"
- "macOS"
- "数字体验"
- "代码风格"
- "多模态"
- "虚拟化"
- "Swift"
- "OpenAI"
- "Qwen"
- "代码审查"
- "AI 编程"
- "出口管制"
- "实时推理"
- "iOS"
- "React"
- "Token 压缩"

---

> - 我的代码我做主 - 肘子的 Swift 周报 #164
> - The power and limitations of using Swift statements as expressions
> - 在 Qwen 的半年研究：走向模型原生的视觉 Token 压缩
> - GitHub 能流畅打开百万行 PR 了，但人类审查 200 行就开始掉质量
> - 详解 COINS 和 BIS 算力新规：遏制中国前沿科技的三连招
> - Netomi 基于 OpenAI 前沿模型推出 ADX Studio，为企业解锁智能体式 Web 体验

## 🍎 iOS Blog

### [我的代码我做主 - 肘子的 Swift 周报 #164](https://fatbobman.com/zh/weekly/issue-164/)

来源：肘子的 Swift 记事本 ｜ Fatbobman's Blog

发布时间：2026-11-30 22:00:00
![](https://og.fatbobman.com/weekly/issue164.webp?imageView2/1/w/1600)
**本期周报以「我的代码我做主」为主题，探讨 AI 辅助开发时代开发者如何保留对代码的掌控，并推荐多篇高质量 Swift 技术文章与开源工具。**

* 编辑评述指出，当 AI Agent 编写代码成为常态，开发者可将自己写过的文章、开发的第三方库或曾深入推荐的内容直接交给 AI 作为参考，让个人风格与技术判断融入 AI 生成的代码，重新建立对项目的实感；未来的技术写作受众将不仅是人，还包括 AI。
* 推荐文章包括：ActorRPC 基于 Embedded Swift 与 Distributed Actors 实现类型安全的全栈 RPC，类似 tRPC 的开发体验；一个因非逃逸闭包中多余的 [weak self] 在 Swift 6.4.2 Release 优化下触发编译器误编译的深度排查案例；中国高中生开发者将开源 macOS 截图应用做到闲置零唤醒、26 MB 内存，并把 Core ML OCR 峰值内存从约 1.5 GB 降至 363 MB 的性能优化实践。
* 工具部分收录 swift-rrule（iCalendar 重复规则解析）、通过 MCP 向 AI 开放应用调试能力的 Flocon、在 ARM64 Linux 上以 microVM 运行 Darwin 环境的 Kido，以及借助 AI 三天完成 Rust 图形框架核心能力移植的 SAGA。
* 适合 Swift/macOS 开发者，尤其关注性能优化、编译器问题与 AI 协作工作流的读者。

### [The power and limitations of using Swift statements as expressions](https://www.swiftbysundell.com/articles/swift-statements-as-expressions)

来源：Swift by Sundell

发布时间：2026-12-01 00:00:00
![](https://www.swiftbysundell.com/images/supporters/geniusScan-image.png)
**文章围绕 Swift 中 if 与 switch 语句作为表达式（expression）使用这一语言特性，讨论其能力边界与适用场景。**

* 核心内容分两个层面：一是这种写法“能做什么、不能做什么”，即 if/switch 以表达式形式使用时的能力与限制；二是这种语法在哪些具体情境下真正有用
* 该话题属于 Swift 语言特性与代码风格范畴，对希望利用语言特性写出更简洁代码的 Swift 开发者具有参考价值
* 编辑说明：本次抓取仅获得文章导语，未包含正文全文，以上为基于导语的话题归纳，具体代码示例与深度分析请以原文为准

## 📥 Tech News

### [在 Qwen 的半年研究：走向模型原生的视觉 Token 压缩](https://www.bestblogs.dev/article/ae2f8db036?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-01 00:00:00
![](https://media.bestblogs.dev/20260801222332_04b96cd.jpeg)
**VisionWeave 框架通过自蒸馏将视觉 Token 压缩从训练后技巧推进为模型原生能力，在 Qwen3.8-27B 上平均节省 43.0% 视觉 token 并保留 98.9% 原生性能，显著优于固定 50% 压缩预算的 token pruning 基线（仅保留 88% 性能）。**

* 核心设计基于视觉输入的信息密度实现动态压缩：同一图片在不同分辨率下压缩比自适应变化，分辨率越高压缩率越高；在真实 QA、文档/图表 QA、Grounding、幻觉检测、视频 OCR、长视频理解等任务上均保持稳定性能
* 推理效率实测（SGLang）：吞吐提升 2.3 倍，首 Token 延迟降低 54.4%，逐 Token 延迟降低 60.6%
* 压缩本质是不同粒度表征的动态组合，页表管理、chunked prefill、CUDA graph 等现有 serving 机制可原样复用
* 作者认为该方案在预训练规模上具备潜力，可为多模态 Agentic 应用提供高效的视觉理解基础

### [GitHub 能流畅打开百万行 PR 了，但人类审查 200 行就开始掉质量](https://www.infoq.cn/article/2lD2HAAcxyIiD3tkx6KI)

来源：InfoQ 推荐

发布时间：2026-12-01 11:00:00
![](https://static001.infoq.cn/resource/image/04/eb/04200981a3ab6fee21b86e8d4960b2eb.jpeg)
**GitHub 工程团队重构了 Copilot 应用的 Diff 界面，可流畅打开含 2200 个文件、超 100 万行变更和 400 多条行内评论的 PR；核心思路是把确定高度与动态高度的内容拆成独立区域分别虚拟化。**

* 布局公式为“总高度 = 确定代码高度 + Σ 动态区块有效高度 + 滚动留白”：代码行高度固定、可预计算；评论等动态区块按身份（文件/行/侧）标识并用指纹跟踪状态，浏览器空闲时批量测量视口前后约 2400 像素内的内容。
* 团队早期为每个区块配置 ResizeObserver 直接写回高度，形成随挂载数量增长的反馈循环；最终改为仅标记待重测，只有展开 <details> 或回复编辑器时才做帧同步处理，避免界面与用户滚动争位。
* 防御体系上，界面内置结构化探针检查不变量，CI 中以合成巨型 PR 作为性能预算，自动化程序驱动真实应用做冷/热启动测试，供智能体读取日志发现性能回退。
* 此前每行 Diff 约渲染 8 个 React 组件、10 个 DOM 元素，现已减半；而 Microsoft 研究显示 PR 超过约 200 行后人类审查质量急剧下降——瓶颈已从写代码转移到审查代码。

### [详解 COINS 和 BIS 算力新规：遏制中国前沿科技的三连招](https://www.bestblogs.dev/article/cbd76edfea?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-11-30 23:27:00
![](https://media.bestblogs.dev/20261129103117_96b21d0.jpeg)
**美国财政部 COINS 实施细则与商务部 BIS 算力新规形成“管钱、管算力、管代工”的全链条遏制，中国 AI、物理 AI 及半导体企业的融资与算力获取面临系统性收紧。**

* COINS 大幅扩大受限投资范围且不设最低算力门槛：AI Agent、Harness 系统、物理 AI 及生物科技均纳入监管，仅做智能体框架或后训练的企业也可能受限，导致美国机构不敢投疑似受限项目
* BIS 新规规定向中国等 D:5 国家客户提供远程算力超过 1200 万 aggregate TPP 需单独申请许可，并对 16/14 纳米及 FinFET 工艺代工实行先假管制后放行，90 天缓冲期内需重新申请许可
* 企业应对：提前布局出口管制分类与合规架构（如从 VIE 改为 JV 结构）；投资人需关注技术主体地、团队位置及国资渠道，国产替代需求更加确定
* 出海企业需评估核心技术是否涉及出口管制，规避技术跨洋转移风险，同时遵循中国对外资技术输出的监管要求

### [Netomi 基于 OpenAI 前沿模型推出 ADX Studio，为企业解锁智能体式 Web 体验](https://openai.com/business/customer-stories/netomi-2026)

来源：OpenAI News

发布时间：2026-11-30 16:00:00
![](https://images.ctfassets.net/kftzwdyauwt9/7iOVHxyFPDjoiis8ttmEaU/d58e2c508fb4c5fa20c253fa912651ef/netomi-texture-b-art-card.png?w=3840&q=90&fm=webp)
**Netomi 基于 OpenAI 前沿模型推出 Agentic Digital Experience（ADX）Studio，将企业网站与 App 变成由 AI 实时塑造的“数字世界”，取代预先设计好的固定客户旅程。**

* 三项核心突破：流式智能体架构跳出回合制对话的线性模式，持续追踪页面元素的布局与交互，实时联动调整内容、优惠与排版；图结构世界模型将产品、内容、政策等建模为数百万节点、数千万连接；预置推理在访客到达前预先推演品牌知识并缓存，访问时只对变化部分做实时推理，以满足 Web 场景的延迟与成本约束。
* 产品能力：micro-elicits 内联对话元素收集显式反馈；多目标优化权衡促销的复购收益与退货风险；Cortex 接口支持团队用自然语言查询与调整；Experience Simulator 用合成受众做上线前测试。
* 集成 GPT-Live 支持站内语音交流，Intelligent UI 渲染页内可交互元素。
* 定位类比 Waymo：先绘制品牌数字地图再迎接访客。作为 OpenAI 官方客户案例，宣传属性明显且缺少性能数据，但“预计算+增量推理”的架构思路对构建大规模实时智能体系统有参考价值。
