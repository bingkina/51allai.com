---
title: 扣子将于 12 月 11 日更名为 TRAE 轻量版
permalink: posts/2026/12/coze-trae-lite/
tags: [coze, bytedance, ai-agents, product-update]
sources:
  - name: 扣子品牌即将升级为 TRAE 轻量版
    url: https://docs.coze.cn/coze-brand-upgrade-for-personal
    note: 更名日期、新域名、个人会员与积分规则
  - name: TRAE 轻量版官网预告页
    url: https://lite.trae.cn/
    note: 新域名预告页、更名日期与品牌标识
  - name: TRAE 官方中文社区的更名讨论
    url: https://forum.trae.cn/t/topic/609174
    note: 正文所用预告页截图的出处
  - name: 扣子常见问题
    url: https://docs.coze.cn/cozespace_coze_app_faq
    note: 扣子及扣子编程的用途
  - name: 扣子更名为 TRAE 轻量版及访问地址变更公告（团队版）
    url: https://docs.coze.cn/coze-brand-upgrade-for-team
    note: 办公网、嵌入页面与集成脚本的调整期限
  - name: 扣子更名为 TRAE 轻量版及访问地址变更公告（企业版）
    url: https://docs.coze.cn/coze-brand-upgrade-for-team-and-enterprise
    note: 企业单点登录与自定义发布渠道的配置要求
date: 2026-12-05 18:56:27
categories: 智能体
description: 字节跳动旗下扣子将于 2026 年 12 月 11 日更名为 TRAE 轻量版，官网与编程入口同步更换域名。旧网址跳转至 2027 年 1 月 7 日，首次访问新网址需重新登录。个人用户绑定 TRAE 账号后，可在两边共用积分和会员权益。
cover: https://images.51allai.com/blog/coze-trae-lite-cover_20261205_190322.png
---

> 12 月 11 日，字节跳动旗下扣子将更名为 TRAE 轻量版，网页版、桌面客户端和手机 App 同步换标。官网和扣子编程会启用新域名，第一次打开新网址需重新登录。个人用户可以选择绑定 TRAE 账号，在两个产品中共用积分和会员权益。
![扣子更名为 TRAE 轻量版的品牌标识对照](https://images.51allai.com/blog/coze-trae-lite-cover_20261205_190322.png)

## 官网和编程入口换域名，旧网址跳转至 1 月 7 日

扣子是字节跳动的 AI 协作平台，可用来处理办公和创作任务。扣子编程提供单独的开发入口，用来制作应用、智能体和工作流。12 月 11 日起，两个入口分别启用新网址。

- 扣子官网从 `coze.cn` 迁至 [lite.trae.cn](https://lite.trae.cn/)。
- 扣子编程从 `code.coze.cn` 迁至 [code-lite.trae.cn](https://code-lite.trae.cn/)。

两个新网址现已挂出更名预告页。
![TRAE 轻量版官网预告页显示扣子将在 12 月 11 日更名](https://images.51allai.com/blog/coze-trae-lite-website-preview_20261205_190322.png)

2026 年 12 月 11 日至 2027 年 1 月 7 日，旧网址会自动跳转到新站的对应页面。首次登录新站后，可以继续使用原有功能、工作区和已购权益。已部署服务和现有 API 调用可以沿用原地址，API 是其他程序连接扣子服务的接口。

## 个人用户可绑定 TRAE 账号，共用会员和积分

登录 TRAE 轻量版时，个人用户可按页面提示选择绑定 TRAE 账号。绑定后，订阅所得、额外购买和活动奖励的积分会汇入同一个余额，免费用户也能在两边使用。会员权益在两个产品中同时生效。若两边各有一份有效套餐，两份都会保留，有档位要求的功能按较高档位开放。

新售套餐名为 Lite、Pro、Pro+ 和 Ultra，依次对应原来的进阶版、高阶版、旗舰版和尊享版。符合条件并持续续订的用户可按原价续费，下次扣款金额可在「套餐管理」查看。

北京时间 12 月 4 日 14 时至 12 月 15 日 24 时，个人版用户每天登录可领取 120 积分，免费版也可参加，每个账号每天限领一次。

## 团队和企业按接入方式更新配置

如果办公网只允许访问指定域名，管理员应在 12 月 11 日前加入 `*.trae.cn`、`*.toscdn.com` 和 `*.traecn.site`，并保留 `*.coze.site`。把扣子页面嵌进内部系统的组织，要在 2027 年 1 月 7 日前换掉嵌入地址中的旧域名。网站或小程序若接入了扣子的聊天、网页或卡片组件，也要在同一日期前把脚本域名改成 `lf-lite-trae.toscdn.com`，沿用原来的路径。

企业版如果用公司账号统一登录，或通过自定义渠道发布智能体，也要在 1 月 7 日前更新相应的单点登录配置或渠道授权回调地址。回调地址决定授权完成后返回哪个页面。
