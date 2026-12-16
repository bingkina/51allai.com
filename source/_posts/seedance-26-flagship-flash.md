---
title: 字节跳动发布 Seedance 2.6，旗舰版支持 4K、Flash 版支持 1080p
permalink: posts/2026/12/seedance-26-flagship-flash/
tags: [bytedance, seedance, video-generation, model-release]
date: 2026-12-16 22:33:50
categories: 多模态
description: 字节跳动在火山引擎 FORCE 大会发布视频生成模型 Seedance 2.6。旗舰版最高支持 4K，Flash 版最高支持 1080p。两版单次可生成 4 至 30 秒视频，本文对比参考素材、剪辑功能、开放安排和 BytePlus 计费示例。
cover: https://images.51allai.com/blog/seedance-26-flagship-flash-cover_20261216_224753.png
sources:
  - name: 火山引擎 FORCE 原动力大会上海站
    url: https://www.volcengine.com/event/force-2612
    note: 大会日期与地点
  - name: 新华网 FORCE 大会报道
    url: https://www2.xinhuanet.com/tech/20261216/7e9247ce38114fc1bdc0d2569e20eefe/c.html
    note: 12 月 16 日发布 Seedance 2.6，开发者 API 计划近期上线
  - name: 爱范儿 FORCE 大会现场报道
    url: https://tech.ifeng.com/c/8ytzuvvoIez
    note: 旗舰版与 Flash 版发布、上线安排和现场幻灯片
  - name: Dreamina Seedance 2.6 产品介绍
    url: https://dreamina.capcut.com/seedance/seedance-2-6
    note: 预告状态、生成时长、多素材参考、同步音频和编辑示意
  - name: BytePlus ModelArk Seedance 2.6 Flash 模型卡
    url: https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-6-flash
    note: Flash 的分辨率、时长及任务类型
  - name: BytePlus ModelArk 视频生成定价文档
    url: https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-pricing?lang=en
    note: 旗舰版和 Flash 的支持分辨率、2.5 Flash 对照及两版的美元估算
  - name: 字节跳动 Seedance 2.5 发布公告
    url: https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5
    note: 上一代的单次时长和参考素材上限
---

> 12 月 16 日，字节跳动在上海火山引擎 FORCE 原动力大会上发布视频生成模型 Seedance 2.6。旗舰版最高支持 4K，Flash 版最高支持 1080p，两版单次可生成 4 至 30 秒视频。火山引擎计划在发布当周上线两个版本，开发者 API 将于近期开放。
![Seedance 2.6 旗舰版与 Flash 版封面，湖上小舟的连续分镜与音频波形](https://images.51allai.com/blog/seedance-26-flagship-flash-cover_20261216_224753.png)

## 旗舰版最高 4K，Flash 版增加 1080p

在 BytePlus ModelArk 上，旗舰版支持 720p、1080p 和 4K，Flash 版支持 720p 和 1080p。上一代 2.5 Flash 提供 480p 和 720p。这次用 Flash 生成视频时，分辨率上限提高到了 1080p。需要交付 4K 时，可以选旗舰版。

两版单次生成的时长都是 4 至 30 秒。[Seedance 2.5](/posts/2026/07/seedance-25-video-editing/) 的单次生成上限也是 30 秒。需要延续同一个镜头时，可以在已有视频的基础上多轮续接。

## 最多用 50 个参考文件，也能修改指定片段

Seedance 2.6 可以从文字直接生成视频，也可以指定开头画面，或同时指定首尾画面。旗舰模型一次可接收最多 30 张参考图、10 段参考视频和 10 段参考音频，与 2.5 旗舰模型的上限相同。以制作商品短片为例，可以用产品照片交代外观，用一段视频指定镜头运动，再提供参考音频。模型可以在同一次生成中输出画面和声音。

已有镜头可按时间点修改。比如，给一段动画里的角色加配饰，可以指定要修改的时刻。要接着拍下一个动作，则可以让模型根据已有片段向后延长。Flash 的模型卡也列出了参考生视频、视频编辑和延长。

![Dreamina 的 Seedance 2.6 视频编辑示意，角色在指定片段中戴上王冠](https://images.51allai.com/blog/seedance-26-flagship-flash-dreamina-edit_20261216_224758.png)

## 以 5 秒视频为例，Flash 的估算费用低约三分之一

BytePlus ModelArk 的计费示例采用 16:9 画幅、输出 5 秒且输入不含视频的条件。720p 下，旗舰版估算为每条 1.220 美元，Flash 版为 0.799 美元。1080p 下，两版分别是 3.013 和 1.993 美元。旗舰版 4K 的同条件估算为每条 4.860 美元。

如果上传参考视频，输入也会影响这笔费用。举例来说，同样输出 5 秒的 1080p 视频，加入一段 2 至 4 秒的参考视频后，旗舰版的估算为 3.237 美元，Flash 版为 2.187 美元。以上金额均为 BytePlus ModelArk 的美元计费示例。

## 两版计划在发布当周上线

火山引擎在大会上给出的安排是，旗舰版和 Flash 版计划在发布当周上线，开发者 API 将于近期开放，各地区的时间可能不同。[Dreamina 产品页](https://dreamina.capcut.com/seedance/seedance-2-6) 提供创作示例，页面主图标有「COMING SOON」。

![火山引擎 FORCE 大会现场公布 Seedance 2.6 和 Seedance 2.6 Flash 两个版本](https://images.51allai.com/blog/seedance-26-flagship-flash-force-launch_20261216_224802.jpg)
