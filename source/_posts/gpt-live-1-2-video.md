---
title: GPT-Live-1.2 接入 ChatGPT 语音，支持实时视频和手机屏幕共享
permalink: posts/2026/12/gpt-live-1-2-video/
tags: [openai, chatgpt, multimodal, pricing]
sources:
  - name: ChatGPT release notes
    url: https://help.openai.com/en/articles/6825453-chatgpt-release-notes
    note: 12 月 18 日更新、语音额度和新增音色
  - name: ChatGPT Voice
    url: https://help.openai.com/en/articles/20001274-chatgpt-voice
    note: 套餐、工作区权限、语音入口截图和共享步骤
  - name: OpenAI Developer Community · Introducing GPT‑Live‑1.2 with full-duplex video
    url: https://community.openai.com/t/introducing-gpt-live-1-2-with-full-duplex-video/1439661
  - name: GPT-Live-1.2 Model | OpenAI API
    url: https://developers.openai.com/api/docs/models/gpt-live-1.2
    note: 视频输入和按分钟计费标准
date: 2026-12-19 12:57:48
categories: 多模态
description: GPT-Live-1.2 接入 ChatGPT 语音。Plus 和 Pro 用户可在 iOS 和 Android 应用中共享摄像头画面或手机屏幕，开启视频不加快语音额度消耗。Free 和 Go 用户可用 Live 1.2 Quip 进行纯语音对话。
cover: https://images.51allai.com/blog/gpt-live-12-cover_20261219_132451.png
---

> 12 月 18 日，ChatGPT 开始推送 GPT-Live-1.2。用手机摄像头对着菜单，边翻页边问哪些菜是素食，ChatGPT 在回答时也能听到你补充的要求、看到新翻到的那一页。
![GPT-Live-1.2 支持 ChatGPT 实时视频和手机屏幕共享](https://images.51allai.com/blog/gpt-live-12-cover_20261219_132451.png)

## 哪些用户可以共享画面

Plus 和 Pro 用户可以在 iOS 和 Android 版 ChatGPT 的 Chat 或 Work 中共享画面。Business 和 Enterprise 用户还要看工作区设置。Enterprise 管理员可以关闭视频和屏幕共享，成员仍能用语音聊天。

**Plus、Pro 和 Business 用户开启视频后，语音额度的消耗速度不变。**

Free 和 Go 用户用的是 Live 1.2 Quip，支持在网页、桌面端和手机上进行纯语音对话。这次 ChatGPT 新增的 15 种音色也向 Free 和 Go 用户开放。

## 怎么切换到摄像头或手机屏幕

先把 ChatGPT 更新到最新版，点输入框右侧的波形按钮开始语音对话。旁边的麦克风用于听写，会把一段录音转成可编辑的文字。

![ChatGPT 输入框中位于听写麦克风右侧的 Start Voice 波形按钮](https://images.51allai.com/blog/gpt-live-12-voice_20261219_132455.png)

- **让 ChatGPT 看周围的东西**，在手机语音通话中点右上角的视频图标，把镜头对准要问的物品。
- **让 ChatGPT 看手机上的内容**，先关掉不想共享的页面，再点「+」，选择「Share screen」，按系统提示开始共享。

视频和屏幕共享只在手机应用中开放，推送进度与语音更新不同。部分账户会先用上 Live 1.2 语音，稍后才看到共享按钮。

## API 开启视频后每分钟多收 0.02 美元

开发者调用 `gpt-live-1.2` 时，语音通话每分钟 0.05 美元，共享视频期间每分钟 0.07 美元。视频只作为输入，模型可以用语音或文字回答。

一通 10 分钟的电话，前 6 分钟只用语音，后 4 分钟打开摄像头，会话费用合计 0.58 美元。如果应用还调用了后台模型或工具，这部分费用另算。
