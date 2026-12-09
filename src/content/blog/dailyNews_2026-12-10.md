---
title: "Daily News #2026-12-10"
date: "2026-12-10 08:00:00"
description: >
  2026 具身智能路线大复盘：专访视启未来 CEO 张磊，快慢分层与视觉原生的终局判断 我发起了一场大模型文风整顿运动 "人往后退一点"：在 4000 个应用和数亿行代码之间，AI 如何进化淘宝 OpenAI：用 AI 规模化协调关键漏洞响应——以 .NET 漏洞 NemesIIS 为例 Perplexity：用 Codex 与 Daybreak 构建并保护其 AI 搜索平台
tags:
- "Perplexity"
- "具身智能"
- "世界模型"
- ".NET"
- "数字化转型"
- "AI安全"
- "自然语言处理"
- "AI"
- "AI Agent"
- "软件工程"
- "基准测试"
- "仿真环境"
- "漏洞披露"
- "模型评测"
- "大语言模型"
- "研发效能"
- "计算机视觉"
- "Codex"
- "网络安全"
- "机器人"
- "AI写作"
- "企业级AI"
- "LLM应用"

---

> - 2026 具身智能路线大复盘：专访视启未来 CEO 张磊，快慢分层与视觉原生的终局判断
> - 我发起了一场大模型文风整顿运动
> - "人往后退一点"：在 4000 个应用和数亿行代码之间，AI 如何进化淘宝
> - OpenAI：用 AI 规模化协调关键漏洞响应——以 .NET 漏洞 NemesIIS 为例
> - Perplexity：用 Codex 与 Daybreak 构建并保护其 AI 搜索平台

## 📥 Tech News

### [2026 具身智能路线大复盘：专访视启未来 CEO 张磊，快慢分层与视觉原生的终局判断](https://www.infoq.cn/article/kupGRTduJe8RMW5qizd9)

来源：InfoQ 推荐

发布时间：2026-12-09 08:00:00
![](https://static001.infoq.cn/resource/image/ca/55/cae46ab8a1ba861e26195147fb49be55.png)
**视启未来创始人张磊在两小时深度访谈中系统拆解 2026 年具身智能主流技术路线，核心判断：快慢分层架构（S2 云端慢思考 / S1 端侧高频交互 / S0 运控）已成行业共识，越靠近本体的 S1 越需要并行解码的"视觉原生"架构。**

* 自回归多模态大模型虽打通视觉理解，但受端侧算力与功耗约束，难以胜任 20Hz+ 高频操作闭环；物理世界没有"文本编译器"，Coding Agent 依赖的低试错成本与沙箱兜底在真机上均不成立。
* 为"世界模型"划出红线——不以动作为输入条件就不叫世界模型；区分动作条件世界模型（离线 RL 沙盒）与 WAM（策略模型），视启未来选择"物体级隐空间"路线提升数据效率。
* 提出具身数据金字塔：海量第一视角人手数据预训练，UMI 与仿真数据作为中间层，少量真机遥操数据微调对齐本体。
* 商业上拒绝沦为"定制外包"，锁定垂直场景全栈闭环；预判两三年内行业洗牌，兼具技术护城河与商业闭环者才能留在牌桌。

### [我发起了一场大模型文风整顿运动](https://www.bestblogs.dev/article/9d9667b8d8?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-08 10:00:00
![](https://wx.qlogo.cn/mmhead/GPyw0pGicibl5pRicsas03rMsRfPXWTBvBia1LnTPxHXVZ3wpw4eE24ly4iaw19WGD3I7OGSsu8ibCGKE/0)
**作者基于 520 万字人机对照语料构建中文写作自然度基准，以 22 项量化指标、七大维度对 15 个主流大模型进行文风评测，Gemini 4 Carbon 以 67.4 分居首，并系统揭示了破折号滥用、结论冒号过密、比喻失准等"AI 味"特征。**

* 方法上采用同题同事实配对测试消除选题差异，结合脚本统计、模型语义判断与人工盲读三重手段筛选显著指标；打分向人类平均值看齐、双侧扣分，避免单向约束导致的刷分。
* 各模型病灶各异：Claude Opus 破折号用量是人类数倍，GPT 偏好分号与并列结构，Gemini 4 句长过于均匀，豆包、GLM 等倾向短段落高频小标题。
* "去 AI 味"Skill 与评测基准已开源（GitHub 获 9.5k+ 星）；作者坦承语料规模仍显稀疏、仅覆盖文风自然度单一维度，比喻贴切度量化依旧依赖人工。
* 更深层的观点：文风背后是思考方式，模型缺乏具身经验、依靠语义关联生成隐喻，因此写不出贴切比喻——这被视为通往 AGI 的关键鸿沟。

### ["人往后退一点"：在 4000 个应用和数亿行代码之间，AI 如何进化淘宝](https://www.bestblogs.dev/article/9830ce705a?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-08 13:44:00
![](https://image.jido.dev/20251127045520_f3caed2e)
**淘宝让 AI 深度介入 23 年沉淀的庞大技术体系：通过垂域领域模型内化企业知识、构建"平行淘宝"仿真环境、打造 AI 原生在线研发系统，实现 Agent 主导研发与运维，人则退居意图输入、审核与兜底的位置。**

* 以双十一"免定卡"功能为例，AI 完成了从需求输入、代码编写到测试修复的全链路工作，验证了其在资金、交易、营销等多个技术域复杂场景中的可行性。
* 垂域领域模型将公司知识内化进模型参数，使 Token 消耗降低 55%、响应时间缩短 30%；"平行淘宝"仿真环境复制线上业务，让 AI 在不影响真实用户和资金的前提下测试代码。
* 在线研发系统以任务自主完成率为核心度量：若完整任务的人类被动召回次数少于 5 次，这类任务占比能否达到 90% 是关键目标。
* 运维侧 SRE Agent 可在 1-5 分钟内定位故障根因，远快于人工排查，下一步是故障预测与系统性预防治理。
* 核心判断：AI 落地大企业的瓶颈不在模型是否 SOTA，而在其周围的人类组织与软件基础设施。

### [OpenAI：用 AI 规模化协调关键漏洞响应——以 .NET 漏洞 NemesIIS 为例](https://openai.com/index/vulnerability-response-with-ai)

来源：OpenAI News

发布时间：2026-12-09 02:00:00
![](https://images.ctfassets.net/kftzwdyauwt9/Y0ZjSM8rBgj7Z3F9cncxV/06cf367b11a162c8180823d0bdff0daf/joint-statement-openai-anthropic-cryptography-cover.png?w=3840&q=90&fm=webp)
**OpenAI 阐述如何用 Codex 与前沿模型协调大规模关键漏洞响应，并以 Searchlight Cyber 发现的 .NET 漏洞 NemesIIS 为例，展示 AI 在漏洞影响面分析与临时防护中的价值。**

* NemesIIS 是 Microsoft Exchange Server 与 SharePoint Server 共享软件中的逻辑漏洞链：在受测 Exchange 服务器上可实现未认证远程代码执行（RCE），而在 SharePoint 上需要具备站点内容编辑权限的账户——安全团队需据此区分修复优先级与防护策略
* OpenAI 用 Codex 分析两个产品的二进制文件，并在自有实验环境中独立验证；随后与 Searchlight Cyber 联合上报微软、知会 CISA。微软已发布安全更新，但漏洞影响范围超出 Exchange 与 SharePoint，组织需排查环境中所有受影响 .NET Framework 的安装位置
* 文章预判 AI 将使“重新审视数十年老软件”的漏洞发现成为常态，而攻击者同样会获得这些能力，防御方的时间窗口正在收窄；OpenAI 已扩大 Daybreak 面向可信安全研究者、安全公司与开源维护者的访问，并通过 Patch the Planet 帮助开源项目开发与测试补丁
* 此前已有类似案例：研究者用 OpenAI 模型发现 PHP 关键漏洞，由维护者主导修复并与 Wiz、Cloudflare 等协调响应

### [Perplexity：用 Codex 与 Daybreak 构建并保护其 AI 搜索平台](https://openai.com/business/customer-stories/perplexity-builds-and-secures-codex)

来源：OpenAI News

发布时间：2026-12-08 16:00:00
![](https://images.ctfassets.net/kftzwdyauwt9/6Nl6jE7skz5Ae5kqacPdTm/c8226e2327bcea10b957b6a8dfbb0f14/Sierra-Art-Card-1080.png?w=3840&q=90&fm=webp)
**Perplexity 分享其基于 OpenAI 技术栈构建与保护 AI 产品的实践：GPT-6 Astra/Sol 驱动长周期任务，Codex 承接更多软件开发生命周期环节，Daybreak 用于跨系统安全审查。**

* 其代理平台 Computer 协调多模型完成从写软件到写文档的复杂长程任务，用户可自选模型或让系统按任务难度自动匹配；团队看好 GPT-6.1 Sol 的性能与成本表现，并在金融、法律等延迟敏感场景采用 Ultrafast 模式
* 工程团队将写代码、测试、代码评审及 PR 安全审查逐步交给 Codex，通过远程开发实例集群运行；工程师甚至可在手机或 Slack 中触发任务，由 Codex 直接产出 Pull Request
* 安全团队在产品与基础设施审查中使用 Cyber 模型与 Daybreak 平台，Daybreak 能跨系统“连点成线”，发现单一系统下不易察觉的关联性安全问题
* 本质是 OpenAI 客户案例，带有宣传性质，但对了解头部 AI 公司内部工程流程的落地方式有参考价值
