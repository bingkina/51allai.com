---
title: Google 发布 Lyria 4，支持用哼唱编曲和分轨编辑
permalink: posts/2026/12/google-lyria-4/
tags: [google, lyria, audio-generation, model-release, pricing]
sources:
  - name: Google DeepMind Lyria 4 发布公告
    url: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/
    note: 发布日期、歌曲大纲、录音参考、局部编辑与开放入口
  - name: Google Flow Music 上线 Lyria 4 公告
    url: https://blog.google/innovation-and-ai/models-and-research/google-labs/introducing-lyria-4/
    note: 哼唱转乐器、录音上传、分轨和歌词编辑
  - name: Google Flow Music 帮助中心
    url: https://support.google.com/flow/answer/17083868
    note: 支持地区、年龄要求和登录方式
  - name: Google Flow Music 歌曲创作指南
    url: https://support.google.com/flow/answer/17084348
    note: 网页端新建会话、录音与上传音频的操作路径
  - name: Google Flow Music 产品页
    url: https://www.flowmusic.app/
    note: Lyria 4 入口、每日免费积分和分轨导出
  - name: Gemini API 12 月 15 日更新记录
    url: https://aistudio.google.com/docs/changelog#12-15-2026
    note: Lyria 4 正式开放、输出规格、编辑方式与旧版模型
  - name: Gemini API Lyria 4 模型文档
    url: https://aistudio.google.com/docs/models/lyria-4
    note: 模型 ID、版本、输入限制和输出格式
  - name: Gemini API 音乐生成与编辑文档
    url: https://aistudio.google.com/docs/music-generation
    note: 音频参考限制和逐轮编辑计费规则
  - name: Gemini API 定价
    url: https://aistudio.google.com/docs/pricing#lyria-4
    note: Lyria 4 每次请求 0.10 美元及 Lyria 3.5 价格对照
date: 2026-12-17 11:17:29
categories: 多模态
description: Google 发布音乐模型 Lyria 4，可用哼唱或乐器录音编曲，最长生成 5 分钟，也能单独修改副歌或替换鼓轨。本文梳理 Flow Music 免费入口、Gemini 应用预览范围，以及 Gemini API 每轮 0.10 美元的计费方式。
cover: https://images.51allai.com/blog/google-lyria-4-cover_20261217_112402.png
---

> 12 月 15 日，Google 发布音乐生成模型 Lyria 4。在 Google Flow Music 里，可以用一段哼唱或乐器录音编曲，生成最长 5 分钟的歌曲，也可以单独改副歌、换鼓轨。Gemini API 已开放，每次生成或编辑收费 0.10 美元。
![Google Lyria 4 封面，录音麦克风与分层音频波形](https://images.51allai.com/blog/google-lyria-4-cover_20261217_112402.png)

## 一段哼唱可以变成乐器旋律

在 Google Flow Music 里，可以上传自己录下的哼唱，让 Lyria 4 把旋律交给钢琴等乐器演奏。也可以上传一段吉他录音或鼓循环，让模型围绕这段录音补上其他乐器。人声录音上传的开放范围因地区而异。

生成音频前，Lyria 4 会先排出歌曲大纲，给主歌、副歌等段落标上时间，并安排速度、乐器和歌词。歌曲时长约为 45 秒至 5 分钟。[上一代 Lyria 3.5](/posts/2026/09/google-lyria-35-gemini-api/) 在 Gemini 中提供最长 3 分钟的歌曲。

## 可以只改副歌，也能单独换鼓轨

如果只想改副歌的某句歌词，可以选中对应时间段，要求 Lyria 4 重写这句并保留原旋律。要改整首歌的某件乐器，可以指定分轨，例如保留人声和贝斯，单独替换鼓轨。分轨就是从混合后的歌曲中拆出来的人声、鼓或贝斯等音轨，可以分别试听，也可以导出到其他软件继续混音。

![Google Flow Music 官方界面示意，歌曲拆分为鼓、贝斯、人声等音轨](https://images.51allai.com/blog/google-lyria-4-flow-music-stems_20261217_112406.webp)

## Flow Music 提供免费积分，Gemini 应用先向 Ultra 用户预览

年满 18 岁且身处支持地区的用户，可以用 Google 账号免费登录 [Google Flow Music](https://www.flowmusic.app/)。免费方案每天补充积分。打开网页端的新会话后，可以在输入框下方添加音频文件，或用麦克风直接录一段旋律。

Google AI Studio 的 Music Playground 也提供生成和编辑入口。Gemini 应用先向符合条件的 Google AI Ultra 订阅用户推出早期预览，歌曲编辑功能将后续开放。

## Gemini API 每轮 0.10 美元，生成和编辑分开计费

开发者可在 Gemini API 的 `v1beta` 接口调用 `lyria-4`。上传的参考音频须为纯器乐 WAV 或 MP3，时长至少 3 秒。输出为 48 kHz 立体声，默认是 MP3，也可选未压缩的 WAV。

Lyria 4 仅在 API 付费层提供，价格为每次请求 0.10 美元。生成一首歌、改一次副歌、再换一次鼓轨，共计 0.30 美元。被安全过滤拦截且未返回音频的请求不收费。Lyria 3.5 的 API 仍可调用，单次生成收费 0.08 美元。
