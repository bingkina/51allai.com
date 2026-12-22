---
title: Claude 3D Builds 开放测试，可用照片或草图生成 3D 打印模型
permalink: posts/2026/12/claude-3d-builds/
tags: [anthropic, claude, product-update]
sources:
  - name: "Claude — Introducing Claude 3D Builds, now in beta"
    url: https://claude.com/changelog/design-3d-parts-in-claude
  - name: Claude Help Center — Get started with Claude 3D Builds
    url: https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds
  - name: Anthropic — Introducing Claude Opus 5.6 and Claude Sonnet 5.6
    url: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
date: 2026-12-22 09:59:44
categories: 多模态
description: Claude 3D Builds 向 Pro、Max 和 Ultra 用户开放测试。用户可上传照片或草图，在对话中修改零件尺寸，模拟受力，再导出 STL 或 3MF 文件用于 3D 打印，也可导出 STEP 文件继续设计。
cover: https://images.51allai.com/blog/claude-3d-builds-cover_20261222_100212.png
---

> 12 月 21 日，Anthropic 向 Claude Pro、Max 和 Ultra 用户开放 3D Builds 测试。用户可以用文字、照片或草图生成可编辑的 3D 模型，在屏幕上试一试零件如何运动，再导出文件用于 3D 打印。
![Claude 3D Builds 开放测试，可用照片或草图生成 3D 打印模型](https://images.51allai.com/blog/claude-3d-builds-cover_20261222_100212.png)

## 怎么让挂钩夹住 25 毫米厚的桌板

在 Claude 对话框里输入「用 3D Builds 设计一个夹在桌边的耳机挂钩，桌板厚 25 毫米，我打算用 PLA 塑料打印」。如果桌边有倒角，还可以附一张侧面照片，告诉 Claude 挂钩要装在哪里。

3D Builds 是 Claude 新增的一类交互式作品（Artifacts），用到了 [Claude Opus 5.6 和 Sonnet 5.6](/posts/2026/12/claude-5-6-opus-sonnet/) 的空间理解能力。网页版、桌面端、iOS 和 Android 都能使用。开始前，先在「Settings → Capabilities」里开启云端代码执行和文件创建功能，新版设置中这项叫「Create and edit files」。

模型生成后，点「Measure」可以量出夹口的宽度。想把挂钩加长，可以点「Change」圈出要改的位置，写下要求。知道具体尺寸时，直接在「Parts」里选中零件，输入新数值。

![Claude 3D Builds 编辑器中的独角兽玩具模型，可见车轮、齿轮和翅膀](https://images.51allai.com/blog/claude-3d-builds-editor_20261222_100216.png)

## 模拟能看出什么

像图中这辆带齿轮的独角兽玩具车，可以切换到「Try it」场景，观察车轮转动时其他零件怎么动。要检查挂钩挂上耳机后哪里容易弯曲或断裂，可以在对话中要求 Claude 加做受力测试。

受力测试一次只检查一个零件，不考虑连接处、倾倒或突然撞击，也可能低估或高估打印件内部填充对强度的影响。即使挂钩本身通过模拟，夹口能否稳稳夹住桌板，仍要用实物测试。

## 打印选 3MF，继续设计可选 STEP

打开「Build it」，选好打印机后下载 3MF 文件。它可以保留颜色和打印设置。接着用打印机的切片软件打开文件，把模型转换成逐层打印的指令，检查设置并按需添加支撑。

只需要模型外形时，可以从「Share → Export」导出 STL。要在其他计算机辅助设计（CAD）软件里继续修改，可以选 STEP。它会保留几何形状，但不包含建模步骤。扫描件等网格模型无法直接导出为 STEP。

没有 3D 打印机也能用 3D Builds。比如要做一个窗下书架，可以告诉 Claude 窗台高度、可用宽度和手头的工具，让它列出采购清单和组装步骤。手动改过模型后，点「Build it」里的「Update」就能更新制作说明。
