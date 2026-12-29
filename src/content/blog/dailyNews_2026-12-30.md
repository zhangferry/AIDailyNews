---
title: "Daily News #2026-12-30"
date: "2026-12-30 08:00:00"
description: >
  Yet another bug thanks to rounded window corners AI 编程时代的降熵方法与工程实践 LinkedIn 使用 Database Pin 在不停机数据库迁移过程中保障数据一致性 恩熙数字人的云端运行架构与稳定性实践
tags:
- "AppKit"
- "occlusionState"
- "数字人"
- "macOS"
- "系统设计"
- "AI Agent"
- "代码质量"
- "云原生"
- "窗口管理"
- "Bug"
- "信息熵"
- "沙箱隔离"
- "数据库迁移"
- "MySQL"
- "数据一致性"
- "架构设计"
- "LinkedIn"
- "架构"
- "工程实践"
- "AI 编程"

---

> - Yet another bug thanks to rounded window corners
> - AI 编程时代的降熵方法与工程实践
> - LinkedIn 使用 Database Pin 在不停机数据库迁移过程中保障数据一致性
> - 恩熙数字人的云端运行架构与稳定性实践

## 🍎 iOS Blog

### [Yet another bug thanks to rounded window corners](https://wadetregaskis.com/yet-another-bug-thanks-to-rounded-window-corners/)

来源：Wade Tregaskis

发布时间：2026-12-29 05:30:48

**macOS AppKit 存在一个由圆角窗口引发的遮挡判定 bug（编号 FB26159096）：当某个窗口被另一个尺寸与位置完全一致的窗口完全覆盖时，AppKit 仍会错误地将其报告为可见。**

* 具体表现为被覆盖窗口的 occlusionState 中依然包含 .visible 标记，与实际的视觉遮挡状态不符
* 更违反直觉的是，即使覆盖窗口更大——在 macOS 上每边最多可大出 24 点——该错误依旧出现，作者将问题根源指向窗口的圆角设计
* 这提醒依赖 occlusionState 做渲染暂停、动画或状态同步等优化的 macOS 开发者：不能完全信任该状态字段，需在相关逻辑中留意这一隐性坑点

## 📥 Tech News

### [AI 编程时代的降熵方法与工程实践](https://www.bestblogs.dev/article/42238490d2?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-28 17:43:00
![](https://image.jido.dev/20260527045543_19fddfe.jpeg)
**文章指出 AI 编码使代码生成速度提升 1~2 个数量级，但人类工作记忆与阅读带宽是生理常数，全量人工审码已不可行，主张以架构驱动开发（ADD）系统性降低信息熵。**

* 从信息论与《人月神话》出发，论证 AI 编码产生大量偶发复杂度，逐行审码会导致注意力衰减与人工瓶颈，而文档驱动开发同样难以降熵
* ADD 通过业务意图与实现约束的两层分离和四条设计原则，保持概念完整性，使代码变更受限于明确的架构边界
* 共享“活体架构图”是人机对齐的最佳载体，所有人与 AI 角色基于同一低熵视图工作，避免传话失真与隐含假设漂移
* 落地工具 arch-model 以单一 .arch/*.mmd 文件为真源，提供批注、两阶段审查门禁、多 Agent 协作与演进沙盘，适合被 AI 代码质量困扰的工程团队参考

### [LinkedIn 使用 Database Pin 在不停机数据库迁移过程中保障数据一致性](https://www.infoq.cn/article/hDiyoRtfFASif3GtKfZT)

来源：InfoQ 推荐

发布时间：2026-12-28 15:00:00
![](https://static001.infoq.cn/resource/image/d3/09/d313b0f83fe271d522d670a1c16e5409.jpg)
**LinkedIn 推出 Database Pin 机制，通过实体级路由在 Oracle 到 MySQL 的不停机迁移中保障写后读一致性，支撑支付、计费、报价、合同和订单等核心系统零中断切换。**

* 解决的问题：异步复制下，写操作在一个库成功后，读请求可能被路由到尚未同步的库，读到过期的财务数据或不一致的订单状态；团队评估过双写、CDC 加影子读、分布式锁、分组写阻塞、双读冲突解决五种方案，均存在一致性、可用性或复杂性的权衡。
* 机制：每次读写前路由库检查与实体关联的短生命周期 Pin，活跃 Pin 优先级高于迁移功能开关；写操作会刷新 Pin，配置的 TTL 覆盖复制延迟，Pin 过期后才交由功能开关路由。方案建立在已有的实体路由服务 ERS 之上，单数据中心部署时不依赖 ERS。
* 执行分严格与宽松两种模式：严格模式要求 Pin 先持久化否则拒绝写入；Pin 存储不可用时默认“故障开放”回退功能开关，可能让刚迁移的实体读到过期数据。
* 迁移流程为快照+双向复制、启用 Pin、影子读写验证、监控复制延迟后逐步放量，直至功能开关全开且无活跃 Pin 指向 Oracle；使用 Couchbase 存 Pin 的 p90 延迟不超过 10 毫秒。
* 适用前提：实体标识符稳定、Pin 跨数据中心可见性一致、复制延迟有界、可接受写入路径新增依赖；能容忍停机或无需实体粒度路由的迁移，用更简单成熟的方案即可。

### [恩熙数字人的云端运行架构与稳定性实践](https://www.bestblogs.dev/article/6ac888de34?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-28 16:04:00
![](https://image.jido.dev/20251127045404_f9729af6)
**天猫技术团队以一条钉钉消息的处理流程为主线，系统拆解云端数字人“恩熙”的沙箱隔离、权限分离、消息路由与全链路稳定性工程实践。**

* 沙箱与 Runtime 提供隔离计算环境，支持工作区按需挂载与版本热更新，保证多用户协作时互不影响
* 消息处理通过 routeId 关联多阶段回传，平台在不占用连接的情况下分段写回钉钉卡片，提升资源利用效率
* 群沙箱与个人沙箱实现身份分离，确保换箱后身份恢复、以本人身份提交代码；存储方案从 Checkpoint 演进至 NAS，实现跨沙箱共享与文件持久化
* AI Agent 深度集成于线上问题排查、任务委派与自动化部署，适合关注云原生架构与 AI 研发效能的工程师参考
