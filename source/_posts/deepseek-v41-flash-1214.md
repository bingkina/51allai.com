---
title: DeepSeek 更新 V4.1 Flash 至 1214，支持自动电脑操作
permalink: posts/2026/12/deepseek-v41-flash-1214/
tags: [deepseek, deepseek-v4, model-release, open-source, pricing]
sources:
  - name: DeepSeek 1214 版本发布公告
    url: https://api-docs.deepseek.com/zh-cn/news/news261214/
    note: 并行工具调用、电脑操作和模型下载入口
  - name: DeepSeek API 更新日志
    url: https://api-docs.deepseek.com/zh-cn/updates/
    note: 12 月 14 日上线、网页端与 App 切换范围、API 调用及定价
  - name: DeepSeek 自动电脑操作指南
    url: https://api-docs.deepseek.com/zh-cn/guides/computer_use/
    note: DeepSeek Harness 和 Codex 的启用步骤、系统权限与配图
  - name: DeepSeek API 模型与价格
    url: https://api-docs.deepseek.com/zh-cn/quick_start/pricing/
    note: 模型名、旧别名、上下文长度、最大输出和人民币峰谷价
  - name: DeepSeek-V4.1-Flash-1214 模型卡
    url: https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214
    note: MIT 许可、图文输入、模型文件和本地推理说明
date: 2026-12-15 10:03:16
categories:
  - 大模型
description: DeepSeek V4.1 Flash 更新至 1214，网页端、App 和 API 同步上线。新版支持并行工具调用，可在 DeepSeek Harness 或 Codex 中操作电脑。本文梳理开启步骤、API 峰谷价格和 MIT 开源下载入口。
cover: https://images.51allai.com/blog/deepseek-v41-flash-1214-cover_20261215_100806.png
---

> DeepSeek 于 12 月 14 日将 V4.1 Flash 更新至 1214 版，网页端、App 和 API 同步切换。新版支持并行工具调用，可通过 DeepSeek Harness 或 Codex 操作电脑。API 继续使用 `deepseek-flash`，沿用原有峰谷价格。新版模型已采用 MIT 许可开源。
![DeepSeek V4.1 Flash 1214 自动电脑操作与并行工具调用封面](https://images.51allai.com/blog/deepseek-v41-flash-1214-cover_20261215_100806.png)

## 1214 版可同时发起多个工具调用

V4.1 Flash 继 [10 月的 1017 版](/posts/2026/10/deepseek-v41-flash-1017/)之后更新至 1214。日常问答可以直接打开 [DeepSeek 网页端](https://chat.deepseek.com/)或 App 使用新版，原有 API 项目继续把模型名设为 `deepseek-flash`。

1214 版支持并行工具调用。比如，分开读取两份互不依赖的资料时，客户端可以同时执行两个读取请求，再把结果交给模型汇总。如果下一步需要用到上一步的结果，客户端仍要按顺序执行。

## 自动电脑操作在 Harness 或 Codex 中开启

电脑操作由客户端执行。模型读取应用窗口的画面，决定在哪里点击、输入或滚动，再根据客户端返回的新画面决定下一步。可以用它打开日历查看日程，也可以在获得授权后操作桌面应用。

在 [DeepSeek Harness 桌面版](/posts/2026/09/deepseek-harness-official-desktop/)中，使用 0.3.0-rc2 或更新版本，从侧栏进入「插件」，在「内置插件配置」里开启「自动电脑操作」。macOS 用户还需授予辅助功能和屏幕录制权限。客户端请求访问应用时，用户可以核对应用名称再授权。

![DeepSeek Harness 插件面板中开启自动电脑操作的三个步骤](https://images.51allai.com/blog/deepseek-v41-flash-1214-harness-computer-use_20261215_100811.png)

在 Codex 桌面端接入 `deepseek-flash` 后，可以在输入框选择 `@computer`，再发送任务。此前通过旧版配置脚本接入 DeepSeek 的用户，可用最新版脚本刷新 `models.json`，重启后再选择模型。

![Codex 桌面端选中 Computer 和 deepseek-flash 后输入查看日历的任务](https://images.51allai.com/blog/deepseek-v41-flash-1214-codex-computer-use_20261215_100813.png)

## API 沿用峰谷计费，模型可按 MIT 许可下载

Flash API 仍支持图文输入，上下文窗口为 100 万 Token，单次最多输出 38.4 万 Token。Token 是模型计量内容长度和用量的单位。旧调用名 `deepseek-v4-flash` 和 `deepseek-v4-flash-vision-exp` 也已指向 1214 版，按 Flash 价格计费。

价格以人民币／百万 Token 计。输入命中缓存时，会复用重复内容已经完成的计算，这部分输入采用较低费率。

| 计费项目 | 空闲时段 | 高峰时段 |
| --- | ---: | ---: |
| 输入，缓存命中 | 0.02 元 | 0.04 元 |
| 输入，缓存未命中 | 1 元 | 2 元 |
| 输出 | 4 元 | 8 元 |

北京时间周一至周五 9:00—12:00、14:00—18:00 为高峰时段，中国法定节假日除外，其余时段按空闲价计费。一次任务累计使用 10 万个未命中缓存的输入 Token、生成 2 万个输出 Token，按同一时段计算，模型费用为空闲时段 **0.18 元**、高峰时段 **0.36 元**。

自行部署可从 [Hugging Face 模型仓库](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)或 [魔搭社区](https://modelscope.cn/models/deepseek-ai/DeepSeek-V4.1-Flash-1214)下载 1214 版。模型仓库和模型文件均采用 MIT 许可，仓库提供对话编码示例和本地推理说明。
