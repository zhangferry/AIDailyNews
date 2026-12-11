---
title: "Daily News #2026-12-12"
date: "2026-12-12 08:00:00"
description: >
  从模仿到自我纠错：Keeta 客服模型的 RSI 实践（CARE） OpenAI 发布 CryoAnalysisBench：GPT-6.2 Astra 从冷冻电镜数据重建分子结构达专家水平 让 Agent “看懂”业务数据：本体在搜索运营中的探索与实践 DoorDash 把大模型搜索费用砍了 98%，但拼信息时效性，还是原生搜索赢了 让 Agent “看懂”业务数据：本体在搜索运营中的探索与实践
tags:
- "客服Agent"
- "成本优化"
- "LLM后训练"
- "本体建模"
- "数据分析"
- "模型评测"
- "RSI"
- "架构"
- "OpenAI"
- "自蒸馏"
- "AI Agent"
- "结构生物学"
- "数据工程"
- "Ontology"
- "Text-to-SQL"
- "LLM"
- "搜索增强"
- "GPT-6.2"
- "Agent"
- "基准测试"
- "语义层"
- "冷冻电镜"
- "强化学习"
- "MCP"

---

> - 从模仿到自我纠错：Keeta 客服模型的 RSI 实践（CARE）
> - OpenAI 发布 CryoAnalysisBench：GPT-6.2 Astra 从冷冻电镜数据重建分子结构达专家水平
> - 让 Agent “看懂”业务数据：本体在搜索运营中的探索与实践
> - DoorDash 把大模型搜索费用砍了 98%，但拼信息时效性，还是原生搜索赢了
> - 让 Agent “看懂”业务数据：本体在搜索运营中的探索与实践

## 📥 Tech News

### [从模仿到自我纠错：Keeta 客服模型的 RSI 实践（CARE）](https://tech.meituan.com/2026/11/26/Agent-RSI-practice-in-meituan.html)

来源：美团 · 技术团队

发布时间：2026-12-10 19:20:29
![](https://p1.meituan.net/meituantechblog/f6cd62343c02b9934fb70d74a45c5278396906.png)
**美团 Keeta 客服团队提出 CARE 递归自我改进（RSI）框架：线上巡检确认失败、归因剔除工具与 SOP 问题后，仅用模型自身的错误构造训练信号，五轮迭代后 31B 模型 Bad Case 率降至线上强模型一半以下，单均服务成本降低 70.5%。**

* 闭环为「冷启动 SFT → 上线 → 巡检 → 归因 → 修复构造 → 在线自蒸馏 → 评估上线」；巡检与归因由外部强模型驱动，避免模型自己判错时强化原有错误。
* 修复只针对首错决策，遵循局部性、可行性、不预知、合规性四约束——修复不能使用模型当时看不到的事后信息，否则模型会学到断言看不见的事实。
* 训练采用 OPSD（On-Policy 自蒸馏）而非 SFT/DPO：SFT 在小增量训练中失稳，DPO 退化为直接转人工，OPSD 因目标始终是模型自身分布而保持稳定。
* 候选模型须通过模拟测试与离线巡检双门槛且综合分不退步才可上线；文中坦承模拟器与线上的差距尚未量化、归因本身也可能出错，方法论诚实度高。

### [OpenAI 发布 CryoAnalysisBench：GPT-6.2 Astra 从冷冻电镜数据重建分子结构达专家水平](https://openai.com/index/reconstructing-molecular-structures-with-ai)

来源：OpenAI News

发布时间：2026-12-10 16:00:00
![](https://images.ctfassets.net/kftzwdyauwt9/4I8M94UEHzVfttYAZ7ncyc/97431cc80bc7eda188d03ecb86101621/cryo-em-proteasome-workflow-desktop-light.png?w=3840&q=90&fm=webp)
**OpenAI 联合 Ligo Biosciences 发布 CryoAnalysisBench 基准，GPT-6.2 Astra 可从冷冻电镜原始数据独立重建分子结构，性能接近专家水平。**

* 基准含 100 项任务，覆盖密度图重建（50 项）、原子模型构建（30 项）、端到端流程（10 项）与局部分辨率提升（10 项）；复合物质量从 40 kDa 到 3.4 MDa，涵盖膜蛋白、病毒、核糖体、淀粉样纤维等
* Astra 不依赖 RELION、Coot 等专业软件，自行编写 GPU 加速的运动校正、颗粒分类与重建代码，部分数据集数小时内即可完成原本耗时数周的分析
* 三个标准样品的校正半图分辨率与沉积值相差 0.1 Å 以内（apoferritin 1.50 Å、β-半乳糖苷酶 1.76 Å、20S 蛋白酶体 2.03 Å）；80% 以上复合物主链与沉积结构高度吻合（Cα lDDT ≥ 0.85），huntingtin–HAP40 等模型的几何指标甚至优于专家沉积结构
* 局限：在较难复合物上性能不稳定，早期的颗粒选择或对称性决策失误会持续影响后续分析；改进中间结果评估与决策回溯是提升可靠性的关键方向

### [让 Agent “看懂”业务数据：本体在搜索运营中的探索与实践](https://tech.meituan.com/2026/12/10/Agent-Ontology-in-meituan.html)

来源：美团 · 技术团队

发布时间：2026-12-10 19:20:29
![](https://p1.meituan.net/meituantechblog/77f7147a89a68a7f94117933a35f7cbb1319775.png)
**美团在服务零售搜索运营 Agent 中引入本体建模，通过实体、关系与指标口径的结构化，让 Agent 能自主完成取数、异动诊断与归因分析，单次分析时效从周级压缩到分钟级。**

* 核心实体链路为「物理世界→用户→行为轨迹→搜索事件→搜索词→分词→召排请求→商户→商品」，每条关系声明关联键与适用场景，Agent 按需加载即可生成正确的跨表 SQL。
* 针对幻觉采用「脚本硬门禁 + 独立 Verifier Agent」：查询结果全程落盘、报告数字统一引用落盘表格，独立子 Agent 不接收生成侧推理过程，仅读数据独立重算核对。
* 消融实验显示语义层使任务完成率从 31.7% 提升至 85%（约 2.7 倍），幻觉率从 38.3% 降至 8.3%。
* 评测按护栏、算法、过程、结果四层指标评执行轨迹而非仅评产物；框架正向经营分析、用户分析、商业化等领域扩展，跨域意图理解是下一阶段重点。

### [DoorDash 把大模型搜索费用砍了 98%，但拼信息时效性，还是原生搜索赢了](https://www.infoq.cn/article/kgAOT6gg1xsOzKKoGUsp)

来源：InfoQ 推荐

发布时间：2026-12-11 14:00:00
![](https://static001.infoq.cn/resource/image/f4/93/f4205c05c65f75f02dyy0b9203860493.jpg)
**DoorDash 推出兼容 MCP 的 Decoupled Search Grounding（DSG）网关，将证据检索与模型推理解耦，使 LLM 搜索服务成本降低 98% 以上，准确率与原生搜索方案基本持平。**

* DSG 支持 Serper、Bright Data、Firecrawl、Exa、Tavily 等搜索服务商以及 OpenAI/Anthropic 原生搜索，将各服务商结果统一为标题、URL、内容片段格式，并把检索证据与模型回答分开，应用无须换模型即可切换搜索服务商。
* 请求先经查询归一化、精确缓存与语义缓存检查，未命中才发起外部搜索；服务商失败或超时可自动切换，缓存有效期可按服务商单独配置；基于 YAML 的适配器使接入新搜索服务无须改应用代码，遥测记录服务商选择、命中率、深度、延迟和成本。
* 实测数据：7,988 条零售查询中 DSG（Gemini Flash+Serper）准确率 93.90%，高于 Google 原生搜索的 93.40%；搜索成本从每千条 7.90 美元降至 0.11 美元，长尾查询从 10.37 美元降至 0.146 美元（不含推理成本）；缓存预热后命中率从 6.2% 升至 99.4%，平均延迟从 4,570ms 降至 1,465ms。
* 局限在于：侧重信息时效性的 FreshQA 基准上原生搜索更优，多跳推理和第三方搜索服务的可靠性仍是挑战；后续计划包括自适应服务商路由与迭代检索。

### [让 Agent “看懂”业务数据：本体在搜索运营中的探索与实践](https://www.bestblogs.dev/article/a9e704a616?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-11 06:42:04
![](https://media.bestblogs.dev/20261211042503_77f7147a89a68a7f94117933a35f7cbb1319775.png)
**美团技术团队在零售搜索运营场景引入本体构建，让 Agent 具备业务数据理解能力，实现取数、异动诊断、归因分析自动化；消融实验显示语义层使任务完成率从 31.7% 提升至 85%，幻觉率从 38.3% 降至 8.3%。**

* 方法论覆盖六个环节：数据基建、实体抽象、关系建模、指标口径注册、分析流程沉淀、任务编排，将业务知识结构化，化解 Agent 取数难与跨表 SQL 生成错误的问题
* 构建分层评测体系：L1-L3 难度划分、护栏/算法/过程/结果四类指标、五维 Rubric，评估范围从 query→answer 扩展到 prompt→trajectory 全链路
* 引入独立 Verifier Agent 做对抗性审查（不接收生成侧推理），配合脚本硬门禁与落盘校验，显著降低指标算错、口径混淆和日期幻觉
* 按「摘要速查→意图匹配→按需加载」三级查找控制上下文开销，每次仅加载 1-2 个文件；框架正向服务零售其他分析域复用，跨域意图理解是下一阶段挑战
