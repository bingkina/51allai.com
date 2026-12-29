---
title: Codex Cloud 支持在 iPhone 上编写和预览 iOS App
permalink: posts/2026/12/codex-cloud-iphone-preview/
tags: [openai, codex, chatgpt]
sources:
  - name: OpenAI Help Center · Using Codex Cloud
    url: https://help.openai.com/en/articles/20001545-using-codex-cloud
  - name: OpenAI Developer Community · Build and preview iPhone apps from your iPhone
    url: https://community.openai.com/t/build-and-preview-iphone-apps-from-your-iphone/1450446
date: 2026-12-29 09:57:20
categories: 智能体
description: 在 iPhone 上向 Codex Cloud 描述想做的 iOS App，就能让它写代码，再从对话打开私密链接，在浏览器里试用。预览支持部分 SwiftUI 功能，构建、签名和安装原生 App 仍需配有 Xcode 的 Mac。
cover: https://images.51allai.com/blog/codex-iphone-preview-cover_20261229_100006.png
---

> 在 iPhone 上就能让 Codex Cloud 编写 iOS App，点开预览试用，再回到对话里要求修改。想把原生 App 装到手机上，仍需用 Mac 和 Xcode 完成构建和签名。
![Codex Cloud 支持在 iPhone 上编写和预览 iOS App](https://images.51allai.com/blog/codex-iphone-preview-cover_20261229_100006.png)

给滑雪游戏加一个后空翻，改完怎么知道好不好用？在 OpenAI 的演示中，用户只提了一句要求，Codex 就修改了负责滑雪动作的 Tricks.swift 文件。用户可以在对话旁的预览里操控滑雪者，试试新动作。

![Codex 修改 Tricks.swift 并在对话旁预览 iOS 滑雪游戏](https://images.51allai.com/blog/codex-iphone-preview-demo_20261229_100009.png)

## 在 iPhone 上试做一个 App

这项预览功能面向已开通 Codex Cloud 的 ChatGPT Plus、Pro 和 Business 用户。使用团队工作区时，管理员也可以控制云端访问权限。

在手机上打开 Codex，选择已准备好的[云端环境](/posts/2026/12/codex-cloud-tasks/)，新建任务。说清楚想做什么，再加一句“请生成预览”。例如：

> 做一个 iPhone 购物清单。输入商品名就能添加，点一下商品就划掉它，顶部显示还有几件没买。请生成可交互的预览。

用创建该云端环境的账号登录，打开对话里的私密链接，就能在手机浏览器里试用。可以先添加两件商品，划掉其中一件，看顶部的数字有没有变成 1。如果误点后没法恢复，就在原对话里补一句“再点一次已划掉的商品，把它放回待购清单”。

## 浏览器里能试到哪一步

SwiftUI 是苹果用来搭建应用界面的开发框架。云端预览支持其中一部分功能，可以查看 iPhone 和 iPad 布局，暂不支持 Apple Watch 和 Android 预览。

试用购物清单时，打开链接就能检查按钮和计数器。要让清单像其他 App 一样从 iPhone 主屏幕启动，还得在 Mac 上用苹果的开发工具 Xcode 把代码编译成原生 App，完成签名后再安装到手机。
