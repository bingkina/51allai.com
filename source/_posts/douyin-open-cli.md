---
title: 抖音上线官方 CLI，扫码后可用 AI 查作品和发视频
permalink: posts/2026/12/douyin-open-cli/
tags: [douyin, bytedance, ai-agents, developer-tools]
sources:
  - name: 抖音开放平台上线公告
    url: https://developer.open-douyin.com/forum/synthesize/post/6b11b48ad8bbe09fad62690b
    note: 12 月 3 日上线、个人账号范围、登录有效期及三个工具的用途
  - name: 抖音开放 CLI 安装指南
    url: https://lf-aihub.douyinpic.com/obj/developer/douyin-open-cli/douyin-open-cli-installation-guide.md
    note: 安装平台、默认授权范围、登录与命令用法、写入确认
  - name: 抖音开放 CLI 1.0.5 发行清单
    url: https://lf-aihub.douyinpic.com/obj/developer/douyin-open-cli/SHA256SUMS-1.0.5
    note: macOS、Linux 与 Windows 的 x64 和 ARM64 安装包
  - name: 抖音 CLI 开放接口使用说明
    url: https://lf3-cdn-tos.draftstatic.com/obj/ies-hotsoon-draft/microapp/86028a46-aa98-44d8-96eb-7b6add11cbe9.html
    note: 第三方工具可访问的数据、撤回授权路径及已保存数据的处理方式
  - name: 抖音兴趣卡 CLI 安装指南
    url: https://lf3-static.bytednsdoc.com/obj/eden-cn/nuptubqnuhbo/interest-card-cli-installation-guide.md
    note: 独立安装方式、Node.js 要求、创作者中心授权与项目读取
  - name: 抖音兴趣卡产品介绍
    url: https://developer.open-douyin.com/forum/share/post/6b0ceac84a08e2f447d2a5f0
    note: 兴趣卡形态、AI 工坊首次使用入口和 CLI 操作示例
date: 2026-12-04 16:12:42
categories: 智能体
description: 抖音开放平台上线官方 CLI，个人账号扫码后可用 AI 工具查询作品、整理评论和投稿，登录一次有效 1 天。本文说明 macOS、Linux 和 Windows 的安装入口，列出扫码后第三方工具可读取的数据，并介绍如何撤回授权。
cover: https://images.51allai.com/blog/douyin-open-cli-cover_20261204_161711.png
---

> 12 月 3 日，抖音开放平台上线官方 CLI（命令行工具）。个人账号用抖音 App 扫码授权后，可以让 AI 工具读取自己的作品、起草评论回复，也可以审核投稿方案后再发视频。一次扫码登录有效 1 天。同批上线的还有 AI 分身 CLI 和兴趣卡 CLI。
![抖音官方 CLI 将作品查询和视频投稿接入 AI 工具的示意图](https://images.51allai.com/blog/douyin-open-cli-cover_20261204_161711.png)

## 查作品和评论，确认后再发视频

在支持运行命令的 AI 工具里，创作者可以让 AI 列出自己最近发布的视频和图文，按标题、发布时间和内容主题整理。也可以指定某条作品，让它读取评论并拟好回复，供自己过目。

要发布一段剪好的视频，可以先让 AI 整理标题、封面、话题和可见范围，确认方案后再投稿。发布、发评论这类会改动账号的操作需要确认。命令可以先加 `--dry-run` 预览，确认执行时再用 `--yes`。

## 安装后用抖音 App 扫码，每次登录有效 1 天

`douyin-open-cli` 提供 macOS、Linux 和 Windows 安装包，三种系统均有 x64 和 ARM64 版本。可以按指南自行安装，也可以把指南交给能执行终端命令的 AI 助手，请它安装 CLI 和配套 Skill。Skill 是一份操作指引，告诉 AI 在不同任务里该用哪条命令。[抖音开放 CLI 安装指南](https://lf-aihub.douyinpic.com/obj/developer/douyin-open-cli/douyin-open-cli-installation-guide.md)

安装后，在终端运行下面的登录命令，用抖音 App 扫码确认。登录后可用第二条命令列出近期作品，最多返回 10 条。抖音 CLI 目前面向个人账号，登录过期后要重新扫码。

```sh
douyin-open-cli auth login
douyin-open-cli video list --count 10
```

## 扫码会授予默认权限，可在抖音设置撤回

登录时会申请该版本的全部默认权限。授权后，第三方工具可读取作品、评论和个人资料，也能访问视频浏览记录、直播观看记录、关注列表和搜索历史。扫码前可以在授权页核对这些项目。

在抖音 App 的「设置 → 授权管理」中可以撤回授权。撤回后，抖音会停止向该工具提供数据。若工具此前已经保存了数据，需要向该工具的运营方申请删除。

## AI 分身可改人设，兴趣卡有独立工具

AI 分身 CLI 和 `douyin-open-cli` 共用安装指南，可以开通账号的 AI 分身、修改它的角色设定，并让分身参与评论等互动。

兴趣卡是抖音里的互动内容，读者可以答题、投票或做选择。第一次使用从抖音创作者中心的 AI 工坊进入。后续可安装独立的兴趣卡 CLI，让 AI 列出已有项目、把项目拉到本地修改，再到创作者中心查看效果。安装需要 Node.js 22 或更高版本，默认在浏览器确认创作者中心授权，也可选择扫码。[兴趣卡 CLI 安装指南](https://lf3-static.bytednsdoc.com/obj/eden-cn/nuptubqnuhbo/interest-card-cli-installation-guide.md)

![抖音开放平台演示 AI 助手调用兴趣卡 CLI 将 H5 页面制作成互动卡片](https://images.51allai.com/blog/douyin-open-cli-interest-card-demo_20261204_161717.png)

兴趣卡在抖音里的卡面和落地页样式，可以参看此前的[抖音 AI 工坊兴趣卡实测](/posts/2026/09/douyin-ai-workshop-interest-cards/)。
