---
title: Google Antigravity 上线中文界面，支持 30 种语言
permalink: posts/2026/12/google-antigravity-chinese-ui/
tags: [google, antigravity, desktop-agent, product-update]
sources:
  - name: Google Antigravity 设置文档 · 显示语言
    url: https://antigravity.google/docs/settings/#display-language
    note: 桌面端和网页端的语言选项、版本要求、切换步骤及其他客户端的语言规则
  - name: Google Antigravity 应用更新日志
    url: https://antigravity.google/docs/changelog/#rel-hub-2.43.1
    note: 12 月 22 日开始推送多语言界面，12 月 24 日修复已登录用户的语言菜单缺失问题
  - name: Google Antigravity 产品概览
    url: https://antigravity.google/docs/overview/
    note: 桌面应用中的代码修改、测试和变更审查
  - name: IT之家 · 谷歌 Antigravity 应用官宣已支持 30 种语言
    url: https://www.ithome.com/1/047/481.htm
    note: 12 月 25 日的官方帖文截图，展示系统语言匹配和免重启切换
  - name: 新智元 · 谷歌 Antigravity，终于支持原生中文了
    url: https://eu.36kr.com/zh/p/4126136366961161
    note: 语言菜单和简体中文设置页的两张实机截图
date: 2026-12-25 21:01:29
categories: 智能体
description: Google Antigravity 桌面端和网页端支持简体中文、繁体中文等 30 种界面语言。个人用户可在 v2.43.1 或更高版本的桌面应用中打开「设置 → 外观 → 语言」，切换后无需重启。
cover: https://images.51allai.com/blog/google-antigravity-chinese-ui-cover_20261225_212000.png
---

> Google Antigravity 的桌面应用和网页端开始分批开放 30 种界面语言，包括简体中文和繁体中文。个人用户可在 macOS、Windows 和 Linux 上使用 v2.43.1 或更高版本，打开「设置 → 外观 → 语言」切换中文。
![Google Antigravity 上线简体中文和繁体中文界面](https://images.51allai.com/blog/google-antigravity-chinese-ui-cover_20261225_212000.png)

## 在外观设置里切换中文

Google Antigravity 是一款 AI 开发工具。你可以让智能体修改代码、运行测试，再逐项检查它改了哪些文件。在同一次编程任务中，也可以让[不同的 Gemini 模型分工制订方案和执行步骤](/posts/2026/12/google-gemini-helium/)。

桌面应用默认跟随系统语言。电脑设置为简体中文时，Antigravity 启动后会自动切换到简体中文。想保留英文系统、单独把 Antigravity 改成中文，可以这样操作。

1. 打开 **Settings（设置）**，在左侧选择 **Appearance（外观）**。
2. 点击 **Language（语言）** 右侧的下拉菜单，选择「简体中文」或「繁體中文」。

![Google Antigravity 外观设置中的语言菜单，列出简体中文和繁体中文](https://images.51allai.com/blog/google-antigravity-chinese-ui-language-menu_20261225_212005.jpg)

切换后无需重启应用。想让界面重新跟随系统语言，选 **System default（系统默认）**。应用首次自动切换到中文时，窗口顶部会出现提示，点击 **Revert** 就能回到语言设置，改选英语或其他语言。

## 找不到语言菜单，先检查版本

12 月 22 日，Antigravity 桌面版 v2.43.0 开始分批推送多语言界面。部分已登录的老用户打开「外观」时看不到「语言」选项，需要退出账号再登录才能看到。12 月 24 日发布的 **v2.43.1** 修复了这个问题。

打开「设置 → 常规」，滚动到底部查看「应用版本」。下图中的版本号是 2.43.0，遇到菜单缺失的用户可以更新到 v2.43.1 或更高版本。

![Google Antigravity 简体中文常规设置页，底部显示应用版本 2.43.0](https://images.51allai.com/blog/google-antigravity-chinese-ui-chinese-settings_20261225_212009.jpg)

## 网页端也能切换，手机端跟随系统

在 [Antigravity 网页端](https://antigravity.google.com/) 远程控制电脑上的任务时，也可以从「设置 → 外观 → 语言」选择中文。手机应用跟随设备语言，Antigravity IDE 跟随代码编辑器的显示语言。命令行工具 Antigravity CLI 目前只提供英文界面。

语言设置会改变菜单、按钮和标签。智能体则跟随你提问时使用的语言。即使保留英文界面，也可以直接用中文让它解释一段代码。
