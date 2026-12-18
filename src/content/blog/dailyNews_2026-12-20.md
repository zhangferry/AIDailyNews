---
title: "Daily News #2026-12-20"
date: "2026-12-20 08:00:00"
description: >
  How we built Intelligent UI in ChatGPT Introducing GPT-Live-1.2 with full-duplex video 49.43 分登顶 BIRD-Interact：openJiuwen DataSwarm 如何让 AI 读懂企业数据 技术与人文的冲突，实质是技术与技术之争｜评吴国盛《技术哲学讲演录》 ChatCut 住进微信里
tags:
- "AI"
- "微信生态"
- "评测基准"
- "多模态"
- "内容创作"
- "Text-to-SQL"
- "技术哲学"
- "实时视频"
- "数据分析"
- "LLM 工程化"
- "前端架构"
- "UI 生成"
- "技术伦理"
- "数据智能体"
- "OpenAI"
- "思想评论"
- "ChatGPT"
- "语音模型"
- "全双工"
- "AI Agent"
- "视频剪辑"

---

> - How we built Intelligent UI in ChatGPT
> - Introducing GPT-Live-1.2 with full-duplex video
> - 49.43 分登顶 BIRD-Interact：openJiuwen DataSwarm 如何让 AI 读懂企业数据
> - 技术与人文的冲突，实质是技术与技术之争｜评吴国盛《技术哲学讲演录》
> - ChatCut 住进微信里

## 📥 Tech News

### [How we built Intelligent UI in ChatGPT](https://openai.com/index/how-we-built-intelligent-ui)

来源：OpenAI News

发布时间：2026-12-18 16:00:00
![](https://cdn.openai.com/gpt-6/intelligent-ui/watch-sunset-0d4ab09c35b5/36.jpg)
**OpenAI 深度复盘了 ChatGPT 智能界面（Intelligent UI）的构建过程：为突破 Markdown 纯文本响应的局限，团队先后尝试内联 HTML 与预置答案卡片两条路线均不满意，最终选择让模型用 JSX 语法组合底层原语组件并编写 JavaScript 交互的新响应格式，为此构建了新的服务端编译器、客户端运行时和平台原生渲染器，是 ChatGPT 上线以来响应系统最大规模的更新之一。**

* Markdown 的优势是省 token、可流式渐进渲染且预训练数据中大量存在，但只能输出文本和表格等基础格式，限制了模型能力的表达
* 内联 HTML 生成太慢（描述布局样式行为需大量 token），移动端需 WebView 渲染导致性能问题与体验割裂；预置答案卡片快而精致，但用户请求稍有变化就失效，无法穷举构建，例如天气卡无法并排对比两个城市
* 新格式让模型使用类似 div/span 的自研底层组件（box、text 等）组合任意界面，交互采用 React 式的状态、绑定与回调；组件粒度是关键设计权衡——足够底层才能组合出未预见的界面，足够抽象才不必每次重建完整 UI 系统
* 目标是同时获得 HTML 的表达范围、答案卡片的精致原生质感以及日常聊天的响应速度，适合关注前端架构与 LLM 产品工程化的读者深入研读

### [Introducing GPT-Live-1.2 with full-duplex video](https://openai.com/index/introducing-gpt-live-1-2)

来源：OpenAI News

发布时间：2026-12-18 16:00:00
![](https://images.ctfassets.net/kftzwdyauwt9/33PMzwxcS4kNQxyaUA4jJD/076ee1da8158351851dbe8fa017a4fa4/full-duplex-video-native-poster.svg?w=3840&q=50)
**OpenAI 发布 GPT-Live-1.2，将 GPT-Live-1 引入的全双工音频架构扩展到视频，使模型能同时听、说、看并保持自然对话节奏，现已成为 ChatGPT 付费用户的默认语音模型，并面向开发者开放 API。**

* 全双工视频架构下，模型持续处理摄像头或共享屏幕传来的语音与视频帧，同时决定何时发言或将复杂推理委派给前沿模型，适用于分步指导、实时纠错反馈与旅行翻译等场景
* 评测结果：在 5 个视频基准中的 4 个、5 个语音基准中的 4 个上持平或优于其他模型；抗噪能力提升，能在嘈杂环境中区分说话者并判断自己何时被提及
* 新增 15 种语音使 ChatGPT 总数达 41 种、覆盖 11 种语言；API 新增 10 种语音达 40 种，并提供 speech_eagerness 参数调节模型响应的急迫程度
* 无障碍价值突出：Be My Eyes 已在测试中帮助视障用户获得实时环境指引；已知局限包括可能漏掉快速动作、误读小字号文字或误报用户已完成实际跳过的步骤

### [49.43 分登顶 BIRD-Interact：openJiuwen DataSwarm 如何让 AI 读懂企业数据](https://www.infoq.cn/article/9l0UJw58NipkLM7vjAMU)

来源：InfoQ 推荐

发布时间：2026-12-18 14:31:16
![](https://static001.infoq.cn/resource/image/29/4a/29d1ec8116b818a9c2afaf8ee6db0f4a.png)
**openJiuwen DataSwarm 以 49.43 分登顶 BIRD-Interact 交互式数据库评测综合榜，查询与管理任务得分均列第一，六项统计组合全面领先，标志着数据智能体的竞争正从“能否查到数据”转向“能否理解业务并交付完整数据工作”。**

* BIRD-Interact 由香港大学、Google Cloud 等机构推出并入选 ICLR 2026 Oral，包含 600 项任务（410 项查询、190 项管理），用户会持续追问、补充或改变条件；执行 SQL、提问、提交答案分别消耗 1、2、3 枚虚拟币，模拟真实效率约束
* 评测核心难点包括读懂数据库（如订单关联退款导致金额翻倍的隐蔽错误）、确认业务口径（实付与退款后净额会改变排名结论）、以及在连续追问中继承有效条件并判断哪些数据必须重算
* DataSwarm 将业务文档中的术语、指标、规则绑定到数据库字段与计算过程形成语义层：已确认指标按固定定义生成 SQL 并记录版本与数据来源；完整流程覆盖意图识别、任务规划、执行、归因、校验与报告生成，证据不足时仅标记为假设
* 首题成功率 55.83%，高出第二名 7 个百分点；消融实验显示接入语义层显著提升数值准确率，但实验数据集未开源，具体数值未公开

### [技术与人文的冲突，实质是技术与技术之争｜评吴国盛《技术哲学讲演录》](https://www.bestblogs.dev/article/a3a47ae44b?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-18 10:15:22
![](https://media.bestblogs.dev/20261218024755_0c9376f.jpeg)
**文章评析吴国盛《技术哲学讲演录》，提出技术与人文的冲突实质是技术与技术之争，加速主义与AI对齐派共享了同一种单一化的技术观。**

* 技术具有「三重根」——身体技术、社会技术、工具技术，任何工具要发挥作用，必须有身体范式与社会范式的同步更新；AI若脱离人类身体与社会的联结，将造成技术脱节与社会动荡
* 加速主义者以能源利用率等单一指标衡量文明等级，属于典型的单向度思维；对齐派则以狭隘人性观要求AI对齐，忽视了人类价值观本身存在的分歧
* 现代技术的单向化发展使手段沦为目的，效率至上的技术治理主义将人「人力资源化」，加剧了马克思所批判的异化问题
* 作者提出三个应对方向：探究技术的政治倾向、回归艺术运用技术、发展多样化的身体感受，以「不变应万变」迎接AI时代的新秩序

### [ChatCut 住进微信里](https://www.bestblogs.dev/article/7a847ac790?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-18 10:08:00
![](https://image.jido.dev/20251127045458_5f2addf4)
**ChatCut推出「内容工厂」，将视频剪辑全流程深度集成进微信，用户通过聊天式交互即可完成素材收集、剪辑、动效包装、配音到发布的闭环，全程无需跳转应用。**

* 实测微信端完成一条视频剪辑约30-40分钟，对比传统剪辑师4-6小时的流程，效率差异显著
* Agent可根据网址自主浏览、搜索并下载素材，从零构建剪辑素材库；内置Skill系统支持「纸质荧光质感」等卡片动效风格，另有TTS配音、AI图像生成、LUT调色与智能美颜
* Memory功能持续记忆创作者的审美偏好、字体选择与具体剪辑要求，后续任务自动套用历史偏好，减少重复交代
* 与Blackmagic、CapCut、Adobe等成熟软件渐进式AI集成路径相比，ChatCut的聊天式协作路线更为激进，代表了剪辑工具向Agent化转型的行业趋势
