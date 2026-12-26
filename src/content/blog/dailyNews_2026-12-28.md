---
title: "Daily News #2026-12-28"
date: "2026-12-28 08:00:00"
description: >
  复杂业务 Agent 的持续进化：快手电商导购的 Harness Loop 实践 向双手致敬：手指为何比计算机更快，以及界面如何跟上它们 用 Copilot SDK 搭建处理客户反馈的智能体工厂｜GitHub Copilot Day
tags:
- "Token 优化"
- "Harness"
- "人机交互"
- "GitHub Copilot"
- "知识图谱"
- "UI 设计"
- "电商"
- "Agent 评测"
- "延迟优化"
- "AI 智能体"
- "工作流自动化"
- "前端"
- "产品管理"
- "Agent"
- "交互设计"

---

> - 复杂业务 Agent 的持续进化：快手电商导购的 Harness Loop 实践
> - 向双手致敬：手指为何比计算机更快，以及界面如何跟上它们
> - 用 Copilot SDK 搭建处理客户反馈的智能体工厂｜GitHub Copilot Day

## 📥 Tech News

### [复杂业务 Agent 的持续进化：快手电商导购的 Harness Loop 实践](https://www.infoq.cn/article/3jbql9ZjS9V4GVDAfQUk)

来源：InfoQ 推荐

发布时间：2026-12-26 10:01:14
![](https://static001.infoq.cn/resource/image/f0/0c/f0b47280cfe735ayy898ca1590d4a90c.jpg)
**快手资深技术专家包磊在 QCon 复盘电商导购 Agent 的 Harness Loop 实践：面对跨导购、营销、交易、履约、售后五大业务域、平均 30+ 轮对话的复杂场景，从架构分治、上下文与记忆管理，一路做到 Bad Case 自动归因与受控修复。**

* 架构上从 Workflow 升级为模型驱动的 Agent Loop，将售后、营销等策略高频变动的复杂域拆为独立 SubAgent 以 Tool 形式接入，并配套独立评测、结构化上下文契约与 Skill CI/CD 治理。
* 上下文管理在常规压缩之外增加关键信息保护：不可压缩指令、Task Context 与业务 Context 分离维护、二次遗漏校验、关键业务节点 Checkpoint。
* Memory 走离线/近线/在线三条链路生产，从混合检索升级为知识图谱，区分用户陈述事实与模型推断结论，支持去重、冲突消解与溯源。
* 自进化链路：自研 OTel 轨迹采集与分层评测（基础 Benchmark + Golden 回归集）；Bad Case 经规则筛选+模型抽样+人工复核发现；归因先做模块分类约束再由 Agent 定向取证，效果优于直接投喂完整轨迹；修改在独立沙箱内分层授权，回归必须用独立 Bad Case 集并经线上 A/B 验证业务指标。
* 修复能力分化明显：工程 Bug 易修、Skill/Prompt 效率不高、Memory 类问题仍需人工介入；Harness 优化与换用更强模型之间的取舍需按泛化能力、时延与维护成本权衡。对构建复杂业务 Agent 的工程团队极具参考价值。

### [向双手致敬：手指为何比计算机更快，以及界面如何跟上它们](https://www.bestblogs.dev/en/article/0e38ea8ad8?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - Featured

发布时间：2026-12-26 11:02:01
![](https://media.bestblogs.dev/20261226034045_ogimage.png)
**作者深入分析了人类手指打字速度能超越早期计算机的原因——手指动作彼此重叠如同「穿越时间」，并据此呼吁设计师打造尊重这种天生速度的低延迟、非阻塞界面。**

* 每根手指在独立的时间片内运作且动作相互交叠，打字速度可达 40 甚至 70 wpm；大脑会提前预想后续几个按键及双手移动路径。
* 文章追溯了从依赖慢速调制解调器的终端，到本地回显与缓冲技术的发展历程，说明延迟长期以来如何迫使设计师寻找变通方案。
* 设计启示：阻塞式 UI、沉重的加载指示器和复杂动画会让界面显得更慢，应采用并行 UI 线程、防抖等技术维持响应。
* 加载状态需谨慎选择——乐观更新或完全不显示加载状态，往往比旋转图标更能改善用户对性能的感知。适合交互设计与前端工程师细读。

### [用 Copilot SDK 搭建处理客户反馈的智能体工厂｜GitHub Copilot Day](https://www.bestblogs.dev/en/video/dd99c540c?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - Featured

发布时间：2026-12-26 23:00:04
![](https://i2.ytimg.com/vi/YFESqMTwimQ/hqdefault.jpg)
**GitHub 产品经理 Eli Coon 演示了基于 Copilot SDK 的七步智能体工厂，将零散客户反馈自动分类归纳为研发待办，而需求取舍与验收验收由人把关。**

* 夜间收集任务使用组织级凭证运行，无人登录时仍遵守组织的用量与计费规则，客户端配置避免了回退到个人会话。
* 选项少的分类任务交给小型决策模型：约 20 秒、4000 token 完成，而较大模型需约 200 秒且输出 token 超十倍；不确定条目会二次检查或转人工。
* 允许智能体批量调用工具并在结果进入上下文前筛选，token 消耗从约 15 万降至约 1.6 万，AI 点数从 26 降到 6 以下；两次对照运行均读取全部 741 条反馈，得出的首要需求相同。
* 产品经理先依据客户证据选定需求，再在沙箱中手动核对原型，并用 12 轮此前未见的智能体交互测试，通过后才签收入待办。相关数据仅来自本次演示对照。
