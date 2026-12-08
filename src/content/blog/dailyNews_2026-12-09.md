---
title: "Daily News #2026-12-09"
date: "2026-12-09 08:00:00"
description: >
  原来 SwiftUI 曾经真有开源的念头 - 肘子的 Swift 周报 #165 国产大模型的天花板，不该由英伟达决定 Super Agent 到底「超级」在哪？一文拆解核心能力与架构 传统密码算法受 AI 冲击，蚂蚁数科开源高安全零知识证明虚拟机 zkDTVM
tags:
- "后量子密码学"
- "算力优化"
- "零知识证明"
- "Router-Worker"
- "AI Agent"
- "开源"
- "国产芯片"
- "Swift"
- "周报"
- "大语言模型"
- "上下文管理"
- "Apple"
- "昇腾"
- "区块链"
- "系统架构"
- "注意力机制"
- "iOS 开发"
- "SwiftUI"
- "RISC-V"

---

> - 原来 SwiftUI 曾经真有开源的念头 - 肘子的 Swift 周报 #165
> - 国产大模型的天花板，不该由英伟达决定
> - Super Agent 到底「超级」在哪？一文拆解核心能力与架构
> - 传统密码算法受 AI 冲击，蚂蚁数科开源高安全零知识证明虚拟机 zkDTVM

## 🍎 iOS Blog

### [原来 SwiftUI 曾经真有开源的念头 - 肘子的 Swift 周报 #165](https://fatbobman.com/zh/weekly/issue-165/)

来源：肘子的 Swift 记事本 ｜ Fatbobman's Blog

发布时间：2026-12-07 22:00:00
![](https://og.fatbobman.com/weekly/issue165.webp?imageView2/1/w/1600)
**SwiftUI 联合创始人在 Swiftsonic 大会圆桌中披露，团队曾认真考虑推动 SwiftUI 开源，但因框架深度依赖私有框架、无法向苹果管理层证明开源价值而最终搁浅。**

* Kyle Macomber 回忆从 Swift 标准库团队回归后曾怀有开源抱负，但 SwiftUI 难以像 Swift 那样开展社区协作，唯一可行方案是一次性源码发布，最终因缺乏"足够有说服力的故事"未能推动。作者认为在 Agent 时代，公开源码可帮助 AI 理解框架内部行为、设计意图与能力边界，或成为促成苹果开源的新理由。
* 推荐阅读：Swift if/switch 表达式的能力与局限；基于 NSUbiquitousKeyValueStore 构建自定义数据合并策略（含交换律与幂等性验证）；SwiftUI 安全区域的传递机制与 safeAreaPadding、contentMargins 的差异；UIScreen.main 向可调整窗口的真正迁移思路。
* 工具推荐：PopoverRoute 借鉴 navigationDestination 让弹窗按值路由，解耦呈现请求与呈现位置；Scaffolding 通过 Coordinator 与类型化路由将导航组织为可组合流程，支持 await 流程结果。
* 其他：Gingham Bench 开源基准项目探索苹果平台表格组件在十万级数据下的性能边界；onevcat 分享中大型 AI 项目的工程治理方法（决策文档、原型实验、交付切片）；Apple 应用孵化器二期招募至 2026 年 12 月 20 日截止。

## 📥 Tech News

### [国产大模型的天花板，不该由英伟达决定](https://www.bestblogs.dev/article/2f3764141d?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-07 18:47:24
![](https://media.bestblogs.dev/20261207110304_deepseekminimax.jpg)
**国产大模型正通过架构与工程创新在昇腾等国产算力上逼近前沿水平，MiniMax M4、DeepSeek V4.1 Flash 与中国电信 Xing4.1-Preview 三款模型展示了算力受限环境下的系统性突破路径。**

* DeepSeek 首次公开「每张 AI 芯片每小时产收益」指标，以真实流量下的算力效率为国产芯片价值评估提供量化基准，并提出 Prefill-Decode 分阶段部署与 MoE 并行策略。
* MiniMax M4 借助 MSA2 稀疏注意力与 MFlashKV 技术将 KV Cache 写入 SSD，实现百万 Token 长上下文推理并大幅降低显存压力；训练侧采用 Scale-out-then-Scale-in 策略，先并行训练 28 个专家模型再多教师蒸馏整合，让分散算力高效参与强化学习。
* 中国电信 Xing4.1-Preview 采用 45 层宽浅结构、DSA 稀疏注意力与通信优化，在 1024 张 NPU 上提升约 14.5% 训练吞吐，体现硬件特性驱动的模型设计思路。
* 文章指出模型榜单保鲜期短，真正的竞争优势在于算力受限现实下能否把迭代主动权握在自己手中，为国产大模型研发范式提供决策参考。

### [Super Agent 到底「超级」在哪？一文拆解核心能力与架构](https://www.bestblogs.dev/article/45ce0d791f?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-07 17:36:00
![](https://image.jido.dev/20260527045543_19fddfe.jpeg)
**腾讯技术工程从产品定位与工程实现两个层面系统拆解了 Super Agent 的核心能力，其价值在于接手用户原本承担的任务创建、分发、跟进与协调工作，释放人的注意力上限。**

* 归纳出统一性、连续性、机动性、统筹性、主动性五大特性，构成用户「把事交出去」所需的唯一可靠入口，实现跨会话、跨设备的任务分解与结果汇总。
* 架构按前端交互、事件分发、Router/Worker、长短记忆、主动触发分层展开：Router 扮演 Tech Lead 负责意图理解与任务分解，Worker 专注执行；实验证明约束 Router 优先派发可在高负载下保持低延迟，并通过异步工具返回 threadId 实现链式召回。
* 上下文管理采用「只留主干 + 细节按 ID 链式召回」策略控制 Router 会话规模，配合消息唯一 ID 与引用链实现长短期记忆分层。
* 主动执行分为时间触发、事件触发、目标驱动三层渐进落地；文中还对比了 Grok Bot、Codex Dot、Claude Projects 等产品的取舍，并探讨冷启动、信任建立及云端默认与本地连接的平衡等落地关键问题。

### [传统密码算法受 AI 冲击，蚂蚁数科开源高安全零知识证明虚拟机 zkDTVM](https://www.infoq.cn/article/SEhzbqQTrFFr9wiW5OIu)

来源：InfoQ 推荐

发布时间：2026-12-07 18:50:17
![](https://static001.infoq.cn/resource/image/8d/d9/8d6ba1df1980d3b49c7bd8665d7093d9.png)
**蚂蚁数科旗下蚂蚁链开源基于 RISC-V 的零知识证明虚拟机 zkDTVM，采用纯哈希密码学路线，为后量子时代的数字安全提供可落地的工程方案。**

* 背景：AI 辅助算法研发加速量子算法突破，RSA、椭圆曲线等依赖代数结构难度的主流公钥体系承压；纯哈希方案抗量子韧性强，但传统上存在证明体积大、生成慢、硬件开销高的痛点
* 性能：在以太坊基金会 EthProofs 公开基准中将单区块证明时间压缩至 3.7 秒，打破此前 4.2 秒的行业纪录；成为业内首个在单张消费级显卡 RTX 5090 上达到以太坊实时证明标准的 zkVM
* 验证开销：128 位安全强度下最终证明体积小于 250KB，验证方仅需 32 字节密钥即可在普通终端乃至浏览器中毫秒级验证
* 架构设计以 GPU 吞吐量为首要约束，贯穿证明系统、算术运算与执行模型，而非事后内核替换
* 意义：抗量子级可信计算开始具备大规模商业部署的成本可行性，开源降低了构建抗量子隐私应用与链上可信验证的门槛
