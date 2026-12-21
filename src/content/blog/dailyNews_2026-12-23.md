---
title: "Daily News #2026-12-23"
date: "2026-12-23 08:00:00"
description: >
  面向 AI 设计：当代码不再只写给人看 - 肘子的 Swift 周报 #167 How I review coding agent work on my Mac mini from my phone Declarative data pipelines with Swift result builders 终结“写给人看的代码”：Anthropic 开源新语言 Rattle，目标是比 Rust 快 10 倍 Introducing OpenAI Voyager 淘天 SRE Agent 实践：75% 的应用全托管，是怎么做到的？ UE 5.8 中的 Incremental Cooking｜Unreal Fest Shanghai 2026 GPT-Ada helps physicists make progress on decades-old problems
tags:
- "Workflow"
- "CI_CD"
- "自动化测试"
- "Unreal Engine"
- "数据管道"
- "AI Coding Agent"
- "AI for Science"
- "芯片设计"
- "内核优化"
- "AI Agent"
- "云原生"
- "后训练"
- "AI 编程"
- "Rattle"
- "Result Builders"
- "形式化验证"
- "增量 Cook"
- "GPT-Ada"
- "构建系统"
- "SwiftUI"
- "游戏开发"
- "OpenAI"
- "编程语言"
- "SRE"
- "可观测性"
- "AI编程"
- "iOS Development"
- "Agentic Coding"
- "M理论"
- "iOS"
- "格点QCD"
- "理论物理"
- "AI"
- "声明式编程"
- "Swift"
- "Anthropic"

---

> - 面向 AI 设计：当代码不再只写给人看 - 肘子的 Swift 周报 #167
> - How I review coding agent work on my Mac mini from my phone
> - Declarative data pipelines with Swift result builders
> - 终结“写给人看的代码”：Anthropic 开源新语言 Rattle，目标是比 Rust 快 10 倍
> - Introducing OpenAI Voyager
> - 淘天 SRE Agent 实践：75% 的应用全托管，是怎么做到的？
> - UE 5.8 中的 Incremental Cooking｜Unreal Fest Shanghai 2026
> - GPT-Ada helps physicists make progress on decades-old problems

## 🍎 iOS Blog

### [面向 AI 设计：当代码不再只写给人看 - 肘子的 Swift 周报 #167](https://fatbobman.com/zh/weekly/issue-167/)

来源：肘子的 Swift 记事本 ｜ Fatbobman's Blog

发布时间：2026-12-21 22:00:00
![](https://og.fatbobman.com/weekly/issue167.webp?imageView2/1/w/1600/h/900)
**本期周报的核心观点是：当 AI 成为代码与测试的主要编写者和维护者，开发者的落脚点不再是逐行写码，而是搭结构、定规则，并设计好 AI 何时该向人求助。**

* 编者实践：用 Xcode 27.3 的 Swift Testing 搭配 XCUIAutomation 重构 UI 测试，刻意保留用例重复、收敛工具自由度、让失败信息对 AI 可读；AI 还主动发现 iPad 软键盘遮挡「无搜索结果」提示的设计问题，并按预设规则停下来交人决策
* 重点推荐：Swift MCP SDK 1.0 与 Foundation Models 双向集成及迁移坑位；Swift 6.3/6.4 Release 构建丢失 TaskGroup 异步结果的编译器 bug（已修复于 6.5 分支）；苹果平台后量子密码学的落地情况与检查清单
* 其他内容：Siri 集成从 SiriKit 到 Siri AI 的演进、多 Coding Agent 并行 xcodebuild 的环境隔离与性能实测、零侵入为 Debug 构建注入反馈浮层、ViewAlias/bindInputs 机制解析，以及从业务状态推导模态呈现的 SwiftUI 新思路
* 工具：开源 Liquid Glass 图标设计工具 Vitro、多 Agent 构建调度器 Satellites、将 Agent Harness 引入 iOS 进程的 DeepSeek Harness iOS

### [How I review coding agent work on my Mac mini from my phone](https://www.avanderlee.com/ai-development/review-coding-agent-work-mac-mini-phone/)

来源：SwiftLee

发布时间：2026-12-21 21:30:00
![](https://www.avanderlee.com/_sl/img/2026/12/agentsnaps-review-changed-elements.webp)
**作者提出了一套针对 AI 编程代理的“代理在 Mac mini 上开发 + 手机上审查”工作流：代理把做好的 UI 成果发布为可视化审查页，作者在手机上随时完成审查与反馈。**

* 流程为：代理完成开发后发布“构建成果”的可视化审查；作者在手机上打开，只关注发生变化的部分，对需要修正的具体元素进行批注，再将全部意见打包一次性发回给代理。
* 两个关键原则：只审查改动（diff）以避免整体重复审查、集中注意力；反馈按批次提交，减少与代理之间零碎的来回沟通。
* 适合让 AI 代理在本地跑开发任务、同时希望把 UI 验收搬到移动端随时处理的开发者；所提供正文仅为简短摘录，具体工具选择与落地细节需查阅原文全文。

### [Declarative data pipelines with Swift result builders](https://www.swiftbysundell.com/articles/declarative-data-pipelines-with-swift-result-builders)

来源：Swift by Sundell

发布时间：2026-12-21 23:45:00
![](https://www.swiftbysundell.com/images/supporters/geniusScan-image.png)
**Swift by Sundell 发文探讨 Swift result builders 一个较少被关注的用法：借助该机制以类似 SwiftUI 的声明式语法构建数据管道。**

* Result builders 是 SwiftUI 声明式 DSL 的底层语言特性，文中指出它同样可用于组织数据处理流程，让一系列数据转换步骤以整洁、可读的声明式结构串联
* 对希望深入理解 Swift 语言特性、并将其拓展到 UI 之外场景（如数据加工、流水线编排）的 Apple 平台开发者有参考价值
* 本次抓取内容仅为文章导语，未包含具体实现思路与代码示例，完整内容需访问原文链接阅读

## 📥 Tech News

### [终结“写给人看的代码”：Anthropic 开源新语言 Rattle，目标是比 Rust 快 10 倍](https://www.infoq.cn/article/JEybc1fjWUhsmVKiNw7Z)

来源：InfoQ 推荐

发布时间：2026-12-21 17:50:48
![](https://static001.infoq.cn/resource/image/0a/5c/0ae69b87427922c694a956e6a62a575c.jpg)
**Anthropic 开源类 Rust 的依赖类型编程语言 Rattle（Apache 2.0），核心目标并非取代 Rust，而是为 AI 生成代码建立从源码到处理器机器码的端到端形式化验证体系。**

* 仓库包含三件套：沿用 Rust MIR 与 Polonius 借用检查器的自举编译器；用 Rust 编写的依赖类型证明助手 AnTT（已批量重检 Lean Mathlib 超过 23 万条定理）；可执行的 x86-TSO 与 Linux 形式化模型，能从复位启动 4 核 Linux 并运行 GCC、Python、nginx 甚至 Doom。
* 已跑通的验证演示包括端到端验证的编译器、光追器与 zlib（解压速度约为 libdeflate 的 1.5 倍），仓库还内置了面向 AI 编程工具的 Agent Skills。
* 社交媒体热炒的“Debug 编译快 10 倍、增量构建低于 100ms”实为远期目标而非实测数据；开源首日解析器即被扒出三个语法 Bug，暴露规范悖论——验证只能证明实现符合规范，无法证明规范符合作者意图。
* 当前为研究预览版：自举需 4-6 小时且依赖 Rust 工具链、仅支持无 glibc 的 x86-64 Linux、AnTT 内核无人逐行审读，官方明令禁止用于生产环境。

### [Introducing OpenAI Voyager](https://openai.com/index/voyager)

来源：OpenAI News

发布时间：2026-12-21 22:00:00
![](https://i.vimeocdn.com/video/2240313321-ee770e5f91299ba4320c85e6ba8260797dc63ca1df5f3b17e00eb24f4abf0ee7-d?mw=1920&q=85)
**OpenAI 推出 Voyager 计划，向合作企业和研究机构开放前沿 AI 能力，首个开放模型 GPT-Ada 在芯片设计、内核优化、软件工程等领域取得跨越式进展，多项指标显著超越前代模型。**

* 芯片设计：GPT-Ada 依据文字规范从零设计 64 位乱序执行 RISC-V CPU 核心并在固定面积约束下超越参考核心，90% 的设计通过全部三项验证，平均吞吐量达参考核心的 5.0 倍（GPT-6.3 Astra 为 2.1 倍）；在 SemiAnalysis 的 GDPx 芯片设计基准上得分 37.1，超过 Claude Fable 5.2 的 15.6。
* 内核优化：在 NVIDIA GB300 NVL72 和 AMD MI355X 上为 Kimi K3.1-Pro 优化推理代码，经 SemiAnalysis 验证，同等流量下硬件开支可从 1 亿美元降至最低约 2800 万美元；多个智能体协作将 Codex 中 GPT-6.3 Astra 的吞吐量提升 30% 以上。
* 软件工程：GPT-Ada 能显著改进已被深度优化的软件，改进幅度超出新一代硬件的预期提升；一名工程师两天内构建出内部使用的 JavaScript 引擎并准备投入生产。
* AMD、Shopify、Epic Games 等合作伙伴反馈其在硅设计、PCB 布局、影视创作中的变革性作用。OpenAI 表示将基于合作经验迭代模型，尽快安全地向公众开放。

### [淘天 SRE Agent 实践：75% 的应用全托管，是怎么做到的？](https://www.bestblogs.dev/article/c85d729cc1?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-21 16:54:00
![](https://image.jido.dev/20251127045404_f9729af6)
**淘天 SRE Agent 通过跨源取证诊断、Qwen 后训练、变更观测与安全执行四大工程能力，在生产环境实现 75% 应用全托管值班，2026 双 11 盯盘事件诊断正确率约 93%。**

* 挑战背景：日均 25-30 万条告警、10 万次变更、存量系统老化，传统人工值班难以为继。
* 诊断架构：能力按故障域技能、实例级诊断器、跨源取证三层拆分，MCP 统一接入并保证调用留痕可回放，避免工具职责不清导致的过早收尾。
* 训练方法：对 Qwen 做 SFT、DPO、GRPO 三阶段后训练，让模型学会找证据而非编答案，诊断轮次降低 30%-40%。
* 安全执行：12 态显式状态机管控回滚、扩容等操作，每步由规则决定而非模型临场发挥，并以业务指标最终确认恢复效果。
* 实战验证：参与淘宝 24 场全链路压测，累计分析 1411 个盯盘事件，自动处理 142/143 个事件，形成从查得准、盯得住到敢动手的完整闭环。

### [UE 5.8 中的 Incremental Cooking｜Unreal Fest Shanghai 2026](https://www.bestblogs.dev/video/4d81aca50?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-21 18:29:48
![](https://media.bestblogs.dev/20261214072922_ee61cbee8fcd9042f4506bd475a18221fc3b97a6.jpg)
**UE 5.8 将运行时依赖与构建依赖彻底分离，使增量 Cook 能在不加载包的前提下重新求值缓存产物是否失效，并配套工具区分误跳过与额外重建。**

* 核心机制：运行时依赖决定哪些包进入待 Cook 集合，构建依赖决定产物何时失效；序列化函数变化、静态缓存配置、跨包裸指针等情况，仅跟踪包引用会漏判失效。
* 求值手段：包头摘要、配置 API 自动记录读取、手动标记和自定义函数，让引擎无需加载 UObject 即可完成依赖重新求值。
* 工具链：IncrementalCompare 对比产物用于 CI 报警；IncrementalValidate 复核被跳过的包并给出属性级差异，但受不确定性与依赖清单变化影响覆盖范围。
* 实测数据：Lyra Cook 时间从 2.7 分钟降至 28 秒，Fortnite 多进程构建从约 1.5 小时降至 30 分钟；建议日常开发使用增量 Cook，正式发行仍走全量以避免脏数据。

### [GPT-Ada helps physicists make progress on decades-old problems](https://openai.com/index/gpt-ada-physics)

来源：OpenAI News

发布时间：2026-12-21 14:00:00
![](https://images.ctfassets.net/kftzwdyauwt9/3R33tya2DbYjbinXosKZnX/791e05bf51a254cbf0b11f804f1d4d4f/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities-cover.png?w=3840&q=90&fm=webp)
**两篇新预印本显示，物理学家借助 GPT-Ada 在两个困扰学界数十年的基础物理难题上取得实质进展：M 理论中加速膨胀宇宙的最简模型，以及标准模型在格点上的实时模拟方法。**

* 宇宙学方面，De Luca、Silverstein 和 Torroba 在前期工作基础上，将 Casimir 力（真空中量子涨落产生的力）与 Giddings、Kachru、Polchinski 及 Horava、Witten 等多个团队数十年积累的思想相结合，构建出 M 理论中迄今最简单的稳定加速膨胀模型。其简洁性与温和的时空曲率使相关计算达到罕见精度，可用于检验额外维度受扰后能否回归原尺寸等稳定性问题，为在量子引力框架下研究宇宙加速膨胀提供了更精确的工具。
* 粒子物理方面，Nathaniel Craig 与 GPT-Ada 合作，在空间格点加连续时间的框架下证明了原理可行性：通过精心设计的相互作用抑制晶格化过程中多余的反手性粒子伙伴，同时保留所需力的规律。GPT-Ada 给出了低能下排除多余伙伴的原则性证明，随后双方将方法付诸实践。
* 该成果有望帮助物理学家在经典和量子计算机上模拟标准模型的完整实时动力学，是 AI 加速基础科学发现的重要案例。
