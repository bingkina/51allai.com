---
title: 阿里发布 Qwen-Image-3.5，演示连续改图 100 轮
permalink: posts/2026/12/qwen-image-35/
tags: [alibaba, qwen, image-generation, model-release]
sources:
  - name: Qwen-Image-3.5 正式发布
    url: https://qwen.ai/blog?id=qwen-image-3.5
    note: 发布日期、连续编辑演示及体验入口
  - name: 千问 AI 平台 Qwen-Image-3.5 模型与价格
    url: https://platform.qianwenai.com/docs/models/qwen-image-3-5
    note: 参考图数量、北京地域输入与输出单价
  - name: 千问图像生成与编辑指南
    url: https://platform.qianwenai.com/docs/developer-guides/image-generation/image-editing
    note: 云上书市海报改色前后的两张 PNG 原图
  - name: 千问图像生成与编辑 API 参考
    url: https://platform.qianwenai.com/docs/api-reference/image-generation/qwen-text-to-image
    note: 持续编辑的输入要求及透明背景限制
date: 2026-12-31 14:04:10
categories: 多模态
description: 阿里发布 Qwen-Image-3.5，用父女烤面包的故事演示连续改图 100 轮。本文逐像素对比一组海报改色样图，介绍如何接着上一张图修改，并按北京区 API 单价估算百轮编辑费用。
cover: https://images.51allai.com/blog/qwen-image-35-cover_20261231_140930.png
---

> 12 月 30 日，阿里发布图像生成与编辑模型 Qwen-Image-3.5，用 100 轮连续编辑讲述一对父女烤面包的故事。用户可以把上一轮的图片和新指令一起发给模型，继续修改局部。按北京区 API 单价，每轮输入一张图、输出一张 1K 图，100 轮共需 13 元。
![阿里 Qwen-Image-3.5 连续编辑与局部改色示意](https://images.51allai.com/blog/qwen-image-35-cover_20261231_140930.png)

## 从烤面包到写家书，连续编辑如何推进

女儿烤焦了苹果面包，又和父亲重新做了一炉。在这段 100 轮编辑演示里，人物的动作和面包的状态随剧情变化。另一段演示把变化缩小到一个字。模型用 158 轮写完一封家书，每轮添一个字，读者可以对照首尾画面，看看开头的称呼有没有跟着变。

[Qwen-Image-3.0](/posts/2026/07/qwen-image-30/) 已经可以根据文字生成图片，也能修改现有图片。3.5 新增了持续编辑选项，适合在同一张底图上反复调整细节，比如海报改完场次后，再单独换掉印章的颜色。

## 海报只改印章颜色，其他地方变了吗？

下面两张「云上书市」夜场海报来自同一组编辑示例。第一张右上角是橘红色印章，下一轮要求把印章改为青绿色，保留「夜场」两个字。

![云上书市夜场海报改色前，右上角为橘红色印章](https://images.51allai.com/blog/qwen-image-35-orange_20261231_140933.png)

![云上书市夜场海报改色后，右上角为青绿色印章](https://images.51allai.com/blog/qwen-image-35-teal_20261231_140937.png)

我们把两张 1536 × 1920 的 PNG 原图解码后，逐个位置比较红、绿、蓝三个通道。任一通道的数值不同，就算一个像素发生变化。两张图共有 **31,691 个像素**不同，约占全图的 **1.07%**，全部集中在右上角一个 216 × 197 像素的矩形内。矩形外的标题、热气球和底部三栏日程逐像素相同。

这组数字只描述两张海报之间的一次改色。上面的百轮演示包含人物动作和场景变化，不能用这次改色的比例来衡量。

## 怎样接着上一张图改，100 轮要多少钱？

可以从[千问图像生成体验页](https://bailian.console.aliyun.com/cn-beijing/model/experience/vision/imageGenerate)选择 Qwen-Image-3.5。需要合成人物、商品和背景时，一次最多可输入 10 张参考图。想指定一张底图继续修改时，建议只传这一张。

通过 API 调用时，选择 `qwen-image-3.5`，把 `parameters.consistent_edit` 设为 `true`。每轮传回上一轮输出的 RGB 彩色图片和本轮指令，无需重发整段对话。若要导出透明背景的 PNG，需关闭持续编辑，再开启 `force_rgba`。

华北 2（北京）中国弹性区按输入和输出的图片张数分别收费。假设已有底图，每轮只输入一张、输出一张，按标价计算，不计免费额度或折扣。

| 输出分辨率 | 每张输入 | 每张输出 | 每轮合计 | 100 轮合计 |
| --- | ---: | ---: | ---: | ---: |
| 1K | 0.05 元 | 0.08 元 | 0.13 元 | 13 元 |
| 2K | 0.05 元 | 0.16 元 | 0.21 元 | 21 元 |

如果先用文字生成一张 1K 底图，再做 100 轮同分辨率的编辑，还要加上首次出图的 0.08 元，合计 **13.08 元**。
