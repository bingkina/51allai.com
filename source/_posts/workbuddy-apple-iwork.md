---
title: 腾讯 WorkBuddy 接入 Keynote 讲演、Pages 文稿与 Numbers 表格
permalink: posts/2026/12/workbuddy-apple-iwork/
tags: [tencent, workbuddy, apple, desktop-agent, product-update]
sources:
  - name: Apple 创作坊 10 月更新公告
    url: https://www.apple.com.cn/newsroom/2026/10/apple-creator-studio-adds-powerful-new-ai-features-and-even-more-creative-tools/
    note: 三款应用的 MCP 支持、macOS 版本和中国大陆订阅价格
  - name: Numbers 表格 Mac 版 App Store 版本记录
    url: https://apps.apple.com/cn/app/numbers-%E8%A1%A8%E6%A0%BC-%E5%88%B6%E4%BD%9C%E7%94%B5%E5%AD%90%E8%A1%A8%E6%A0%BC/id361304891?platform=mac
    note: 16.0 版本及订阅用户的第三方 MCP 编辑支持
  - name: 中新经纬 WorkBuddy 接入苹果办公应用报道
    url: https://www.jwview.com/jingwei/html/12-08/699936.shtml
    note: 12 月 8 日发布、设备要求与连接器入口
  - name: IT之家 WorkBuddy 接入苹果办公应用报道
    url: https://www.ithome.com/1/038/783.htm
    note: 已打开文件的读写范围、保存方式与 WorkBuddy 连接器截图
  - name: 7 Red Bits 苹果办公应用 MCP 设置实测
    url: https://7redbits.com/2026/11/19/apple-pages-numbers-keynote-mcp-setup/
    note: 应用端启用步骤、授权流程和订阅要求
date: 2026-12-09 11:19:32
categories: 智能体
description: 腾讯 WorkBuddy 接入 Keynote 讲演、Pages 文稿与 Numbers 表格，可在 Mac 上直接读取和编辑已打开的文件。启用连接器需要 macOS 27 或更高版本及 Apple 创作坊订阅，修改完成后在原应用保存。
cover: https://images.51allai.com/blog/workbuddy-apple-iwork-cover_20261209_141326.png
---

> 12 月 8 日，腾讯 WorkBuddy 宣布接入 Keynote 讲演、Pages 文稿与 Numbers 表格。Mac 用户授权后，可在 WorkBuddy 对话里指定要改的内容，改动会显示在原应用窗口。连接器处理的是已经打开的文件，改完由用户保存。
![WorkBuddy 连接 Keynote 演示文稿、Pages 文稿和 Numbers 表格示意图](https://images.51allai.com/blog/workbuddy-apple-iwork-cover_20261209_141326.png)

## 在 Mac 上开启三款应用的连接器

使用这项功能需要搭载 Apple 芯片的 Mac，系统为 macOS 27 或更高版本。要连接的应用需更新到 16.0 或更高版本，并有有效的 Apple 创作坊订阅。中国大陆的标准订阅价为每月 38 元或每年 380 元。

[WorkBuddy 是腾讯的桌面办公智能体](/posts/2026/03/tencent-workbuddy-desktop-agent/)。它通过苹果提供的 MCP（模型上下文协议）连接这三款应用。你可以把 MCP 理解为一套让 AI 工具读取和修改应用内容的接口。

先在要连接的苹果应用里打开文件，再到该应用的设置中启用 MCP。打开 WorkBuddy 侧栏的「专家·技能·连接器」，切到「连接器」，搜索并启用 **Keynote MCP**、**Pages MCP** 或 **Numbers MCP**。苹果应用弹出授权窗口时，选择允许连接。

![WorkBuddy 连接器页面上的 Pages MCP、Numbers MCP 和 Keynote MCP](https://images.51allai.com/blog/workbuddy-apple-iwork-connectors_20261209_141329.png)

## 幻灯片、段落和单元格都可指定修改

同时打开多份文件时，在对话里写明文件名和处理范围。比如，可以让 WorkBuddy 先为 Keynote 里第三张幻灯片拟一个更短的标题，确认措辞后更新这一页。在 Pages 中，可以先让它概括文稿，再请它重写开头一段，或统一全文的日期格式。

在 Numbers 中，可以让 WorkBuddy 从打开的进度表里找出状态为「进行中」的事项和负责人。需要汇总时，可以指定单元格范围，让它将求和公式写入指定空格，再读取该单元格核对公式和显示结果。

新建、打开、另存和导出文件仍在原应用中完成。修改后回到对应窗口核对内容，再按 `⌘S` 保存。
