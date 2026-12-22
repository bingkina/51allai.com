---
title: Anthropic 发布 Claude Opus 5.6 和 Sonnet 5.6
permalink: posts/2026/12/claude-5-6-opus-sonnet/
tags: [anthropic, claude, pricing]
sources:
  - name: Anthropic — Introducing Claude Opus 5.6 and Claude Sonnet 5.6
    url: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
  - name: Anthropic — Opus 5.6 电机电路板设计模拟
    url: https://assets.claude.com/de9bb588c62cd7c208f17810da86c88aa95a7397.mp4
date: 2026-12-22 09:27:05
categories: 大模型
description: Anthropic 发布 Claude Opus 5.6 和 Sonnet 5.6，免费版默认使用 Sonnet 5.6，付费用户可选两款模型。两款模型沿用上代 API 定价，升级时需移除关闭思考的设置。
cover: https://images.51allai.com/blog/claude56_20261222_092956.png
---

> 12 月 21 日，Anthropic 发布 Claude Opus 5.6 和 Sonnet 5.6。Claude 免费版默认使用 Sonnet 5.6，所有付费套餐都能选用这两款模型。
![Claude Opus 5.6 和 Sonnet 5.6 双模型发布](https://images.51allai.com/blog/claude56_20261222_092956.png)

## 付费用户能用哪些功能

在 Claude 桌面应用和 Claude Code 中，Pro、Max 和 Ultra 用户可以让 Claude 操作电脑。Team 和 Enterprise 套餐的这项功能仍在测试中，需要组织所有者先开启。

这次发布还展示了 Opus 5.6 如何为电机设计电路板。演示把设计要求拆成了 70 项检查，除了核对芯片接线，还模拟了急刹车时的温度。画面中的圆形电路板是设计模型，温度数据来自软件模拟。

![Claude Opus 5.6 设计的电机电路板及接线、温度等模拟检查结果](https://images.51allai.com/blog/opus56-demo_20261222_092959.png)

## 同样的调用量，两款模型差多少钱

开发者可以通过 Claude Platform 的 API 在自己的应用中调用模型。两款模型都沿用各自上代的标准价格。费用按 token 计算，token 是模型处理文本时使用的小片段。

| 模型 ID | 每百万输入 token | 每百万输出 token |
| --- | ---: | ---: |
| `claude-sonnet-5-6` | 2 美元 | 10 美元 |
| `claude-opus-5-6` | 4 美元 | 20 美元 |

举例来说，按标准价累计输入 100 万 token、输出 10 万 token，Sonnet 5.6 需要 3 美元，Opus 5.6 需要 6 美元。

## 从 Sonnet 5.5 升级时要检查思考设置

两款 5.6 模型都始终开启思考。原先调用 Sonnet 5.5 时如果明确关闭了思考，只替换模型 ID 会导致请求报错。

升级时要移除关闭思考的设置。如果希望缩短等待时间，可以把思考强度（`effort`）调到 `low`，同时提高输出上限 `max_tokens`，为思考过程留出额度。
