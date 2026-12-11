---
title: 腾讯 Arscal 开放内测，科研实验可逐轮比较
permalink: posts/2026/12/arscal-research-beta/
tags: [tencent, arscal, workbuddy, ai-agents, product-update]
sources:
  - name: Arscal 官网
    url: https://arscal.qq.com/
    note: 产品名称与网页入口
  - name: Arscal 产品手册｜了解 Arscal
    url: https://arscal.qq.com/manual/index.html
    note: 产品定位、项目管理和实验迭代流程
  - name: Arscal 产品手册｜发起第一个任务
    url: https://arscal.qq.com/manual/docs/workbench.html
    note: 新建项目、提交任务和查看实验记录的入口
  - name: Arscal 产品手册｜查看实验版本
    url: https://arscal.qq.com/manual/docs/versions.html
    note: 基线、候选版本和实验产物的关联方式
  - name: Arscal 产品手册｜算力管理
    url: https://arscal.qq.com/manual/docs/compute.html
    note: 实验机接入方式、资源利用率与任务记录
  - name: 读佳｜腾讯内测全新 AI 产品 Arscal
    url: https://aitntnews.com/newDetail.html?newId=31859
    note: 内测状态和 RSI 版本看板演示截图
  - name: 用你AI｜Arscal 科研工程工作台
    url: https://www.okyn.com/ai/1542.html
    note: 官网内测申请表单截图与填写字段
date: 2026-12-11 20:35:20
categories: 智能体
description: 腾讯 Arscal 开放内测，面向科研和工程优化。用户可以从官网申请资格，在工作台发起研究任务、跟踪实验运行，并在相同评测条件下比较候选版本与基线、回查对应的实验记录和结果文件。
cover: https://images.51allai.com/blog/arscal-research-beta-cover_20261211_212349.png
---

> 腾讯科研工作台 Arscal 已开放内测申请。研究人员和工程团队可以把资料、任务、实验记录和结果文件放进同一个项目。做完一轮实验后，可以用同一套标准比较新旧方案，再打开对应记录核对这次改动和结果。
![腾讯 Arscal 内测封面，展示实验记录和候选版本对照](https://images.51allai.com/blog/arscal-research-beta-cover_20261211_212349.png)

## 在官网申请内测

打开 [Arscal 官网](https://arscal.qq.com/)，找到「申请内测」表单。填写称呼，选择邮箱或手机号作为登录方式，再填写所在行业和团队规模。所在机构为选填项。提交后等待开通体验资格。

![Arscal 官网内测申请表单，显示称呼、登录方式和所在行业字段](https://images.51allai.com/blog/arscal-research-beta-application_20261211_212353.jpg)

Arscal 和[腾讯的办公智能体 WorkBuddy](/posts/2026/03/tencent-workbuddy-desktop-agent/)一样，都从对话框接收任务。在 Arscal 里，一项课题可以分成资料整理、实验和结果复核等任务，这些任务与实验记录都归在同一个项目里。

## 从一条任务开始，跟进实验进度

进入工作台后，选一个已有项目，或从输入框下方新建项目。写清研究目标、可以使用的材料和希望收到的结果。例如，把几篇论文放在同一个项目里，请 Arscal 整理一张方法对照表，并给每条结论标出对应章节。

发出任务后，在对话中打开「工作清单」查看进度。任务页顶部的「项目文件」可查看输入材料，「实验」可查看运行记录，「产物」可打开交付文件。需要在指定机器运行脚本或评测时，可从「科研算力」接入实验室机器或腾讯云服务器，并在同一处查看资源占用和运行任务。

## 在相同条件下比较实验版本

想知道一次修改有没有用，可以先把原方案定为基线，也就是后续比较的参照版本。以缩短程序运行时间为例，先固定测试数据、运行环境和结果正确性的要求，再让候选方案按同一套条件测试。

从任务页打开「版本」，就能在 RSI 版本看板上查看基线和候选版本的指标。点开某个版本，可沿着记录回查关联的实验和结果文件。若候选方案跑得更快、却达不到原先约定的质量要求，团队可以保留基线，并把失败样本带入下一轮测试。

![Arscal RSI 版本看板，显示当前基线、活跃版本与已记录的实验指标](https://images.51allai.com/blog/arscal-research-beta-versions_20261211_212354.webp)
