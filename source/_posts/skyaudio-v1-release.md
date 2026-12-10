---
title: 昆仑万维发布 SkyAudio-V1，可按文字指令修改录音
permalink: posts/2026/12/skyaudio-v1-release/
tags: [kunlun, skywork, skyaudio, audio-generation, model-release]
sources:
  - name: Skywork AI — SkyAudio-V1 项目仓库与演示
    url: https://github.com/SkyworkAI/SkyAudio-V1
    note: 发布日期、功能范围、影视音频演示及托管 API 的接入流程
  - name: SkyAudio-V1 技术报告
    url: https://arxiv.org/abs/2612.11830
    note: 音频理解、生成时长、多语言语音和参考音频编辑
  - name: Skywork AI — SkyAudio-EditBench 数据集
    url: https://huggingface.co/datasets/Skywork/SkyAudio-EditBench
    note: 74 项任务、2220 条样例及原音频与目标音频
  - name: Mureka — SkyAudio 中国站
    url: https://platform.mureka.cn/skyaudio
    note: SkyAudio API 的国内入口
  - name: Mureka 中国站 — API 定价
    url: https://platform.mureka.cn/pricing
    note: SkyAudio 的小时标价与按秒计费单位
  - name: 雷峰网 — SkyAudio 发布报道
    url: https://www.leiphone.com/category/ai/ZenOBwv8HI83sy4x.html
    note: 国内 API 发布时的内测申请方式及编辑输入规格
  - name: 证券时报 — SkyAudio 发布报道
    url: https://stcn.com/article/detail/4372859.html
    note: 12 月 9 日发布及同期公开编辑评测基准
date: 2026-12-10 09:29:04
categories: 多模态
description: 昆仑万维发布 SkyAudio-V1，把语音、音乐、音效和环境声的理解、生成与编辑放进同一个模型。创作者可以用文字生成最长 5 分钟的音频，也可以指定要修改的台词或音效。国内接入走 Mureka API，按秒计费。
cover: https://images.51allai.com/blog/skyaudio-v1-release-cover_20261210_093611.png
---

> 2026 年 12 月 9 日，昆仑万维旗下 Skywork AI 发布 SkyAudio-V1。这个模型能转写录音里的对白，也能按文字描述生成最长 5 分钟的音频，或按指令修改现有录音。国内开发者可通过 Mureka 申请 API 内测，平台标价为每小时 60 元。
![SkyAudio-V1 用文字指令编辑录音的波形示意图](https://images.51allai.com/blog/skyaudio-v1-release-cover_20261210_093611.png)

## 一段文字可以同时描述对白和环境声

在一段影视演示里，提示词同时写了敲打窗户的雨声、远处的雷声，以及角色压低声音说的台词。这些声音可以由 SkyAudio-V1 一次生成。写多人对白时，可以分开指定角色的台词和语气，也可以标注台词或音效出现的时间。

![SkyAudio-V1 影视演示中的雨声、雷声提示词与角色对白](https://images.51allai.com/blog/skyaudio-v1-release-film-demo_20261210_093622.png)

单次可生成 3 秒到 5 分钟的音频。语音合成覆盖 400 多种语言及其变体，以及 26 种中文方言及地域变体。给模型一段已有录音，它也能转写对白或歌词，回答录音里有哪些乐器或声音事件。

## 修改录音时，可以指定哪些声音要保留

例如，一段采访录音里同时有对白和背景声，可以用指令指定要替换的那句话，并要求保留说话人的音色和背景声。也可以指定一段时间内要删掉的声音，或用参考录音提供想要的音色。一次编辑最多可输入 1 段待改的原录音和 3 段参考音频。

Skywork 同时公开了 **SkyAudio-EditBench**，一套包含 74 项编辑任务和 2220 条样例的测试集。每条样例配有原音频、中英文之一的编辑指令和供对照的目标音频。其中有一项要求去掉人群噪声，同时保留对白和其他音效。用这样的样例做测试，可以同时检查指定的声音是否被改动，以及周围的声音是否保留。

## Mureka 中国站按秒计费

开发者可通过 Mureka 中国站申请内测权限。取得权限后，用 API 密钥提交生成或编辑任务，拿到任务编号，再用编号查询进度并下载音频。模型在云端运行，接入时无需本地安装。

中国站的 SkyAudio 标价为 **60 元每小时**，计费单位是 1 秒。按这个标价折算，1 分钟约 1 元，5 分钟约 5 元。
