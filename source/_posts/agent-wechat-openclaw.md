---
title: Agent WeChat 接入 OpenClaw，可指定哪些微信群触发回复
permalink: posts/2026/12/agent-wechat-openclaw/
tags: [Agent WeChat, OpenClaw, 智能体]
sources:
  - name: Agent WeChat 项目与桌面端演示
    url: https://github.com/thisnick/agent-wechat
  - name: Agent WeChat 中文指南《智能体回复谁》
    url: https://github.com/thisnick/agent-wechat/blob/main/docs/src/content/docs/zh-cn/openclaw/access.mdx
  - name: OpenClaw 插件消息访问控制源码
    url: https://github.com/thisnick/agent-wechat/blob/main/packages/openclaw-extension/src/access-control.ts
  - name: Agent WeChat MIT 许可证
    url: https://github.com/thisnick/agent-wechat/blob/main/LICENSE
date: 2026-12-29 14:12:13
categories: 智能体
description: Agent WeChat 是一款第三方开源微信客户端，提供桌面应用、命令行和 OpenClaw 插件。插件默认关闭私聊和群聊回复，用户可指定群聊、发送者和 @ 条件。符合权限要求但没有 @ 的群消息，也可能在下次回复时传给智能体。
cover: https://images.51allai.com/blog/agent-wechat-cover_20261229_141451.png
---

> 用 Agent WeChat 接入 OpenClaw 后，可以只让项目群里的指定成员叫 AI 回答问题。即使设为有人 @ 才回复，智能体也可能读到此前的讨论。
![Agent WeChat 接入 OpenClaw 的微信群回复设置主题封面](https://images.51allai.com/blog/agent-wechat-cover_20261229_141451.png)

Agent WeChat 是一款采用 MIT 许可证的第三方开源微信客户端。用户可以在桌面应用里收发消息，也可以通过命令行或程序接口查询会话、发送消息。想让 AI 参与聊天，还需要给 OpenClaw 安装配套插件。

![Agent WeChat 桌面端引用消息并发送咖啡照片的演示](https://images.51allai.com/blog/agent-wechat-desktop_20261229_141454.jpg)

## 如何只让一个项目群触发回复

插件默认关闭私聊和群聊回复。假设你只想让项目负责人在一个群里调用智能体，可以保持私聊关闭，把群聊设为允许名单模式，再按群 ID 单独开启项目群。群 ID 是用来区分不同群聊的标识。

在这个群的配置里，把负责人加入发送者名单，保留默认的 @ 要求。这样，只有负责人在群里 @ 你登录的微信账号时，才会触发智能体回复。若关闭该群的 `requireMention` 选项，负责人平时发言也能触发回复。

## 没有 @ 的消息也可能成为上下文

假设负责人先发了一条“周五下午三点改到四点”，随后才 @ 你说“帮我写个改期通知”。插件可以把前一条消息一起交给智能体，让它知道时间从几点改到几点。

这是因为插件会保留该群中自智能体上次回复以来、通过权限检查的消息，供下一次 @ 时使用。决定哪些讨论可以交给 AI 时，除了设置 @ 条件，还要检查启用了哪些群、允许哪些成员发言触发回复。

## 从桌面端接入 OpenClaw

从[项目下载页](https://github.com/thisnick/agent-wechat/releases)安装桌面应用，选择 “Use this device” 在本机运行服务，添加微信账号并在手机上确认登录。已经使用 OpenClaw 的用户可以在终端安装插件，再选择要接入的账号并设置回复范围。

```bash
openclaw plugins install @agent-wechat/agent-wechat
```

Agent WeChat 由独立开发者维护，腾讯没有参与开发或为其背书。使用第三方客户端登录微信存在账号受限的风险。
