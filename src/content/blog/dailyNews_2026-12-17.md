---
title: "Daily News #2026-12-17"
date: "2026-12-17 08:00:00"
description: >
  多奖励强化学习，一定要加权求和吗？Harmony：和而不同 几十万行 Excel 的 LLM 批处理：用 Codex 搭一条可恢复、可观测的本地流水线 Dynamic Weird Machine Programming 亚马逊推出 Ergo：一款 1.1 万亿参数开放权重智能体模型 The judgement bubble
tags:
- "LLM 批处理"
- "决策"
- "RLHF"
- "Codex"
- "数据工程"
- "AI 安全"
- "多目标优化"
- "AI 编程"
- "堆溢出"
- "漏洞利用"
- "NGINX"
- "AI"
- "流水线设计"
- "MoE"
- "网络安全"
- "观点"
- "扩散模型"
- "大模型"
- "AWS"
- "强化学习"
- "超级智能"
- "经济学"
- "开源模型"
- "后训练"
- "智能体"

---

> - 多奖励强化学习，一定要加权求和吗？Harmony：和而不同
> - 几十万行 Excel 的 LLM 批处理：用 Codex 搭一条可恢复、可观测的本地流水线
> - Dynamic Weird Machine Programming
> - 亚马逊推出 Ergo：一款 1.1 万亿参数开放权重智能体模型
> - The judgement bubble

## 📥 Tech News

### [多奖励强化学习，一定要加权求和吗？Harmony：和而不同](https://www.bestblogs.dev/article/8fe2abdb57?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-16 00:00:00
![](https://media.bestblogs.dev/20260801222332_04b96cd.jpeg)
**Harmony 提出一种无需权重的多奖励强化学习方法，通过组内百分位、百分位相乘与正态分数三步计算 advantage，摆脱加权求和中“固定汇率”的隐含假设，在文生图与语言模型实验中全面超越加权求和与 CorrGRPO 基线。**

* 加权求和假设不同 reward 间存在固定汇率，但各 reward 量纲、分布与相关性各异，线性规则会让强弱项互相补偿，落后 reward 难以追赶，训练还偏向容易被 hack 的 reward
* Harmony 仅替换 advantage 计算步骤：组内百分位消除量纲、百分位相乘实现弱项感知（最弱项提升更值钱）、正态分数保持对称性；整个过程只需 K+1 次排序，无超参数
* Harmony-λ 用拉格朗日约束设定硬目标（如 OCR 准确率、安全回答），通过乘子 λ 调整该 reward 在乘积中的议价权，未达标时上升、达标后回落，替代手动调权重
* 实验覆盖 SD3.5-M 文生图（DiffusionNFT、Flow-GRPO-Fast）与 Safe RLHF 语言模型，Harmony 在全部 4 个设置中最后 5 次评测平均排名第一，且在保持其他 reward 水平的同时显著提升最弱 reward，验证了“和而不同”的可行性

### [几十万行 Excel 的 LLM 批处理：用 Codex 搭一条可恢复、可观测的本地流水线](https://www.bestblogs.dev/article/61444f967a?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-15 21:31:00
![](https://image.jido.dev/20260527123645_6312820.jpeg)
**文章复盘一次真实实践：面对几十万行 Excel 需追加 AI 审核字段，不将其理解为“让 AI 审数据”，而是让 Codex 生成一套可执行、可恢复、可观测的本地 Python 流水线，核心范式是“小样本用 AI 探索规则，全量用程序执行规则”。**

* 分片控制失败半径并让进度可感知；按记录+阶段保存 checkpoint 支持断点续跑与阶段重算；字段契约把“模型说完”与“系统可接受”分开，提前暴露脏数据
* 跨分片全局合并阶段用 SimHash+LSH 做候选召回再精算相似度去重；阻断式规则让每条“不通过”都可追溯到具体条件，保证结果可解释、可复核
* 运行治理围绕有效结果而非进程存活：监控 checkpoint 增长、失败率、有效吞吐等信号，区分“进程还活着”与“任务是否健康”
* 强调本地化不等于合规豁免，需前置脱敏、日志脱敏与访问限制；文章还给出并发、重试等调参指标，适合内容审核、质检等大规模离线文本处理场景借鉴

### [Dynamic Weird Machine Programming](https://openai.com/index/dynamic-weird-machine-programming)

来源：OpenAI News

发布时间：2026-12-16 02:00:00
![](https://images.ctfassets.net/kftzwdyauwt9/60tOIEmmQzcnqAYkzwuTKz/d9f2a237a6c69f5341945b3252fd16d9/DWMP-01-v7-desktop-light.png?w=3840&q=90&fm=webp)
**OpenAI 安全团队演示"动态怪机编程"（dynamic weird machine programming）技术：让推理模型在漏洞利用运行时实时分析目标堆内存状态并自主调整攻击路径，使传统上难以稳定利用的堆溢出漏洞变得可靠可利用。**

* 在针对 NGINX HTTP/2 漏洞（CVE-2026-123007，F5 已在 1.31.9 和 1.30.7 修复）的测试中，GPT-6 Cyber 在高负载 Rocky Linux 服务器上每次运行均实现代码执行，而静态硬编码 exploit 在相同条件下全部中断失败
* 传统 exploit 需针对不同版本、配置、操作系统和动态堆布局逐一适配，从 PoC 到可靠利用常需数周至数月专家时间；模型在环可依据漏洞提供的内存读取原语与 NGINX 源码，现场选择可用对象、校验假设并完成利用，无需存在"最终版本"的 exploit
* 测试还证明该漏洞在有/无 AVX-512 支持的机器上均可造成信息泄露与远程代码执行，模型可在运行时自行判断硬件能力
* 防御建议：将 AI 辅助测试纳入漏洞分诊流程，在证据显示可利用性更高时上调 CVSS 评分与修复优先级；根本解法是用内存安全语言重写高风险遗留代码。此文以防御为目的披露，适合安全团队与漏洞管理人员阅读

### [亚马逊推出 Ergo：一款 1.1 万亿参数开放权重智能体模型](https://www.infoq.cn/article/1tifluuQ7KWJxlm9WEqs)

来源：InfoQ 推荐

发布时间：2026-12-16 14:00:00
![](https://static001.infoq.cn/resource/image/96/0c/96ae5116f1e449e13f0e54d2cd28f90c.jpeg)
**亚马逊在 re:Invent 大会上发布开放权重智能体模型 Ergo，采用 1.1T 参数的 MoE 架构，在七项编码基准上优于其他美国开放权重模型，其中四项超过所有开放权重模型。**

* 与自研 Trainium3 芯片协同设计，官方称比 Kimi K3.1 Pro 快 50%、成本低约 10%；每个 token 仅激活 55B 参数，上下文窗口 1M token、最大输出 128k token
* 权重可从 HuggingFace 下载，定制许可允许免费运行、微调、修改和二次分发，但禁止通过修改权重绕过拒绝机制，社区因此质疑其并非真正开放
* 可通过 Bedrock、OpenRouter 调用，兼容 Claude Code、Codex CLI、Kiro 等编码工具；Bedrock 有限预览的 Turbo 模式基于 Trainium3SR，速度提升近 5 倍
* 社区认为其朴实架构更利于新芯片适配；Bezos 顺势预告 Trainium4 将达 10 倍算力、5 倍内存带宽

### [The judgement bubble](https://openai.com/index/the-judgement-bubble)

来源：OpenAI News

发布时间：2026-12-16 02:00:00
![](https://images.ctfassets.net/kftzwdyauwt9/rQkvxp3xCHgrPE6rHmw1t/b87ef2638b8f0555ae8b85c12577f2ca/judgement-bubble-01.png?w=3840&q=90&fm=webp)
**OpenAI 两位研究员提出"判断力泡沫"（judgement bubble）概念：即使超级智能成为终极顾问，人类仍保有无法被有效委托的决策空间，因为建议的沟通成本会超过其带来的边际收益。**

* 建议从不免费：从顾问到执行者存在通信开销，过度精细的指令会持续消耗时间与心智带宽，效果如同经翻译的对话般生硬失真
* 泡沫大小因任务而异：异步、可与人分离的工作（备忘录、代码库、税务申报）中 AI 可直接交付成品，泡沫被缩小；需临场决策的高节奏任务（庭审应对、安抚病人、掌控课堂）则受到保护
* 超级顾问也可能扩大泡沫：在医疗、法律等专业不对称领域，AI 的教育能力能让人夺回原本被迫盲从专家的决策权
* 核心结论：人类无法沦为提线木偶纯属效率原因，因此培养智慧仍是实际必需而非仅是情怀；同样的超级顾问能让好律师变出色，却无法让外行达到同等水平，未来的人类角色不会只是人人可替代的空衔
