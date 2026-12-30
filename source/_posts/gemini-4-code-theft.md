---
title: Google 确认两款 Gemini 4 模型代码被盗
permalink: posts/2026/12/gemini-4-code-theft/
tags: [google, gemini, security]
sources:
  - name: Google《Unauthorized exfiltration from a testing environment》
    url: https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/
    note: 入侵时间、涉及的模型、数据访问情况与处置进展
  - name: Alphabet 向美国证券交易委员会提交的 8-K 报告
    url: https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm
    note: 第 1.05 项重大网络安全事件
  - name: Google《SAIF Map of AI Risks and Controls》
    url: https://www.saif.google/secure-ai-framework/saif-map
    note: 模型代码、权重失窃与模型篡改的区别
date: 2026-12-30 09:28:22
categories: 行业观察
description: Google 确认，攻击者于 12 月 24 日和 25 日入侵独立云端测试环境，复制了 Gemini 4 Hydrogen 和 Carbon 部分版本的代码。截至 12 月 29 日，安全团队未发现用户数据遭未授权访问的迹象。
cover: https://images.51allai.com/blog/gemini-4-code-theft-cover_20261230_093223.png
---

> 12 月 29 日，Google 确认 Gemini 4 Hydrogen 和 Gemini 4 Carbon 部分版本的代码被盗。安全团队已阻止攻击者继续访问测试环境，未发现模型遭篡改或用户数据遭未授权访问的迹象。
![Google 确认两款 Gemini 4 模型代码被盗](https://images.51allai.com/blog/gemini-4-code-theft-cover_20261230_093223.png)

## 攻击者从哪里拿到了代码

12 月 24 日和 25 日，攻击者利用与一名员工登录凭据有关的漏洞，进入 Google 用来测试 Gemini 模型的独立云端环境，复制了两款模型的代码。

这两款模型都已对外开放。开发者可以通过 API 调用 [Gemini 4 Hydrogen](/posts/2026/11/google-gemini-4-hydrogen/) 和 [Gemini 4 Carbon](/posts/2026/11/google-gemini-4-carbon/)。截至 12 月 29 日，Google 未发现攻击者访问其他模型的迹象，包括仍在开发、尚未发布的下一代模型。

## 代码被复制，线上模型有变化吗

模型代码规定程序如何执行计算，模型权重则是训练过程中学到的数值。仅凭攻击者复制了代码，无法推断对方也拿到了训练好的权重。复制文件和修改线上模型也是两件事。

截至 12 月 29 日，Google 的产品和业务正常运行。安全团队未发现模型遭篡改的迹象，也未发现攻击者擅自访问客户数据、用户数据或训练数据的迹象。

当天，Google 母公司 Alphabet 向美国证券交易委员会提交了 8-K 报告，将这次入侵列入重大网络安全事件。Google 正与执法部门合作调查，追查攻击者身份。
