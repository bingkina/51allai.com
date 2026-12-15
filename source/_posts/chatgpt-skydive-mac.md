---
title: ChatGPT 推出 Skydive，支持用语音实时操控 Mac
permalink: posts/2026/12/chatgpt-skydive-mac/
tags: [openai, chatgpt, codex, desktop-agent, pricing]
sources:
  - name: OpenAI — Meet Skydive
    url: https://openai.com/index/meet-skydive/
    note: 发布日期、开放范围、实时音视频机制、各套餐的用量折算与数据处理
  - name: ChatGPT Learn — Skydive
    url: https://learn.chatgpt.com/docs/features/skydive
    note: 分批开放、语音和文字交互、桌面入口及操作演示
  - name: OpenAI Help Center — Using Skydive on your Mac
    url: https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac
    note: macOS 权限、快捷键、停止与接管、后台监听及数据处理
  - name: OpenAI Help Center — ChatGPT Rate Card (Plus and Pro plans)
    url: https://help.openai.com/en/articles/12642688-chatgpt-rate-card-plus-and-pro-plans
    note: Pro 共享用量及两档模型速度的积分费率
  - name: OpenAI Help Center — ChatGPT Rate Card (Business, Enterprise/Edu credit-based pricing)
    url: https://help.openai.com/en/articles/11481834-chatgpt-rate-card-business-enterpriseedu-credit-based-pricing
    note: Business Premium 的共享额度、工作区积分与按秒计费规则
  - name: OpenAI Help Center — About ChatGPT Pro tiers
    url: https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers
    note: 三档 ChatGPT Pro 的月订阅价格
  - name: OpenAI Help Center — Managing billing and seats in ChatGPT Business
    url: https://help.openai.com/en/articles/8792536-managing-billing-and-seats-in-chatgpt-business
    note: Business Premium 席位的月付与年付价格
date: 2026-12-15 10:29:43
categories: 智能体
description: ChatGPT 在 Mac 上推出 Skydive，可在用户说话时读取实时屏幕、点击和输入。功能分批向符合地区条件的 Pro 用户和 Business Premium 席位开放。本文整理开启步骤、接管快捷键、每周用量和超额积分费率。
cover: https://images.51allai.com/blog/chatgpt-skydive-mac-cover_20261215_103501.png
---

> OpenAI 于 12 月 14 日（美国当地时间）推出 ChatGPT Skydive。它能实时查看 Mac 屏幕，在用户说话时点击、输入或滚动，也接受文字指令。功能先在 Mac 版 ChatGPT 分批开放，面向符合地区条件的 Pro 用户和 Business Premium 席位。后台监听也会消耗与 ChatGPT、Codex 共享的用量。
![ChatGPT Skydive 在 Mac 上通过语音实时操作鼠标和键盘的主题封面](https://images.51allai.com/blog/chatgpt-skydive-mac-cover_20261215_103501.png)

## Skydive 边看屏幕边操作，可以随时改指令

在修图软件里，你可以让 Skydive 圈出图层蒙版按钮的位置，也可以直接让它点开对应的工具。它把文字、指针和圈注叠加在当前画面上。执行过程中，可以继续说话或打字，修改刚才给出的指令。

此前的电脑操控通常在操作前后分别截取画面。Skydive 接收整块桌面的实时画面，语音模式还会持续接收麦克风输入，因此可以在一句话说完前开始操作。网页加载和应用渲染仍需等待。

![Skydive 实时接收屏幕视频和语音，与逐次截图的电脑操控流程对照](https://images.51allai.com/blog/chatgpt-skydive-mac-live-input_20261215_103455.png)

## 从侧栏开启，按两次 Esc 停止任务

将 Mac 版 ChatGPT 更新到最新版，点击左下角头像旁的 **Skydive** 图标。首次使用按提示授予屏幕录制和控制电脑的权限。用语音时再授权麦克风，只打字可以跳过这一步。

![Mac 版 ChatGPT 侧栏左下角头像旁的 Open Skydive 入口](https://images.51allai.com/blog/chatgpt-skydive-mac-sidebar_20261215_103458.png)

设置后，默认用 `Control + 空格` 打开浮窗。在浮窗内按 `Command + D` 切换语音和打字。需要中途接管时，可以先移动鼠标。Skydive 可能在鼠标停下后继续操作。要结束当前任务，点 **Stop** 或在一秒内按两次 `Esc`。退出语音监听可点击浮窗里的波形按钮。

OpenAI 不保存 Skydive 的屏幕图像、视频和麦克风音频。若安全检查发现问题，可能保留指令转录、屏幕内容的文字摘要和操作记录。

## Pro 和 Business Premium 分批开放，后台监听也消耗额度

首批开放对象为 Pro 100、Pro 200、Pro 500，以及 ChatGPT Business 的 Premium 席位。Pro 首发覆盖 ChatGPT 已支持的地区，欧洲经济区、英国和瑞士除外。Business Premium 覆盖 ChatGPT 已支持的所有地区，包含上述地区。符合条件但还没看到入口的用户，可以确认已登录正确账户或工作区，再退出并重新打开应用。

Skydive 沿用 [ChatGPT 与 Codex 的共享额度](/posts/2026/11/chatgpt-codex-shared-usage/)。它在监听或执行操作时消耗额度，麦克风处于监听状态时，即使用户没说话也计入用量。下表按整周额度全部用于 Skydive 折算。同期使用 ChatGPT 或 Codex 的计量功能，会缩短表中的可用时长。

| 套餐 | 订阅价格（美元） | 默认档（Default） | 最快档（Fastest） |
| --- | --- | ---: | ---: |
| Pro 100 | 100／月 | 约 5 小时／周 | — |
| Pro 200 | 200／月 | 约 10 小时／周 | — |
| Pro 500 | 500／月 | 约 25 小时／周 | 约 2.7 小时／周 |
| Business Premium | 125／人／月，年付折合 100／人／月 | 约 5 小时／周 | — |

内含额度用完后，有可用积分的账户可继续按秒计费。默认档折合每分钟 **50 积分**，仅 Pro 500 可选的最快档为每分钟 **500 积分**。例如，同样计入 10 分钟，默认档用 500 积分，最快档用 5,000 积分。Business Premium 使用工作区积分时，需要工作区有余额且用户有扣费权限。
