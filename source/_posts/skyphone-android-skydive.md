---
title: Skyphone 发布 Android 独立版，接入 ChatGPT Skydive
permalink: posts/2026/12/skyphone-android-skydive/
tags: [skyphone, chatgpt, desktop-agent, open-source]
sources:
  - name: Skyphone v0.3.0 发布说明
    url: https://github.com/qybaihe/skyphone/releases/tag/v0.3.0
    note: 发布日期、Android 安装包、登录限制、会话权限及桌面端下载
  - name: Skyphone v0.2.0 发布说明
    url: https://github.com/qybaihe/skyphone/releases/tag/v0.2.0
    note: 上一版的桌面与命令行分发渠道
  - name: Skyphone v0.3.0 项目文档
    url: https://github.com/qybaihe/skyphone/tree/v0.3.0
    note: 许可证、设备连接方式、桌面本地预览实拍和实时控制流程
  - name: OpenAI — Meet Skydive
    url: https://openai.com/index/meet-skydive/
    note: Skydive 的用途及 ChatGPT 桌面版入口
date: 2026-12-22 19:09:24
categories: 智能体
description: 开源项目 Skyphone v0.3.0 新增 Android 13 及以上版本的独立安装包，通过 ChatGPT Skydive 按语音指令操作手机。手机端暂不支持新登录，桌面端可通过 USB 或无线调试连接手机并免登录预览屏幕。
cover: https://images.51allai.com/blog/skyphone-android-skydive-cover_20261222_191335.png
---

> 12 月 22 日，开源项目 Skyphone 发布 v0.3.0，新增适用于 Android 13 及以上版本的手机安装包，可脱离电脑连接 ChatGPT Skydive。手机端语音控制需要已有有效登录状态，新用户可以先用桌面版预览手机屏幕。
![Skyphone Android 独立版与 ChatGPT Skydive 语音控制主题封面](https://images.51allai.com/blog/skyphone-android-skydive-cover_20261222_191335.png)

## Android 版可独立运行，语音控制需要已有登录状态

Skyphone 是一个独立的开源项目，采用 MIT 许可证。它把手机屏幕传给 [ChatGPT Skydive](/posts/2026/12/chatgpt-skydive-mac/)，再把返回的操作转成手机上的点击或滑动。比如，可以让它打开系统设置，查看电池用量。上一版提供电脑端安装包和命令行工具，v0.3.0 增加了可直接装在手机上的 APK。

在 Android 版中，无障碍服务负责执行点击和滑动。每次开始会话都要同意共享屏幕，语音输入还需要麦克风权限。会话期间，屏幕和语音会发送到云端。静音后屏幕仍在共享，点「停止」才会结束会话。

新用户点击手机端的 ChatGPT 登录按钮，会看到该版本暂未开放登录的提示。设备上已有有效登录状态，才能在手机上启动语音控制。

## 桌面版可以先看手机画面，再登录尝试控制

在电脑安装 Skyphone 后，可以通过 USB 或无线方式连接开启了调试的 Android 手机，也可以选择电脑上的 Android 模拟器。桌面版用 ADB（Android 调试桥）与设备通信，选中设备后就能在电脑上看手机画面，本地预览无需登录。

![Skyphone 桌面测试版未登录时通过 USB 预览 Android 真机上的计算器](https://images.51allai.com/blog/skyphone-android-skydive-desktop-preview_20261222_191338.png)

上图是桌面测试版通过 USB 显示真机上的计算器。语音和文字控制需要登录具备 Skydive 使用资格的付费 ChatGPT 账号。

v0.3.0 发布页提供 Android APK、Apple 芯片和 Intel 芯片的 Mac 安装包，以及 Windows x64 安装包。使用终端的读者也可以下载 macOS、Windows 或 Linux x64 命令行版。[Skyphone v0.3.0 下载入口](https://github.com/qybaihe/skyphone/releases/tag/v0.3.0)
