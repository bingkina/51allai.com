---
title: Codex Cloud 支持跨设备续接任务，电脑休眠也能跑测试
permalink: posts/2026/12/codex-cloud-tasks/
tags: [openai, codex, chatgpt]
sources:
  - name: OpenAI Developers · Run coding tasks in the cloud
    url: https://developers.openai.com/codex/cloud/
  - name: OpenAI Developers · Cloud environments
    url: https://developers.openai.com/codex/environments/cloud-environments
  - name: OpenAI Help Center · Using Codex Cloud
    url: https://help.openai.com/en/articles/20001545-using-codex-cloud
date: 2026-12-29 09:38:48
categories: 智能体
description: Codex Cloud 在 OpenAI 托管的电脑上运行编程任务，本机休眠后仍能继续测试。用户可从网页或桌面端选择云端环境，再用手机查看结果。每个任务都有独立的工作区，换设备时要打开原任务才能接着修改未提交的代码。
cover: https://images.51allai.com/blog/codex-cloud-cover_20261229_094522.png
---

> Codex Cloud 可以在本机休眠后继续改代码、跑测试。用户在网页或桌面端发起云端任务后，可以用手机打开同一任务，查看测试结果或要求 Codex 继续修改。
![Codex Cloud 跨设备编程与云端测试](https://images.51allai.com/blog/codex-cloud-cover_20261229_094522.png)

合上笔记本之前，先看任务跑在哪台电脑上。使用[手机远程操控 Codex](/posts/2026/05/openai-codex-mobile-chatgpt/) 时，执行命令的仍是自己的电脑。选择 Cloud 后，代码和测试都在 OpenAI 托管的电脑上运行。

## 从哪里启动云端任务

登录 ChatGPT，在网页版或桌面应用中新建对话，打开 **Work in** 菜单，选择 **Cloud**。能否使用云端功能取决于订阅方案和工作区权限。

![Codex 的 Work in 菜单中选择 Cloud 和默认环境](https://images.51allai.com/blog/codex-cloud-menu_20261229_094526.png)

如果列表里有 **Default environment**（默认环境），可以先不选代码仓库，直接交给 Codex 一个小任务。例如，“写一个统计每月订单金额的脚本，用三条跨月的样例订单测试，把每个月的合计列出来。”

要在已有项目里修复问题，可以在网页或桌面端选择 **Create environment**，选好代码仓库，配置项目需要的软件包、工具和网络权限，测试通过后发布环境。以后在手机上打开 Codex，就能选用这套配置。

## 换设备时，打开原任务还是新建任务

假设 Codex 已经改了订单统计脚本，还有一项测试没通过。想让它接着排查，就在手机上打开原任务。即使选择同一个环境，新建任务也会得到独立的工作区，里面没有上个任务尚未提交的修改。

如果测试失败是因为环境里少装了软件包，更新并重新发布环境后，要用新任务验证配置。已有任务会保留原来的状态，先把需要保留的代码改动提交到版本库。

默认情况下，从最近一次发起新一轮对话或恢复任务算起，云端虚拟机的状态最多可恢复 **7 天**。这个期限指的是运行代码时的机器状态，聊天记录的保留时间另算。
