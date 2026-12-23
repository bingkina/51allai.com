---
title: 月之暗面发布 Kimi K3.2 Flash，百万 Token 输出拟收 1.20 美元
permalink: posts/2026/12/kimi-k3-2-flash/
tags: [moonshot, kimi, model-release, pricing, multimodal]
sources:
  - name: Kimi K3.2 Flash 发布公告
    url: https://www.kimi.ai/blog/kimi-k3-2-flash
    note: 首个 Flash 模型、产品入口、视觉输入支持和官方演示
  - name: Kimi 官方发布帖
    url: https://x.com/Kimi_Moonshot/status/2135195945151471724
    note: 发布日期和当天开始推送的产品入口
  - name: Kimi API 国际平台模型定价
    url: https://platform.kimi.ai/docs/pricing/chat
    note: 美元拟定价、精确上下文上限与 API 接入状态
  - name: Kimi API 国内平台 K3.2 Flash 模型指南
    url: https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart
    note: 人民币拟定价、全上下文统一单价与接入状态
  - name: Kimi Code 最新动态
    url: https://www.kimi.com/code/docs/kimi-code/whats-new.html
    note: Kimi Code 会员条件和模型标识
date: 2026-12-23 10:13:11
categories: 大模型
description: 月之暗面发布首个 Flash 模型 Kimi K3.2 Flash，支持百万 Token 上下文和图片、视频输入。Kimi 网页版、App、Work 和 Code 已开始推送，API 公布拟定价，国际平台每百万输出 Token 1.20 美元，国内平台 8 元。
cover: https://images.51allai.com/blog/kimi-k3-2-flash-cover_20261223_101742.png
---

> 12 月 22 日，月之暗面发布首个 Flash 模型 Kimi K3.2 Flash，支持百万 Token 上下文，可直接接收图片和视频。新版已开始向 Kimi 网页版、App、Work 和 Code 推送。每百万输出 Token 的 API 拟定价为国际平台 1.20 美元、国内平台 8 元。
![Kimi K3.2 Flash 百万 Token 上下文与 API 输出拟定价主题封面](https://images.51allai.com/blog/kimi-k3-2-flash-cover_20261223_101742.png)

## 保留百万上下文，可直接读图和视频

Kimi K3.2 Flash 是月之暗面面向日常高频任务推出的模型。它沿用 [Kimi K3 的百万 Token 上下文](/posts/2026/07/kimi-k3-million-context/)，上限为 1,048,576 Token。Token 是模型处理内容的计量单位。上下文窗口越大，一次能带入的材料和对话记录就越多。

模型可直接接收文本、图片和视频。例如，可以把一段素材交给它梳理镜头，再按画面内容列出分镜。处理文档时，也可以让它从多份材料里提取同一组字段。

在分镜演示里，Kimi K3.2 Flash 把原片的镜头节奏和思维导图里的规则整理成一套可复用的分镜流程，再由配套的视频生成工具制作片头。

![Kimi K3.2 Flash 官方演示中用原始视频和思维导图制作分镜流程的步骤](https://images.51allai.com/blog/kimi-k3-2-flash-storyboarding-demo_20261223_101752.png)

## 网页和 App 已开始推送，Kimi Code 可用 `/model` 切换

网页版和 Kimi App 已开始接收推送，Windows 和 macOS 用户可以下载或更新 [Kimi Work](/posts/2026/06/moonshot-kimi-work-local-agent/) 桌面版。使用 Kimi Code 命令行的用户可以输入 `/model`，选择 K3.2 Flash。Kimi Code 的新会员套餐从 Plus 档起可用，旧套餐从 Andante 档起可用。

## API 已列出两套拟定价，接入需联系销售

Kimi API 平台面向需要把模型接进自己应用的开发者。截至 12 月 23 日，国内和国际平台都引导有接入需求的用户联系销售。平台公布的拟定价按用量计算，整个上下文窗口采用同一档单价。

| 平台 | 每百万输入 Token | 每百万输出 Token | 每百万缓存命中输入 Token |
| --- | ---: | ---: | ---: |
| 国内 | 2 元 | 8 元 | 0.04 元 |
| 国际 | 0.30 美元 | 1.20 美元 | 0.006 美元 |

缓存命中指请求开头的内容与已有缓存匹配，这部分输入按较低单价计费。以 10 万个常规输入 Token 和 1 万个输出 Token 为例，按拟定价计算，国内平台的模型费用为 **0.28 元**，国际平台为 **0.042 美元**。缓存写入等费用另计。
