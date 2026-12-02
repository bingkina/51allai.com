---
title: 支付宝邀测 Alipay CLI，可在终端管理小程序发布
permalink: posts/2026/12/alipay-cli-mini-program/
tags: [alipay, mini-program, developer-tools, ai-agents]
sources:
  - name: 支付宝开放平台
    url: https://open.alipay.com/
    note: Alipay CLI 的邀测状态与官方入口
  - name: 支付宝 AI 开放平台 Alipay CLI 指南
    url: https://open.alipay.com/ai/ai-resource-center/cli-guide/alipay
    note: Alipay CLI 产品入口，需登录后查看
  - name: Alipay CLI 官方安装脚本
    url: https://opengw.alipay.com/alipaycli/install
    note: 安装入口、账号授权命令与帮助命令
  - name: Alipay CLI 官方发行清单
    url: https://opengw.alipay.com/alipaycli/manifest
    note: macOS、Linux 和 Windows 安装包与架构
  - name: 支付之家网 Alipay CLI 报道与操作图
    url: https://t.cj.sina.com.cn/articles/view/5816954579/15ab7aed300101jc7s
    note: 10 月 20 日报道、扫码授权、体验版、配套 Skill 与版本操作
  - name: 中小企业 IT 网 Alipay CLI 报道
    url: https://www.cbismb.com/aipay/article/Q7Sli1
    note: 10 月 20 日推出、提交审核、灰度发布与回滚
  - name: 支付宝文档中心 minidev 调用方式
    url: https://opendocs.alipay.com/isv/02q17l
    note: 原有支付宝小程序 CLI 的命令名和调用方式
  - name: 支付宝开发者学堂小程序提审、发布与运营
    url: https://open.alipay.com/portal/college/course/78001058/78001059
    note: 体验版、提审、灰度测试与正式上架流程
  - name: 支付宝服务商平台小程序备案通知
    url: https://partner.alipay.com/announcement/1
    note: 新上线的支付宝小程序需先完成备案
date: 2026-12-02 21:30:27
categories: 智能体
description: 支付宝邀测 Alipay CLI，开发者可在电脑终端创建小程序、上传代码、生成扫码体验版，并管理提审和发布。本文整理官方安装与扫码授权入口，说明 Codex 等 AI 编程工具如何通过配套 Skill 调用 CLI，以及小程序正式上架前要完成的步骤。
cover: https://images.51allai.com/blog/alipay-cli-mini-program-cover_20261202_213508.png
---

> 支付宝推出的 Alipay CLI 正在邀测。开发者可以在终端输入命令，创建小程序、上传代码并生成可扫码测试的体验版，也可以提交审核和管理发布。配套的开放平台 Skill 让 Codex 等 AI 编程工具可以调用这些命令。小程序正式上架仍需完成备案并通过审核。
![Alipay CLI 在终端管理小程序体验版与发布流程的插画](https://images.51allai.com/blog/alipay-cli-mini-program-cover_20261202_213508.png)

## 从上传代码到拿到体验版二维码

支付宝 AI 开放平台于 10 月 20 日推出 Alipay CLI。开发者可以用它创建小程序、填写配置，再上传代码生成体验版。拿到二维码后，可以用手机上的支付宝扫码测试。

平时维护小程序时，也可以用它查看版本列表和审核进度。审核通过后，开发者可以安排灰度发布，也就是先让一部分用户使用新版。需要撤回更新时，可以发起版本回滚。发布和回滚操作会要求开发者确认。

支付宝原有的小程序命令行工具 `minidev` 支持本地构建、真机预览和调试。Alipay CLI 还覆盖审核进度查询、灰度发布和回滚等平台管理操作。

## 安装后用支付宝扫码授权

[Alipay CLI 指南](https://open.alipay.com/ai/ai-resource-center/cli-guide/alipay)位于支付宝 AI 开放平台，登录后可查看。官方发行清单提供 macOS、Linux 和 Windows 安装包，其中 Windows 版面向 x86-64 处理器。

macOS 和 Linux 用户可以用支付宝提供的安装脚本，再用支付宝 App 扫码完成开发者账号授权。

```bash
curl -fsSL https://opengw.alipay.com/alipaycli/install | bash
alipay-cli auth login
```

![Alipay CLI 的安装命令、开发者扫码授权与小程序上架流程图](https://images.51allai.com/blog/alipay-cli-mini-program-workflow_20261202_213516.jpg)

## AI 写完代码后可以接着生成体验版

在 Qoder、Agentar 或 [Codex](/topics/codex/) 中安装支付宝开放平台 Skill 后，开发者可以直接描述小程序需求。Skill 是一套告诉 AI 如何使用工具的操作指引。以天气查询小程序为例，AI 可以先写代码，再调用 Alipay CLI 创建小程序、上传代码并生成体验版二维码。

开发者可以先扫码检查体验版，再提交审核。新小程序正式上架前需要完成备案，并通过支付宝的小程序审核。
