---
title: OpenAI 合并 ChatGPT 的 Chat 与 Work，工作工具移入对话
permalink: posts/2026/12/chatgpt-chat-work-merge/
tags: [openai, chatgpt, codex, ai-agents, product-update]
sources:
  - name: OpenAI 的 ChatGPT Work 公告及 12 月 14 日更新
    url: https://openai.com/index/chatgpt-for-your-most-ambitious-work/
    note: 公告日期、合并范围与 Codex 桌面入口
  - name: ChatGPT 的 Chat 与 Work 合并公告帖
    url: https://x.com/ChatGPT/status/2132537083780825269
    note: 公告发帖时间为北京时间 12 月 15 日凌晨
  - name: ChatGPT Learn 的 Chat 与 Work 合并指南
    url: https://learn.chatgpt.com/docs/whats-new/chat-and-work
    note: 网页、桌面与移动端的推送范围、推理滑块与共享额度
  - name: OpenAI 帮助中心的 Chat 与 Work 合并说明
    url: https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt
    note: 工作工具入口、自动提高推理开关、额度规则与旧对话位置
  - name: OpenAI 帮助中心的 ChatGPT Work 与 Codex 文档
    url: https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex
    note: 各套餐的推送状态、工作区测试权限与独立的 Codex 历史
  - name: ChatGPT Learn 的工作应用连接演示
    url: https://learn.chatgpt.com/training/walkthroughs/connect-your-apps
    note: 正文中的推理滑块画面截取自官方视频约 44 秒处
date: 2026-12-16 09:48:06
categories: 智能体
description: OpenAI 将 ChatGPT 的 Chat 与 Work 合并，Plus、Pro 和 Business 用户陆续收到更新。新版可在同一对话里提问、制作幻灯片或编辑云端文件。本文说明如何用推理滑块开启工作工具、关闭自动提高推理，以及找回旧 Work 对话。
cover: https://images.51allai.com/blog/chatgpt-chat-work-merge-cover_20261216_095433.png
---

> 北京时间 12 月 15 日，OpenAI 公布 ChatGPT 的 Chat 与 Work 合并。更新后的用户可以在同一对话里提问、制作幻灯片或编辑云端文件。点击输入框里的模型名称，选择中等或更高推理档位，即可手动调用原来 Work 标签页里的工具。
![ChatGPT 的 Chat 与 Work 合并至同一对话示意图](https://images.51allai.com/blog/chatgpt-chat-work-merge-cover_20261216_095433.png)

## 在输入框里选择中等推理，即可使用 Work 工具

收到更新后，ChatGPT 会移除独立的 Chat 和 Work 标签页。比如，你可以先让 ChatGPT 梳理会议纪要，再接着让它把结论做成幻灯片，两个步骤都在原对话中完成。

要直接调用 Work 工具，点输入框里的模型名称，打开推理滑块并选择 **中等（Medium）或更高档位**。这些档位可用于制作幻灯片、搭建网站、创建或编辑云端文件，也能通过 ChatGPT 内置的浏览器在网页上执行操作。任务结束后，可以随时在同一对话里切回 **即时（Instant）**。

![ChatGPT 官方演示中输入框下方展开的推理滑块](https://images.51allai.com/blog/chatgpt-chat-work-merge-reasoning-slider_20261216_095436.png)

## 关闭自动提高推理后，仍可手动选择档位

从即时档开始对话时，ChatGPT 遇到较复杂的任务，可以自动提高推理档位，也可以先提出建议，等你同意后再开始。当前使用的模型和推理档位会显示在对话界面。

希望自己决定何时提高推理，可以打开 **设置 → 通用**，关闭 **Higher Intelligence**（自动提高推理）。关闭后，ChatGPT 仍可建议执行操作，你可以同意建议，或用输入框里的滑块手动选择档位。

## 自动升档也会用到 ChatGPT 与 Codex 的共享额度

Plus、Pro 和 Business 的 ChatGPT 与 Codex 使用同一份套餐额度。即时档的文字聊天不消耗这份额度，搜索网页或就上传的文件提问也可以继续用即时档。如果 ChatGPT 自动提高推理，或在对话中生成图片，相应步骤会计入共享额度。可在 **设置 → 用量** 查看余量和重置时间。额度用完后，仍可新开即时档对话。详见本站此前整理的 [ChatGPT 与 Codex 共享额度规则](/posts/2026/11/chatgpt-codex-shared-usage/)。

## 更新分批推送，旧 Work 对话可在原工作区查找

新版覆盖网页端、桌面端和移动端。Pro 和符合条件的自助订阅 Business 工作区已经可以使用，Plus 正在分批收到更新。符合条件的 Enterprise 工作区所有者可选择加入测试，并指定哪些角色可以使用。

如果界面还有两个标签页，可以从 **Work** 进入工作工具。

查找之前的 Work 对话时，先登录原账号并切到原工作区。桌面端可打开 **最近使用（Recents）** 或进入原项目，网页端和移动端可搜索对话或项目。只在本地电脑执行过的任务，需要回到那台电脑的桌面应用查找，保存过的文件可以到原文件夹查看。

如果要直接修改电脑上的原文件，需要在文件所在的电脑上打开桌面应用，并授予对应文件夹的保存权限。通过聊天上传的文件供 ChatGPT 读取的是副本。Codex 在桌面应用菜单中有独立入口，也有自己的对话记录。
