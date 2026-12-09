---
title: Google 发布 Nano Banana 3，支持分层编辑和透明背景
permalink: posts/2026/12/google-nano-banana-3/
tags: [google, gemini, nano-banana, image-generation, pricing]
sources:
  - name: Google 发布 Nano Banana 3
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/
    note: 局部编辑、透明背景、分层 SVG 与透明贴纸示例
  - name: Gemini 应用新版图片编辑器
    url: https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/
    note: 年龄门槛、单次出图数量与自定义风格
  - name: Google Flow 接入 Nano Banana 3
    url: https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/
    note: 网页编辑器、图层处理以及原生和放大分辨率
  - name: Gemini API 发布记录
    url: https://aistudio.google.com/docs/changelog#12-08-2026
    note: 正式模型 ID、付费开放、PNG 图层和 SVG 输出
  - name: Gemini API 图像生成定价
    url: https://aistudio.google.com/docs/pricing#gemini-nano-banana-3
    note: 各分辨率的标准和批量输出费用，以及 2.1 版费率
  - name: Engadget 的 Nano Banana 3 发布报道
    url: https://www.engadget.com/2339490/google-nano-banana-3-can-generate-transparent-images/
    note: 核对发布时间、透明背景与分层功能
date: 2026-12-09 09:35:38
categories: 多模态
description: Google 发布 Nano Banana 3，可单独修改画面中的物体、拆分图层并输出透明 PNG。Gemini 免费用户也可使用，Gemini API 按量收费，1K 图片输出每张 0.0336 美元，最高可放大到 8K。
cover: https://images.51allai.com/blog/google-nano-banana-3-cover_20261209_093832.png
---

> 北京时间 12 月 9 日，Google 发布图像生成和编辑模型 Nano Banana 3。它可以改动图片中的单个物体，把图片拆成可分别编辑的图层，也能直接生成透明背景的 PNG。Gemini 开始向年满 18 岁的免费和订阅用户推送，付费 API 的 1K 图片输出价格仍是每张 0.0336 美元。
![Nano Banana 3 封面以陶壶、织物和图案示意分层及透明背景](https://images.51allai.com/blog/google-nano-banana-3-cover_20261209_093832.png)

## 可以只改一件物体，也能把整张图拆成图层

想给海报里的一件商品换色，可以点选物体、在图上涂画，或用文字指定要改的对象。提示词可以写入具体色号，也可以指定海报文字要用的字体。

要继续在设计软件里调整构图，可以将一张图拆成背景、物体和文字等分开的部分。模型会补画原先被物体挡住的背景。通过 Gemini API 一次可以拆出 3 至 6 张同画布尺寸的 PNG 图层。需要继续改字时，可在 Gemini API 或 Google Flow 中导出分层 SVG，这种文件能保留可改写、换字体和移动的文字。

模型也能直接生成透明 PNG，或把已有图片里的主体单独取出来，做成可以叠到其他画面上的贴纸、图标或商品图。

![Nano Banana 3 生成的六张透明背景贴纸示例](https://images.51allai.com/blog/google-nano-banana-3-transparent-stickers_20261209_093842.webp)

## Gemini 免费用户可用，一次最多生成 4 张

打开 [Gemini](https://gemini.google.com/)，可以输入文字生成图片，也可以上传现有图片，在新版编辑器中选中对象再描述要怎么改。一次可生成最多 4 张候选图，Google AI Pro 和 Ultra 订阅用户最多可生成 10 张。新版还可把参考图、常用配色和字体存成自定义风格，以后在提示词里用 `@` 调用。

需要拆图层或导出 SVG，可从 [Google Flow 网页版](https://flow.google.com/) 进入图片编辑工具。Flow 原生出图支持 1K 和 2K，也可把图片放大至 4K 或 8K，具体功能和额度因套餐而异。

## API 的 1K 至 4K 图片输出沿用 2.1 版价格

Gemini API 已正式提供 `gemini-nano-banana-3`，仅在付费层开放。1K、2K 和 4K 的图片输出价格与 [Nano Banana 2.1](/posts/2026/10/google-nano-banana-21/) 相同。Batch 是将多条请求一起提交处理的方式。

| 输出规格 | 标准调用（美元／张） | Batch（美元／张） |
| --- | ---: | ---: |
| 1K | 0.0336 | 0.0168 |
| 2K | 0.0504 | 0.0252 |
| 4K | 约 0.113 | 0.0567 |
| 8K | 0.3402 | 0.1701 |

按标准调用计算，输出 100 张 1K 图片为 3.36 美元，100 张 8K 图片为 34.02 美元。表中仅计图片输出，输入、文字输出和模型思考费用另计。
