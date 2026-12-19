---
title: Google 发布 Gemini Helium，API 新增最低思考档
permalink: posts/2026/12/google-gemini-helium/
tags: [google, gemini, model-release, ai-agents, pricing]
sources:
  - name: Google 发布 Gemini Helium
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
    note: 发布日期、应用与搜索开放范围、Google Slides 官方演示
  - name: Gemini 应用模型使用说明
    url: https://support.google.com/gemini/answer/18648722?co=GENIE.Platform%3DDesktop&hl=en
    note: 免费账户自动选模、付费订阅手动选模及网页入口
  - name: Gemini Developer API 定价
    url: https://aistudio.google.com/docs/pricing#gemini-helium
    note: Helium 免费档、标准费率与思考 Token 计费
  - name: Google Cloud Gemini Helium 开发者指南
    url: https://docs.cloud.google.com/gemini/platform/models/guides/gemini-helium
    note: 模型 ID、思考档位、上下文容量、视频默认处理方式与迁移差异
  - name: Google Antigravity 的 Gemini Helium 更新
    url: https://antigravity.google/blog/gemini-helium-in-google-antigravity/
    note: 编程工具开放范围与 Orchestrator 的模型分工
  - name: Artificial Analysis 的 Gemini Helium 评测
    url: https://artificialanalysis.ai/articles/gemini-helium
    note: Intelligence Index v5.1 中 Helium 与 Hydrogen 的得分、单任务成本及原始图表
date: 2026-12-19 11:38:35
categories: 大模型
description: Google 于 12 月 18 日发布 Gemini Helium。免费用户可在 Gemini 聊天中通过 Auto 使用，开发者可在 Google AI Studio 试用或接入 API。Helium 沿用 Hydrogen 的标准单价，新增最低思考档，并调整视频的默认处理方式。
cover: https://images.51allai.com/blog/google-gemini-helium-cover_20261219_114400.png
---

> Google 于 12 月 18 日发布 Gemini Helium，面向日常问答、文档处理和批量任务。Gemini 应用开始推送，开发者可使用免费或付费 API。Helium 新增 `MINIMAL` 思考档，付费标准价与 Hydrogen 相同，每百万输入 Token 1.50 美元、每百万输出 Token 7.50 美元。
![Gemini Helium 发布与 API 最低思考档主题封面](https://images.51allai.com/blog/google-gemini-helium-cover_20261219_114400.png)

## 免费用户通过 Auto 使用，订阅用户可手动切换

打开 [Gemini 网页版](https://gemini.google.com/)，免费账户在普通聊天中使用 `Auto`。Gemini 会根据每条问题，在 Helium 和另一个轻量模型之间自动选择，并调整思考深度。Google AI Plus、Pro 和 Ultra 用户可以点击输入框下方的模型名称，手动选择 Helium，再选低、中、高三个思考档。Google 搜索的 AI Mode 也开始向 Google AI Pro 和 Ultra 订阅用户推送 Helium。

Google 开始将 Helium 用作 Gemini agent 的默认模型。它可以在同一段对话里跨应用完成多个步骤。一次演示将 PDF 作品集转成可编辑的 Google 幻灯片，再按参考设计调整布局，保留原作品图。下图展示转换后的幻灯片编辑界面。

![Gemini Helium 将 PDF 作品集转换为可编辑 Google 幻灯片的官方演示](https://images.51allai.com/blog/google-gemini-helium-slides-demo_20261219_114403.webp)

## API 维持原价，新增最低思考档

开发者可以打开 [Google AI Studio 的 Helium 试用页](https://aistudio.google.com/prompts/new_chat?model=gemini-helium)，或在 Gemini API 的 `model` 字段填入 `gemini-helium`。API 有五档思考设置，分别是 `MINIMAL`、`LOW`、`MEDIUM`、`HIGH` 和 `XHIGH`，默认使用 `HIGH`。新增的 `MINIMAL` 面向请求分类、分流等需要快速处理大量请求的任务。

Gemini Developer API 提供免费档。付费标准档沿用 [Gemini 4 Hydrogen 的 API 单价](/posts/2026/11/google-gemini-4-hydrogen/)。Token 是模型处理和计费时使用的单位，模型在回答前用掉的思考 Token 也计入输出费用。一次请求如果使用 10 万输入 Token 和 1 万输出 Token（含思考），按标准单价计算，模型用量合计为 0.225 美元。

在 Artificial Analysis 的 Intelligence Index v5.1 测试中，Helium 用默认的 `HIGH` 拿到 50 分，和 Hydrogen 用 `XHIGH` 的成绩相同。这组测试里的平均单任务成本分别是 2.28 和 3.61 美元。同一个 Helium 提到 `XHIGH` 后拿到 55 分，平均成本升至 3.80 美元。

![Artificial Analysis 的 Intelligence Index v5.1 单任务成本图，比较 Helium 各思考档与 Hydrogen](https://images.51allai.com/blog/google-gemini-helium-task-cost_20261219_114405.png)

## 换用 Helium 时，长短视频默认采用不同处理方式

Helium 能读取文字、图片、音频、视频和 PDF，返回文字。输入、思考和输出合计可使用约 100 万 Token 的上下文，也就是模型一次处理任务时能用的总空间。常规请求的输出上限为 65,536 Token，更长的文本可通过专门的长输出模式生成。

在 Google Cloud 的 Gemini 平台上，Hydrogen 默认以固定方式处理视频。Helium 默认随视频长度自动选择处理方式，短片仍按固定方式处理，长视频可分多步查看相关片段。原有流程如果依赖指定时间段或采样设置，迁移时应显式设置 `STATIC`，继续使用原有的视频参数。

Google Antigravity 也开始在桌面应用、命令行和编辑器扩展中推送 Helium。用 Orchestrator 分配编程任务时，可以让 Gemini Neon 或 Carbon 制订方案，再由 Helium 执行具体步骤。
