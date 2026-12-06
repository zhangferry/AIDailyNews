---
title: "Daily News #2026-12-08"
date: "2026-12-08 08:00:00"
description: >
  Share iOS Simulator Flows with Designers and QA Engineers DeepMind 推出 Gemini Robotics 2.5：打造更安全、更灵巧、学习速度更快的机器人 大投资闭源模型和小投资开源模型何以共存？——一个思考中美 AI 竞争机制的简明框架
tags:
- "iOS"
- "机器人"
- "RocketSim"
- "VLA"
- "具身智能"
- "DeepMind"
- "开源模型"
- "闭源模型"
- "团队协作"
- "QA"
- "AI安全"
- "Scaling Laws"
- "商业模式"
- "AI"
- "iOS Simulator"

---

> - Share iOS Simulator Flows with Designers and QA Engineers
> - DeepMind 推出 Gemini Robotics 2.5：打造更安全、更灵巧、学习速度更快的机器人
> - 大投资闭源模型和小投资开源模型何以共存？——一个思考中美 AI 竞争机制的简明框架

## 🍎 iOS Blog

### [Share iOS Simulator Flows with Designers and QA Engineers](https://www.avanderlee.com/ai-development/share-ios-simulator-flows-with-designers-and-qa-engineers/)

来源：SwiftLee

发布时间：2026-12-07 02:15:00
![](https://www.avanderlee.com/_sl/img/2026/12/rocketsim-flow-onboarding-overview.webp)
**RocketSim 17 新增流程分享功能，开发者无需向设计师和 QA 工程师分发构建包，通过一条链接即可共享 iOS 模拟器中的应用操作流程。**

* 使用方式：在模拟器中录制应用的完整流程，将其发布为只读网页，把链接发给评审人员即可
* 评审者可在网页中查看每个页面的真实截图，并直接留下评论，全程无需安装任何工具或运行构建
* 适合需要与设计、测试团队频繁沟通界面与交互效果的 iOS 开发者，可降低反馈往返与分发成本
* 文章属于工具功能介绍性质，偏产品宣传，未涉及底层实现细节，也未与 TestFlight 等常规分发方式做对比

## 📥 Tech News

### [DeepMind 推出 Gemini Robotics 2.5：打造更安全、更灵巧、学习速度更快的机器人](https://www.infoq.cn/article/BDDoiabRmViHsqQMrfYD)

来源：InfoQ 推荐

发布时间：2026-12-06 11:00:00
![](https://static001.infoq.cn/resource/image/99/d6/99e6819189cb1eec94467999602353d6.jpg)
**谷歌 DeepMind 发布视觉-语言-动作（VLA）模型 Gemini Robotics 2.5，在灵巧性、可靠性与安全性三个关键领域实现飞跃，让机器人能在非结构化的真实环境中更安全运行。**

* 在 200 多项任务评测中，成功率较上代提升 30% 至 100%，任务完成度提升 20% 至 30%；演示能力包括用夹子盛取食物、礼盒系蝴蝶结、用移液管转移液体等精细操作
* 模型原生适配不同机器人，包括 Apptronik Apollo 2 人形平台与 Franka Duo 桌面系统；在与奔驰合作的工业试验中，Apollo 2 在汽车套件分拣和混合金属支架分类任务中达到 96% 成功率，其中具身推理模型 Gemini Robotics ER 负责跨步骤跟踪工作流，2.5 控制手与手臂
* 安全方面通过推理引导识别并避开物理危险，障碍物附近安全任务完成率提升 33%，人员附近提升 43%；同时开源安全基准 ASIMOV-jailbreak，包含数百条不安全提示词
* 业界关注点：有人类参与的真实场景中 96% 成功率可能仍不够，需自主从失误中学习；提示注入若转化为物理动作，其失效后果远重于错误文本回答；机器人拒绝执行不安全步骤导致任务停在半途时如何处理，尚无明确方案

### [大投资闭源模型和小投资开源模型何以共存？——一个思考中美 AI 竞争机制的简明框架](https://www.bestblogs.dev/article/f4c4a3a273?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)

来源：BestBlogs.dev - 精选文章

发布时间：2026-12-06 19:59:00
![](http://wx.qlogo.cn/mmhead/Q3auHgzwzM57249Spk1YOcaaC7zXkJdJRPnQLAfU6VLbUS1fJRd8Kg/0)
**中国金融四十人论坛文章构建动态竞争模型，论证大投资闭源模型与小投资开源模型可在特定条件下长期共存，闭源模型的资本优势并不必然转化为市场垄断。**

* 竞争格局由研发效率、融资能力、技术扩散、价格优势和市场需求五个机制共同决定，而非单纯的投入规模之争。
* 闭源模型存在融资“天花板”：研发收益边际递减，投资回收压力推高价格，若性能提升不足以支撑价格溢价，反而可能削弱市场竞争力。
* 技术扩散是开源模型维持竞争力的关键，可通过知识蒸馏等渠道吸收闭源模型的进步，以较低研发投入实现持续追赶。
* 市场扩张速度与用户对性能、价格敏感度的差异，为两种模式提供了各自的生存空间。

该框架为理解中美 AI 产业竞争的动态演变提供了理论视角，适合关注 AI 商业模式与产业政策的读者。
