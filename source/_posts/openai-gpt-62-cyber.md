---
title: OpenAI 发布 GPT-6.2 Cyber，向部分 Daybreak Red 客户开放
permalink: posts/2026/12/openai-gpt-62-cyber/
tags: [openai, daybreak, security, codex, aws]
sources:
  - name: OpenAI — Introducing GPT‑6.2 Cyber and cyber-critical models in Daybreak
    url: https://openai.com/index/introducing-gpt-6-2-cyber/
  - name: OpenAI models for cybersecurity
    url: https://openai.com/daybreak/access/
  - name: OpenAI Daybreak - Trusted Access
    url: https://help.openai.com/en/articles/20001258-openai-daybreak-trusted-access
date: 2026-12-22 09:51:11
categories: 大模型
description: OpenAI 发布网络安全模型 GPT-6.2 Cyber。Daybreak Red 客户需另获批准，才能在 Codex 中使用或通过 OpenAI API 接入内部工具。个人可申请的 Daybreak Blue 不包含这款模型。
cover: https://images.51allai.com/blog/gpt-62-cyber-cover_20261222_095439.png
---

> 12 月 21 日，OpenAI 发布网络安全模型 GPT-6.2 Cyber，向部分 Daybreak Red 客户开放。即使团队已有 Red 权限，使用这款模型仍需单独获批。个人可申请的 Daybreak Blue 不包含 GPT-6.2 Cyber。
![OpenAI 发布 GPT-6.2 Cyber，向部分 Daybreak Red 客户开放](https://images.51allai.com/blog/gpt-62-cyber-cover_20261222_095439.png)

## 没有源代码也能检查软件

软件发布前，工程师拿到的可能只有编译好的程序。比如，设备厂商提供了固件更新包，却没有附上源代码。GPT-6.2 Cyber 可以直接分析这类文件，查找安全漏洞、编写修复补丁，再检查补丁能否解决原来的问题。

获批团队可以直接在 Codex 中使用 GPT-6.2 Cyber，也可以通过 OpenAI API 把模型接入内部工具。两种方式都不要求安装 Daybreak 插件。OpenAI 在月初[预告的 Amazon Bedrock 接入渠道](/posts/2026/12/gpt-62-cyber-bedrock/)也已向部分客户开放。

## 企业和个人分别能申请什么权限

Daybreak 是 OpenAI 面向网络安全团队和研究人员的产品系列。企业申请 Blue 时，ChatGPT 工作区或 API 组织的所有者可在「Status & Access」页面提交申请。Red 采用邀请制，组织负责人可以联系 OpenAI 客户经理，或通过[企业申请入口](https://openai.com/daybreak/access/#for-my-organization)联系销售团队。

![OpenAI 网络安全模型权限对照表，GPT-6.2 Cyber 在 Daybreak Red 下需额外批准](https://images.51allai.com/blog/gpt-62-cyber-access_20261222_095442.png)

与 GPT-6.2 Cyber 不同，所有 Red 客户都可以使用 [GPT-6.3 Astra](/posts/2026/12/openai-gpt-63-astra/) 处理更多安全任务。模型会减少对这类请求的拒绝，部分进攻性操作仍受限制。

个人可以通过 [Daybreak 访问页面](https://openai.com/daybreak/access/)申请 Blue。获批后，用申请时的 ChatGPT 账号登录 Codex 即可。个人授权不含 API 调用权限，也不支持用 API 密钥登录 Codex 使用 Blue。
