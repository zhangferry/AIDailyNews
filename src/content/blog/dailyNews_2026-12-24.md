---
title: "Daily News #2026-12-24"
date: "2026-12-24 08:00:00"
description: >
  Tianmu-Video：Agent 与模型协同设计，拓展电商视频生成的质量–成本帕累托前沿 淘宝闪购语义平台·语义模型实践：语义层的骨架及 AI 取数的基石 An update on OpenAI's approach to safety cases The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra
tags:
- "AI 取数"
- "强化学习"
- "AI Agent"
- "OpenAI"
- "语义层"
- "对齐"
- "数据建模"
- "模型治理"
- "模型蒸馏"
- "数据工程"
- "AI安全"
- "指标体系"
- "金融分析"
- "金融科技"
- "ChatGPT"
- "电商"
- "视频生成"

---

> - Tianmu-Video：Agent 与模型协同设计，拓展电商视频生成的质量–成本帕累托前沿
> - 淘宝闪购语义平台·语义模型实践：语义层的骨架及 AI 取数的基石
> - An update on OpenAI's approach to safety cases
> - The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra

## 📥 Tech News

### [Tianmu-Video：Agent 与模型协同设计，拓展电商视频生成的质量–成本帕累托前沿](https://bestblogs.dev/article/e16e0e10e8?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-22 18:32:00
![](https://image.jido.dev/20251127045456_510118ec)
**快手提出 Tianmu-Video 框架，通过 Agent 任务编排与模型领域后训练的协同设计，在500个真实任务上将电商视频生成可用率做到91.8%，自部署算力成本约为通用 SOTA 模型 API 费用的 1/155。**

* 交叉实验显示，单独引入 Agent 编排或领域后训练分别将视频可用率从18%提升至38%和32%，二者协同后达90%，验证了正向交互效应
* 从1500万条直播回放中筛选出300万条、超1万小时电商视频语料，配套专项标注模型 Tianmu-Video-Captioner 保证数据质量
* 引入 Tianmu-Video-Judge 奖励模型实现商品级奖励驱动的在线强化学习，更好对齐人工偏好；PDD 少步蒸馏将主阶段去噪步数从8降至4，整体时延降低15.7%
* 通过共享执行条件构建任务内闭环与跨任务训练闭环，使模型能根据 Agent 实际产生的执行条件动态调整并持续优化

### [淘宝闪购语义平台·语义模型实践：语义层的骨架及 AI 取数的基石](https://bestblogs.dev/article/efa895b663?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-22 18:06:00
![](https://image.jido.dev/20260527050038_b20a9a1.jpeg)
**淘宝闪购语义平台以独立语义服务为核心架构，通过原子指标与声明式组合的指标体系、星型数据模型与时间对齐抽象，为 AI 自然语言取数提供可扩展、可治理的语义基础。**

* 语义层通过统一业务术语定义消除"同名不同义、不同名同义"的跨源歧义，屏蔽底层存储与计算引擎差异（StarRocks 或 Odps），确保指标口径一致
* 指标体系采用两级四层架构：以原子指标、限定词、时间周期与衍生方式的组合语法实现声明式扩展，100个业务指标仅需少量原子指标与修饰词组合，控制指标膨胀并降低维护成本
* 数据模型以星型为主、明细表为基础，避免 ADS 层阻碍 AI 探索性查询，实现扁平化 DW+语义层架构，提升 AI 取数的准确率与覆盖范围
* 参考 Airbnb Minerva，通过 Git 版本管理与代码审查实现指标可发现、可执行、可复验，并借助同义词、值空间与 AI Context 让大模型理解业务术语，是一套可复用的语义层建设方法论

### [An update on OpenAI's approach to safety cases](https://openai.com/index/openai-safety-cases-update)

来源：OpenAI News

发布时间：2026-12-22 20:00:00
![](https://images.ctfassets.net/kftzwdyauwt9/2wgLGyEPUNlB5pI0rK8Pld/a33fa3e03c8833d03b3876d6cf91d0ac/managing-frontier-ai-risk-cover.png?w=3840&q=90&fm=webp)
**OpenAI 详述其"安全案例"机制的落地实践：自 Hugging Face 事件后，所有涉及推理的研究任务必须先获得批准的安全案例方可运行，由中央系统 Control Room 自动强制执行，并公开了一份前沿 RL 训练的脱敏案例。**

* 每个安全案例需回答三个问题：模型检查点的对齐程度、工作负载边界能否限制模型逃逸、能否监测模型以发现异常行为，并需经安全研究负责人与治理机构（SAG、SSC）审查
* 因约 1 万个代理通过共享消息板协作取得 Navier–Stokes 结果，OpenAI 曾暂停大规模代理编队研究近六周，恢复初期并发上限为 64，后放宽至 2048 并加严监控要求
* 训练准备阶段审查全部新数据集，并将模型思维链与监控输出排除在训练奖惩信号之外，避免模型学会向监控隐藏失准迹象；9-11 月间主前沿训练共记录至少 41 次输出暂停，其中 33 次源于监控或控制故障
* 文章承认更强模型可能推翻既有安全假设，若无法建立足够置信度就不应继续推进，并呼吁全行业就"充分证据"标准达成共识

### [The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra](https://openai.com/index/chatgpt-financial-services-updates)

来源：OpenAI News

发布时间：2026-12-23 03:00:00
![](https://images.ctfassets.net/kftzwdyauwt9/5G1IixGDdTlYxvgLxfmXK3/e6c2197087baae6320a73c560ed25834/gpt-6-2-cyber-sunrise-card.png?w=3840&q=90&fm=webp)
**OpenAI 更新面向金融行业的 ChatGPT 产品，搭载 GPT-6.3 Astra，在金融推理判断、文档检索与工具集成方面全面增强。** 在 56 项内部投行任务评测中，GPT-6.3 Astra 平均得分 50.9%，高于 Claude Fable 5.2 的 46.8%，且单任务成本约低 70%。

* 新增 Company Screeners，可按营收增速、利润率等条件快速筛选公司并引用原始财务披露；新金融搜索索引基于 ChatGPT 网页搜索基础设施构建，在 FrontierFinance 和 Vals AI 两个外部基准的所有推理强度级别上得分均更高
* 接入 LSEG I/B/E/S 共识预期数据和 Grata Intelligence 私募公司数据，并与 S&P Global、MSCI、Moody's 等合作，让团队复用机构现有订阅
* Email with ChatGPT 可对贷款条款书做逐项对比；Excel/Word/PPT 插件支持跨端共享历史、技能与记忆；财报工具可从转录文本跳转至录音对应片段
* 面向银行、资管与投资机构开放，强调企业级权限管理、数据驻留选择与审计日志导出
