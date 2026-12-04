---
title: MiniMax 发布 M4，国内 API 每百万 Token 输入 5 元
permalink: posts/2026/12/minimax-m4-api-pricing/
tags: [minimax, minimax-m4, model-release, multimodal, pricing]
sources:
  - name: MiniMax M4 发布与技术介绍
    url: https://www.minimax.cn/blog/m4
    note: 模型规格、使用入口及桌面浏览器演示
  - name: MiniMax API 模型发布记录
    url: https://platform.minimax.io/docs/release-notes/models
    note: M4 发布日期
  - name: Vercel AI Gateway 上线记录
    url: https://vercel.com/changelog/minimax-m4-now-available-on-ai-gateway
    note: M4 同日上线及上下文规格
  - name: MiniMax 国内 API 定价
    url: https://platform.minimax.cn/docs/pricing/overview
    note: M4 和 M3.1 Flash 的人民币按量价格
  - name: MiniMax 海外 API 定价
    url: https://platform.minimax.io/docs/pricing/overview
    note: M4 的美元按量价格
  - name: MiniMax 模型调用文档
    url: https://platform.minimax.cn/docs/guides/text-generation
    note: 模型 ID、上下文、兼容接口与推理设置
  - name: OpenRouter MiniMax M4 模型页
    url: https://openrouter.ai/minimax/minimax-m4
    note: 输入与输出类型
date: 2026-12-04 09:57:00
categories:
  - 大模型
description: MiniMax M4 已上线 MiniMax Code、M Plan 和 API，支持百万 Token 上下文。国内 API 每百万 Token 输入 5 元、输出 20 元。本文列出国内外计费、调用方式和一次请求的费用示例。
cover: https://images.51allai.com/blog/minimax-m4-api-pricing-cover_20261204_100746.png
---

> 12 月 3 日，MiniMax 发布新一代多模态模型 M4，可通过 MiniMax Code、M Plan 和 API 使用。M4 支持百万 Token 上下文，国内 API 每百万 Token 输入 5 元、输出 20 元，命中缓存的输入按每百万 Token 0.3 元计费。
![MiniMax M4 发布与国内 API 输入价格封面](https://images.51allai.com/blog/minimax-m4-api-pricing-cover_20261204_100746.png)

## M4 延续百万 Token 上下文

M4 有 2.74 万亿个模型参数，处理每个 Token 时会启用其中约 660 亿个。Token 是模型处理内容和接口计费的基本单位。百万 Token 上下文规定了模型在一次请求中能处理的内容规模，任务说明、代码文件和此前的对话都可以放进同一次请求。[上一代 MiniMax M3](/posts/2026/06/minimax-m3-open-weight-frontier-model/)也支持百万 Token 上下文。

在 OpenRouter 上，M4 可以接收文本、图片或视频，返回文本。例如，可以把页面截图和修改要求一起交给模型，让它给出对应的代码。M4 的上线演示还展示了用 Rust 编写的桌面浏览器在打开网页后运行待办应用的过程。

![MiniMax M4 编写的桌面浏览器运行待办网页](https://images.51allai.com/blog/minimax-m4-api-pricing-browser-demo_20261204_100754.jpg)

## 国内 API 输入每百万 Token 5 元，输出 20 元

| MiniMax API（每百万 Token） | 输入 | 输出 | 缓存读取 |
| --- | ---: | ---: | ---: |
| 国内 | 5 元 | 20 元 | 0.30 元 |
| 海外 | 0.80 美元 | 3.10 美元 | 0.05 美元 |

按国内价格算，一次请求消耗 10 万输入 Token 和 2 万计费输出 Token，没有命中缓存时，输入花 0.50 元，输出花 0.40 元，合计 0.90 元。同样的用量在 M3.1 Flash 上是 0.18 元。重复发送已有缓存的项目说明时，命中的输入部分按缓存读取价计算。

## 在 MiniMax Code 使用，或通过 API 接入

可以在 [MiniMax Code](https://code.minimax.cn) 使用 M4，也可以通过 [M Plan 订阅](https://www.minimax.cn/m-plan)调用。要把模型接入自己的应用，在 MiniMax API 的 `model` 字段填 `MiniMax-M4`，使用与现有工具匹配的 Anthropic 或 OpenAI 兼容接口。

M4 始终在回答前进行推理，默认使用最高思考档位 `max`。开发者可以调低思考深度，减少推理消耗的 Token 和等待时间。OpenAI 兼容的 Chat Completions 接口使用 `reasoning_effort`，Anthropic 兼容接口使用 `output_config.effort`。
