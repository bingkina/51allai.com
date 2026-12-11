---
title: 通义千问发布 Qwen-SVG，把图像、动画、字幕和声音写进 SVG
permalink: posts/2026/12/qwen-svg-multimodal-generation/
tags: [alibaba, qwen, multimodal, image-generation]
sources:
  - name: 通义千问 Qwen-SVG 发布帖
    url: https://x.com/Alibaba_Qwen/status/2130971078004724007
    note: 发布日期和研究项目定位
  - name: Qwen-SVG 官方项目说明与演示
    url: https://github.com/QwenLM/Qwen-SVG/blob/main/README.zh-CN.md
    note: 四类代码的作用，以及喝茶动画、矢量图和音频样例的入口
  - name: Qwen-SVG 技术报告
    url: https://github.com/QwenLM/Qwen-SVG/blob/main/Qwen-SVG-tech-report.pdf
    note: 统一的代码格式、九类演示任务及音频解码方式
date: 2026-12-11 11:25:47
categories: 多模态
description: 通义千问发布 Qwen-SVG，展示了如何将图像、动画、字幕和声音写进同一份 SVG 文件。浏览器负责绘图和播放动画，JavaScript 从文件中的参数还原声音。公开演示提供有声视频和可编辑的 SVG 源文件。
cover: https://images.51allai.com/blog/qwen-svg-multimodal-generation-cover_20261211_113340.png
---

> 12 月 10 日，通义千问团队发布研究项目 Qwen-SVG。它把图像、动画、字幕和声音写进同一份 SVG 文件。公开演示里，哆啦 A 梦举起茶杯、说出对白，字幕随动画出现。读者可以直接看有声视频，也可以下载 SVG 源文件，在浏览器里查看效果。
![Qwen-SVG 封面，展示一份 SVG 文件中的图形、动画、字幕和音频](https://images.51allai.com/blog/qwen-svg-multimodal-generation-cover_20261211_113340.png)

## 一份 SVG 做出喝茶动画

SVG 是一种用线条、曲线和形状描述画面的矢量图格式。Qwen-SVG 的喝茶样例把角色、茶杯和背景画在同一份文件里，再用动画规则控制举杯的时间和幅度。两句对白以文本元素保存，逐句显示为字幕。

![Qwen-SVG 喝茶动画演示截图，哆啦 A 梦手持茶杯，画面底部显示中文字幕](https://images.51allai.com/blog/qwen-svg-tea-scene_20261211_113344.png)

角色的声音也在文件里。CodeAudio 把声音切成相互重叠的短片段，记录每段的频率成分和音量参数。播放时，浏览器运行文件内的 JavaScript 解码器，把这些参数还原成声音。

## 画面和字幕可以直接改

在紫花与茶杯的图像样例里，轮廓用路径画出，花瓣和茶汤的颜色用渐变表示。图形按物体和部件分组，编辑时可以定位到一组元素，改它的颜色或透明度。

![Qwen-SVG CodeImage 样例，矢量路径和渐变绘制的紫花与玻璃茶杯](https://images.51allai.com/blog/qwen-svg-codeimage-lilac_20261211_113346.png)

喝茶样例的对白保留在 `<text>` 标签里。用文本编辑器打开 SVG，搜索「茶里有柠檬味」，就能找到并修改这句字幕。换字只会改变屏幕上显示的内容，语音由文件里的音频代码单独控制。

## 从公开示例上手

打开 [Qwen-SVG 项目页](https://github.com/QwenLM/Qwen-SVG/blob/main/README.zh-CN.md)，在喝茶示例下可以选择有声 MP4，或下载 SVG 源文件后用浏览器打开。若浏览器拦截自动播放，点一下画面即可播放声音。项目还展示了把参考照片转为矢量图、把参考视频转为 SVG 动画，以及按文字描述生成声音等任务。
