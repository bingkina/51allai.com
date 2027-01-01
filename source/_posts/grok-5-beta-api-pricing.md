---
title: Grok 5 进入封闭测试，API 测试期半价
date: 2027-01-01 10:56:30
permalink: posts/2027/01/grok-5-beta-api-pricing/
categories: 大模型
tags: [xai, grok, model-release, pricing]
description: Grok 5 的 API 在封闭测试期间向获准的企业团队开放。本文列出全球端点的测试价与标价，用一笔文档处理请求算清 25.6 万 Token 分档，并说明如何申请测试和查看独立评测。
cover: https://images.51allai.com/blog/grok-5-beta-cover_20270101_110545.png
sources:
  - name: SpaceX Super Intelligence｜Introducing Grok 5
    url: https://spacexsi.com/news/grok-5
    note: 发布日期、测试申请入口与后续上下文规划。
  - name: SpaceXSI｜Grok 5 Beta 开发文档
    url: https://docs.grok.com/developers/grok-5-beta
    note: API 资格、模型名、全球端点与上下文窗口。
  - name: SpaceXSI｜API 价格表
    url: https://docs.grok.com/developers/pricing
    note: 两档输入长度的标价与测试价、缓存及整次计费规则。
  - name: Artificial Analysis｜Grok 5 独立评测
    url: https://artificialanalysis.ai/articles/grok-5
    note: Intelligence Index 结果、推理档位与每项测评任务的平均成本。
---

> Grok 5 的 API 首批只向获准的企业团队开放。测试期内，每百万个未缓存输入 Token 从 2 美元降到 1 美元，输出从 6 美元降到 3 美元；单次输入达到 25.6 万 Token 后，整次请求改按长上下文价格计费。
![Grok 5 进入封闭测试，API 测试期半价](https://images.51allai.com/blog/grok-5-beta-cover_20270101_110545.png)

## 谁可以用 Grok 5？

SpaceX Super Intelligence 于 2026 年 12 月 31 日宣布启动 Grok 5 封闭测试。想试用可以填写[Grok 5 测试申请](https://grok.com/grok-5-beta?mwbv=true)，企业客户也可以联系自己的客户团队。即使此前已经用过 [Grok 4.6 的 API](/posts/2026/08/spacexai-grok-46-agent-model/)，也需要取得本轮资格；没有获准的团队在模型列表里看不到 Grok 5。

获准后，通过全球端点 `https://api.grok.com/v1` 的 Responses API 调用 `grok-5-beta`。它能接收文字和图片，输出文字。输入与输出共用 **57.6 万 Token** 的上下文窗口。发布公告里提到的 100 万 Token 属于测试结束后的计划，不是这次能用的长度。

## 半价怎么算？先看输入有没有到 25.6 万 Token

这里的半价是相对 **Grok 5 自己的 API 标价**，不是 Grok 聊天订阅打折。下表是全球端点每百万 Token 的美元价格，格式为「标价 → 测试价」。缓存命中指重复输入的部分可以复用此前的计算，按更低的输入单价计费。

| 单次输入长度 | 未缓存输入 | 缓存命中输入 | 输出 |
| --- | ---: | ---: | ---: |
| 少于 25.6 万 Token | 2 → 1 | 0.20 → 0.10 | 6 → 3 |
| 达到或超过 25.6 万 Token | 4 → 2 | 0.40 → 0.20 | 12 → 6 |

假设让模型整理一份文档，每次都产生 1 万个计费输出 Token，输入均未命中缓存，也不调用收费工具。输入 **25 万** Token 时，测试价是 0.25 美元输入费加 0.03 美元输出费，合计 **0.28 美元**；输入增至 **26 万** Token，费用变为 0.52 加 0.06，合计 **0.58 美元**。多出的不只是那 1 万 Token 的费用：一旦越过分界线，整次请求的输入和输出都换档。

## 推理档位越高，测评分数就越高吗？

在独立评测机构 [Artificial Analysis 的 Grok 5 测试](https://artificialanalysis.ai/articles/grok-5)中，`high` 和 `max` 两档在综合能力指数上都是 **60 分**。但完成一项测评任务的平均成本，`high` 是 **2.98 美元**，`max` 是 **6.97 美元**。这是评测机构在这组任务上的成本，不是 API 每次调用的固定价格。

![Artificial Analysis 综合能力指数：Grok 5 最高推理档 60 分，Grok 4.7 为 34 分](https://images.51allai.com/blog/grok-5-aa-index_20270101_110549.png)

如果团队正在做接入评估，可以先挑一批熟悉的任务，用这两档分别跑一遍，记录答对多少、花了多少钱。只有当更高档位能解决原先做不好的任务时，那部分额外开销才有比较的意义。
