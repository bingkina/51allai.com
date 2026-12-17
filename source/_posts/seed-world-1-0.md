---
title: 字节跳动发布 Seed-World 1.0 预览版，一张图生成可交互场景
permalink: posts/2026/12/seed-world-1-0/
tags: [bytedance, doubao-seed, seed-world, volcengine, model-release]
sources:
  - name: 火山方舟模型发布公告
    url: https://console.volcengine.com/ark/region:cn-beijing/docs/model-release-announcement
    note: 模型 ID、预览版邀测与实时交互方式
  - name: 火山方舟 Doubao-Seed-World-1.0 接入教程
    url: https://console.volcengine.com/ark/region:cn-beijing/docs/seed-world-1-0
    note: 输入与输出规格、交互限制、浏览器支持及演示素材
  - name: 火山方舟世界模型计费说明
    url: https://console.volcengine.com/ark/region:cn-beijing/docs/model-pricing#world-models
    note: 初始化与实时交互的计费项、用量估算和价格查询入口
  - name: 新华网火山引擎 FORCE 大会报道
    url: https://www2.xinhuanet.com/tech/20261216/7e9247ce38114fc1bdc0d2569e20eefe/c.html
    note: 12 月 16 日大会亮相与单图交互演示
  - name: 科创板日报火山引擎 FORCE 大会现场体验
    url: https://www.cls.cn/detail/2564098
    note: 大会现场发布、键鼠与轨迹控制体验和一分钟会话
date: 2026-12-17 12:38:18
categories: 多模态
description: 字节跳动发布豆包世界模型 Seed-World 1.0 预览版，一张图或一段文字就能生成可实时操作的场景。单次交互最长 60 秒，结束后可导出 720p 视频。本文介绍键鼠与拖拽操作、火山方舟 API 邀测和计费方式。
cover: https://images.51allai.com/blog/seed-world-1-0-cover_20261217_124250.png
---

> 12 月 16 日，字节跳动在火山引擎 FORCE 原动力大会上发布豆包世界模型 Seed-World 1.0 预览版。用一张图或一段文字就能创建场景，进入后可以用键鼠移动、用指令改变画面。单次交互最长 60 秒，火山方舟 API 现阶段采用邀测。
![豆包 Seed-World 1.0 封面，参考图片与可实时探索的山间场景示意](https://images.51allai.com/blog/seed-world-1-0-cover_20261217_124250.png)

## 一张图可以作为场景的起点

创建场景时，可以单独提交一段文字或一张图片，也可以同时提交两者。图片会作为进入场景时看到的第一帧。进入后，按 W、A、S、D 移动，用鼠标调整视角，也可以输入「让天色变暗」。模型会根据这些操作实时生成后续画面和声音。

在一段厨房演示里，操作者用键盘让背包客走到打碎的鸡蛋旁，再输入指令让角色抬脚查看鞋底。画面中，角色的鞋底沾上了蛋液。

![火山方舟 Seed-World 1.0 厨房演示，画面显示移动键与让角色抬脚的文字指令](https://images.51allai.com/blog/seed-world-1-0-keyboard-demo_20261217_124255.png)

也可以用鼠标在画面上画出角色或物体的运动轨迹。比如在三棱镜演示中，棱镜沿拖拽轨迹转动，投在纸上的光带随之变化。

![火山方舟 Seed-World 1.0 三棱镜演示，青色线标出拖拽轨迹](https://images.51allai.com/blog/seed-world-1-0-drag-demo_20261217_124300.png)

## 单次交互最长 60 秒，可导出视频和操作记录

单次交互最长 60 秒。结束后可以导出 720p、16:9、每秒 24 帧的 MP4 录制，以及一份 JSONL 操作记录。这份记录用文本逐条保存交互事件。同一个场景的初始状态可以保留 7 天，期间可开多次独立会话，适合从同一起点尝试不同走法或指令。

[Seedance 2.6](/posts/2026/12/seedance-26-flagship-flash/) 接收提示词和参考素材后生成一段成片。Seed-World 在会话中持续接收操作，导出的视频记录的是这一次探索过程。

## 火山方舟 API 采用邀测，初始化与交互分别计费

开发者需要联系火山引擎客户经理申请邀测权限。模型 ID 为 `doubao-seed-world-1-0-preview-261215`。获得权限后，开发者可以通过 API 创建场景，再把交互接入网页。网页端支持 Chrome 97 及以上版本。

费用由两部分组成。创建场景时按次收取初始化费，实时交互以 token 为单位计费。以 1280 × 720、每秒 24 帧计算，交互 60 秒的用量约为 129.6 万 token。获邀用户可以在方舟控制台的模型详情页查看单价。
