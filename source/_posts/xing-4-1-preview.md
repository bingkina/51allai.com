---
title: 中国电信开源 Xing4.1-Preview，限时免费领 10 亿 Token
permalink: posts/2026/11/xing-4-1-preview/
tags: [china-telecom, xing, model-release, open-source]
sources:
  - name: 天翼 AI 开放平台 — Xing4.1-Preview 资源包领券页
    url: https://console.teleai.com.cn/model-service-web/coupon
    note: 10 亿 Token 资源包、领券起止时间、每账号限领一次、10 天核销期限和 0 元开通路径
  - name: XingChen-AGI — Xing4.1-Preview 发布仓库
    url: https://github.com/XingChen-AGI/Xing4.1-Preview
    note: 11 月 23 日开源、Apache 2.0 许可、参数规格、训练配置与 OpenAI 兼容 API
  - name: XingChen-AGI — Xing4.1-Preview 模型卡
    url: https://huggingface.co/XingChen-AGI/Xing4.1-Preview
    note: 模型下载、许可、混合专家架构和原生上下文规格
  - name: 天翼 AI 开放平台 — 星辰语义大模型首次调用 API
    url: https://www.teleai.com.cn/doc/gWIMlX7SG3URnprakWGF/zBu7z5IBYuEJwcDsFB8g
    note: 文本输入与输出、订阅和 API Key 创建、接口地址及客户端接入
date: 2026-11-30 09:29:41
categories: 大模型
description: 中国电信开源星辰大模型 Xing4.1-Preview，支持约 100 万 Token 上下文。天翼 AI 开放平台提供 10 亿 Token 专用资源包，领券截至 2026 年 12 月 15 日 23:59，每账号限领一次，领取后 10 天内可在电脑端 0 元核销。
cover: https://images.51allai.com/blog/xing-4-1-preview-cover_20261130_093533.png
---

> 中国电信于 11 月 23 日开源星辰大模型 Xing4.1-Preview。天翼 AI 开放平台推出 10 亿 Token 资源包券，领券截至 12 月 15 日 23:59。每个账号可领一次，领券后 10 天内可在电脑端 0 元核销，额度专用于调用这款模型。
![中国电信 Xing4.1-Preview 开源与 10 亿 Token 资源包活动封面](https://images.51allai.com/blog/xing-4-1-preview-cover_20261130_093533.png)

## 10 亿 Token 资源包怎么领

2026 年 11 月 27 日 00:00 至 12 月 15 日 23:59，登录[天翼 AI 开放平台活动页](https://console.teleai.com.cn/model-service-web/coupon)，点击「立即免费领取」。每个账号限领一次，券会发到平台账号。

领券后 **10 天内**，用电脑登录控制台，进入「星辰 MaaS 模型服务平台 → 开通管理」，选择标价 **999 元**的 Xing4.1-Preview 10 亿 Token 资源包。使用券后，实付 **0 元**。这 10 亿 Token 是该模型的 API 调用额度，Token 是模型处理和计量文本的单位。

![天翼 AI 开放平台的 Xing4.1-Preview 领券按钮、核销步骤和活动截止时间](https://images.51allai.com/blog/xing-4-1-preview-coupon_20261130_093536.png)

## 模型支持约 100 万 Token 上下文

Xing4.1-Preview 是中国电信面向代码编写和多步骤任务推出的文本模型。它采用混合专家架构，总参数量为 **2850 亿**，处理每个 Token 时约启用 **170 亿**参数。模型使用 8192 张昇腾 910C 芯片与 MindSpore 框架训练，已按 Apache 2.0 许可证开源，可在[模型下载页](https://huggingface.co/XingChen-AGI/Xing4.1-Preview)获取。

单次调用的上下文窗口约为 **100 万 Token**，由本次输入和模型输出共用。做代码分析时，可以在一次请求中放入更多文件内容，并为回复预留空间。

## API 可接入编程工具

开通模型后，在星辰 MaaS 控制台创建 API Key。使用 OpenAI 兼容接口时，服务地址填 `https://api-maas.teleai.com.cn/v1`，模型名填 `Xing4.1-Preview`。平台也提供 Claude Code、OpenCode、Codex 和[星辰超级智能体 TeleAgent](/posts/2026/11/china-telecom-teleagent-cloud-pc/)的接入说明。
