---
title: "Daily News #2026-12-07"
date: "2026-12-07 08:00:00"
description: >
  别再把AI当外星生物：DeepMind新论文反击末日论 祝贺！天问二号成功开展小行星采样！ 再吹安全就不礼貌了：连Rust都没兜住，大厂抢卖AI修复生意
tags:
- "DeepMind"
- "开源生态"
- "AGI"
- "软件工程"
- "系统工程"
- "天问二号"
- "Rust"
- "漏洞挖掘"
- "AI安全"
- "中国航天"
- "太空探索"
- "AI对齐"
- "小行星采样"
- "AI 安全"
- "自主导航"

---

> - 别再把AI当外星生物：DeepMind新论文反击末日论
> - 祝贺！天问二号成功开展小行星采样！
> - 再吹安全就不礼貌了：连Rust都没兜住，大厂抢卖AI修复生意

## 📥 Tech News

### [别再把AI当外星生物：DeepMind新论文反击末日论](https://www.bestblogs.dev/article/88612191e7?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-05 11:14:00
![](https://image.jido.dev/20251127045346_3bc9a61a)
**DeepMind研究者Sébastien Krier发文反击“AI末日论”，主张将AI理解为可控资源而非拥有隐秘意志的异种生物，认为隐喻的选择直接决定风险评估的走向。**

* 论文批判将AI描述为异种物种或单一心智会导致宿命论式的末日推演；现代AI系统实为模块化、任务受限的服务生态，人类握有的控制杠杆远比想象中多。
* 安全机制上提出五层嵌套控制架构：核心权重、后训练、脚手架、多智能体约束和法律制度，即使底层模型是黑盒，系统层面仍可保持可控。
* 反驳单一霸权与工具趋同假设，指出AI演进是人类主导的“技术驯化”过程，行为由人类选择标准决定；AI安全是可解的工程问题，应像航空与核电工程一样在风险可控阶段暴露缺陷、迭代加固，而非等待一次性理论证明。

### [祝贺！天问二号成功开展小行星采样！](https://www.bestblogs.dev/article/d9fb8478a4?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-05 16:54:00
![](http://wx.qlogo.cn/mmhead/Q3auHgzwzM5Dlw4H8vWoicXPXccEVkWYgrmSiavKwjaTkYuqswgXicqhA/0)
**天问二号探测器于2026年12月5日成功完成对小行星2016HO3的首次采样，标志着中国在小行星探测领域取得重大突破。**

* 探测器在距小行星30米高度通过自主导航完成与目标转动速度和姿态的匹配，精确对准采样区后激励采样装置获取样品，并顺利复飞。
* 小行星2016HO3转动特性复杂，是国际上开展采样的最小天体之一，难度和风险极大；任务团队通过持续监测分析、优化采样策略并多次地面仿真验证确保成功。
* 采样前探测器已完成高分辨率影像、光谱和热辐射测量等科学探测，获取了小行星轨道、形状、形貌和表面特性数据，为采样操作提供了重要依据。

### [再吹安全就不礼貌了：连Rust都没兜住，大厂抢卖AI修复生意](https://www.infoq.cn/article/voNoklSOkqSvGuFmYDQq)

来源：InfoQ 推荐

发布时间：2026-12-05 11:09:13
![](https://static001.infoq.cn/resource/image/68/af/6855765deabb64e0a9844d42d929f1af.png)
**一段不含 unsafe 的 Rust 代码因编译器借用检查逻辑漏洞触发了释放后使用，这一健全性缺陷潜伏 7 年才被 Anthropic 借助 Claude 发现；AI 正在批量挖出长期隐藏的漏洞，安全竞争的重心从“发现”转向“验证与修复”。**

* Anthropic 还在 Linux eBPF 验证器中发现 100 多个健全性缺陷；微软智能体系统两周扫出 2.6 万条 Linux 内核线索，经约 3 个月人工验证后形成 59 份正式报告（含 33 个 CVE、8 个可本地提权）。
* GitHub 与微软的联合试验中，近万条 AI 线索经筛选仅交付 99 份带 PoC 的报告；开源维护者已被低质量 AI 报告淹没，修复而非发现才是真正瓶颈。
* 厂商竞逐修复生意：Google 将 OSS-Fuzz 与 CodeMender 接入云服务，OpenAI 推 Codex Security 按 Token 计费，GitHub 把 Autofix 嵌入 CI/CD；OpenAI 数据显示漏洞利用验证成本约 77.6 万美元，远超发现阶段的 32 万美元。
* 国内方面，阿里云按修复结果计费（每漏洞 10 元），腾讯云 CodeBuddy Security 覆盖威胁建模到自动修复，百度将安全扫描嵌入文心快码；Rust 社区已要求 AI 发现的 Bug 必须经人工验证。
