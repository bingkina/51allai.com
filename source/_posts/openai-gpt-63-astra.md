---
title: OpenAI 发布 GPT-6.3 Astra，Codex 加入持续模式
permalink: posts/2026/12/openai-gpt-63-astra/
tags: [openai, chatgpt, codex, model-release, pricing]
sources:
  - name: OpenAI — Introducing GPT-6.3 Astra
    url: https://openai.com/index/introducing-gpt-6-3-astra/
    note: 发布日期、上线范围、订阅额度变化与网球视频演示
  - name: OpenAI API 更新日志
    url: https://developers.openai.com/api/docs/changelog
    note: 模型上线、API 入口、音视频理解和持续推理测试版
  - name: ChatGPT Work 与 Codex 模型指南
    url: https://learn.chatgpt.com/docs/models
    note: 模型选择、Codex CLI 入口和上下文配置
  - name: ChatGPT Business 模型与用量上限
    url: https://help.openai.com/en/articles/12003714-chatgpt-business-models-and-limits
    note: 标准速度下同套餐的额度比较及用量规则
  - name: ChatGPT Enterprise 和 Edu 模型与用量上限
    url: https://help.openai.com/en/articles/11165333-chatgpt-enterprise-and-edu-models-and-limits
    note: 分批开放、工作区权限和 Codex CLI 版本要求
  - name: Codex 长任务指南
    url: https://learn.chatgpt.com/docs/long-running-work?surface=app
    note: 桌面端开启 Persistent 的步骤、额度消耗和界面演示
  - name: Responses API 持续推理指南
    url: https://developers.openai.com/api/docs/guides/persistent-reasoning
    note: 单轮 24 小时的时间窗口及持续推理配置
  - name: Responses API 视频理解指南
    url: https://developers.openai.com/api/docs/guides/tools-video-understanding
    note: 视频取帧、音轨分析与网球演示
  - name: GPT-6.3 Astra API 模型规格
    url: https://developers.openai.com/api/docs/models/gpt-6.3-astra
    note: 模型标识、上下文窗口、支持的输入与费率门槛
  - name: OpenAI API 定价
    url: https://developers.openai.com/api/docs/pricing
    note: 标准、Fast、Batch 费率及音频输入计费
date: 2026-12-12 10:44:20
categories: 大模型
description: OpenAI 发布 GPT-6.3 Astra。Codex 新增 Persistent 持续模式，Plus、Pro 和 Business 同套餐的标准速度额度约为 6.2 Astra 的 3 倍。本文整理使用入口、音视频支持、上下文和 API 价格。
cover: https://images.51allai.com/blog/openai-gpt-63-astra-cover_20261212_104916.png
---

> OpenAI 于 12 月 11 日发布 GPT-6.3 Astra，开始向 ChatGPT Work 和 Codex 付费用户分批开放，并同步上线 API。Codex 加入可在同一轮里继续工作的 Persistent 模式，Plus、Pro 和 Business 同套餐在标准速度下的内含用量约为 6.2 Astra 的 3 倍。新版还加入音频和视频理解。
![OpenAI 发布 GPT-6.3 Astra 并为 Codex 加入持续模式的主题封面](https://images.51allai.com/blog/openai-gpt-63-astra-cover_20261212_104916.png)

## Work 和 Codex 分批开放，订阅内含用量约为上一代的 3 倍

GPT-6.3 Astra 是 OpenAI 面向复杂编程、视觉设计和研究任务的旗舰模型。这次开放覆盖 Plus、Pro、Business、Enterprise 和 Edu。账户获得权限后，可以在 ChatGPT Work 或 Codex 的模型选择器中选用。企业和教育账户能看到哪些选项，取决于工作区权限。

使用 ChatGPT 账户登录 Codex 命令行时，需升级到 **0.177.1 或更高版本**。可在会话中输入 `/model` 切换，也可运行 `codex -m gpt-6.3-astra` 直接启动。

Plus、Pro 和包含 Work 与 Codex 用量的 Business 席位，在**同一套餐、标准速度**下，可使用约 3 倍于 [GPT-6.2 Astra](/posts/2026/11/openai-gpt-62-astra-sol/) 的订阅内含用量。一次任务消耗多少额度，仍取决于材料大小、推理强度和实际执行的步骤。Business 用完内含用量后，如果改用工作区积分，两代模型在标准速度下的每 Token 积分费率相同。

## Codex 的持续模式可以在同一轮里反复修改和检查

在桌面应用中，进入「设置 → 通用」开启 **Persistent mode**，回到 Codex 选择 GPT-6.3 Astra，再点击推理滑块旁的 **∞**。例如，迁移一个应用时，可以一次交代要保留的功能和验收条件，让 Codex 逐项修改、运行测试，并在检查失败后继续尝试。部分任务在该模式下会消耗更多额度。

![Codex 模型选择器中 GPT-6.3 Astra 的 Persistent 模式和无穷符号按钮](https://images.51allai.com/blog/openai-gpt-63-astra-persistent-mode_20261212_104920.png)

Responses API 也提供持续推理测试版，每轮可设置 **24 小时**的工作窗口。开发者需要提供 `clock` 工具并省略固定的推理强度设置。任务提前完成时可以先返回结果。

## 音频可直接提交，视频可按时间段分析

获得音视频功能后，可以把录音或视频放入 ChatGPT Work 或 Codex，再针对内容提问。例如，可以问录音里何时出现某种背景声，也可以让模型定位视频里某个动作发生的时间。

开发者可在 Responses API 中直接提交音频。处理视频时，可以上传文件并启用 `video_read`，让模型自行选取时间段、调整取帧频率或听取音轨。一段官方演示使用单机位的 AI 生成网球视频，结合球在画面中的移动和击球声估算三维球路。

## API 标准单价沿用 6.2 Astra，Codex 默认窗口为 27.2 万 Token

模型 ID 为 `gpt-6.3-astra`。API 的上下文窗口为 **105 万 Token**，其中最大输入为 92.2 万，最大输出为 12.8 万。Token 是模型处理内容的计量单位，上下文窗口决定一次请求能容纳多少资料、指令与回复。Codex 默认窗口仍是 **27.2 万 Token**，可通过 `config.toml` 的 `model_context_window` 调整，最高支持 87.2 万。

下表为 Standard 档的文本费率，单位为美元／百万 Token。输入超过 27.2 万 Token 时，整次请求按长上下文费率计算。

| 计费项目 | 输入不超过 27.2 万 Token | 输入超过 27.2 万 Token |
| --- | ---: | ---: |
| 输入 | 8.00 | 16.00 |
| 命中缓存的输入 | 0.40 | 0.80 |
| 输出 | 40.00 | 60.00 |

以短上下文标准价计算，提交 10 分钟音频约计 1.2 万个输入 Token，音频输入费约为 **0.096 美元**，生成回复的费用另计。API 支持 Fast 和 Batch，分别按同上下文长度标准价的 2 倍和一半计费。从 6.2 Astra 迁移时，原先选用 Ultrafast 的请求可以改用 Fast。
