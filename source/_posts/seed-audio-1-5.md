---
title: 火山引擎发布 Seed Audio 1.5，新增视频配声和音频分轨
permalink: posts/2026/11/seed-audio-1-5/
tags: [bytedance, doubao-seed, audio-generation, model-release]
sources:
  - name: Dreamina — Seed Audio 1.5 产品页
    url: https://dreamina.capcut.com/ai-model/seedaudio-1-5
    note: 视频参考、音轨和时间控制，以及正文中的视频配声示意图
  - name: Dreamina — Seed Audio 1.5 上线公告
    url: https://x.com/dreamina_ai/status/2127302510985744881
    note: 网页端发布、按提示词提取音轨及 30 种语言的翻配能力
  - name: BytePlus ModelArk — Seed Audio 1.5 节点文档
    url: https://byteplus-sa.github.io/ComfyUI-BytePlus-ModelArk/nodes/seed-audio-1-5/
    note: 视频配声、6 段参考音频、30 种翻配目标语言、分轨和节点截图
  - name: 火山引擎 — Seed Audio 1.5 营销资源合作计划
    url: https://docs.volcengine.com/docs/doubao-voice/audio1-5marketingplan?lang=zh
    note: 11 月 30 日官宣和 12 月 2 日计划正式上线的日期
  - name: 火山引擎 — Seed Audio 1.0 音频生成接口
    url: https://docs.volcengine.com/docs/doubao-voice/audio-generation-http?lang=zh
    note: 上一代单次最长 120 秒
  - name: IT之家 — Seed Audio 1.5 发布报道
    url: https://www.ithome.com/1/034/440.htm
    note: 发布日期、单次音频生成上限与火山方舟接入安排
  - name: 即梦 AI — 会员活动与积分消耗说明
    url: https://jimeng.jianying.com/
    note: 即梦上线和会员活动期间的输入方式折算价格
date: 2026-11-30 19:24:37
categories: 多模态
description: 火山引擎发布 Seed Audio 1.5，支持参考视频生成对白、配乐和音效，单次最长 6 分钟。新版可提取人声、音乐等独立音轨，也支持 30 种目标语言的视频翻配。即梦已接入，火山方舟 API 计划 12 月 2 日上线。
cover: https://images.51allai.com/blog/seed-audio-1-5-cover_20261130_193153.png
---

> 11 月 30 日，火山引擎发布 Seed Audio 1.5。新版可参考视频画面生成对白、配乐和音效，也能把已有音频拆成独立轨道。单次音频生成最长 6 分钟，视频翻配支持 30 种目标语言。即梦已接入，火山方舟 API 计划 12 月 2 日上线。
![Seed Audio 1.5 视频配声与对白、配乐、音效分轨示意](https://images.51allai.com/blog/seed-audio-1-5-cover_20261130_193153.png)

## 上传视频，按画面生成声音

[Seed Audio 1.0](/posts/2026/07/bytedance-seed-audio-1/) 已经能把对白、配乐和音效合成一段音频。1.5 新增视频参考，可以把画面和文字指令一起交给模型。例如给一段雨夜街景配声，可以指定人物的台词，写明何时加入脚步声、雨声和配乐。需要让多个角色用不同声音说话时，最多可以提供 6 段参考录音。

![Dreamina 的 Seed Audio 1.5 视频配声示意图，展示视频画面与生成的音频波形](https://images.51allai.com/blog/seed-audio-1-5-dreamina-video_20261130_193156.png)

单次音频生成上限从 **2 分钟延长到 6 分钟**。提示词可用时间戳指定声音出现的位置，比如让开门声在第 4 秒响起，配乐在对白结束后进入。

## 分轨和翻配用来处理已有素材

分轨可以把一段混合音频拆出人声、背景音乐和音效，也可以用文字指定想提取的声音。拿到单独的轨道后，可以在剪辑软件里调低配乐或替换一段对白，再把各轨混合起来。

翻配是给已有对白的视频换一种语言。可把中文或英文视频翻配成法语、日语等 **30 种目标语言**。在 BytePlus ModelArk 的 ComfyUI 节点中，翻配还可以输出字幕文件，便于后期校对。

## 即梦已接入，火山方舟 API 计划 12 月 2 日上线

创作者可在[即梦](https://jimeng.jianying.com/)使用 Seed Audio 1.5，也可从 [Dreamina 产品入口](https://dreamina.capcut.com/ai-model/seedaudio-1-5)进入。即梦在 11 月 30 日至 12 月 14 日的会员活动中按档位提供积分消耗折扣。以活动价 2599 元的高级会员年卡为例，使用视频参考时折算为每分钟 1.75 元，其余参考输入折算为每分钟 0.35 元。

用 ComfyUI 制作工作流的开发者，可以在 BytePlus ModelArk 节点包中选择 Seed Audio 1.5 的 `video to audio` 模式，接入视频素材并写下配声要求。节点使用 BytePlus ModelArk 的 API Key，可按需返回音频和带有生成音轨的视频。

![BytePlus Seed Audio 1.5 的 ComfyUI 节点，展示视频转音频模式、提示词输入和音视频输出](https://images.51allai.com/blog/seed-audio-1-5-comfyui-video_20261130_193159.webp)
