---
title: Keenable 支持 Codex 免密钥搜索和读取网页
permalink: posts/2026/12/keenable-codex-search/
tags: [Keenable, codex, MCP, developer-tools]
sources:
  - name: Keenable MCP server
    url: https://docs.keenable.ai/mcp-server
  - name: Keenable MCP GitHub 仓库
    url: https://github.com/keenableai/keenable-mcp
  - name: Keenable 免密钥访问指南
    url: https://docs.keenable.ai/guides/keyless-access
  - name: Keenable 定价
    url: https://docs.keenable.ai/pricing
date: 2026-12-29 15:47:42
categories: 智能体
description: Keenable 允许 Codex 免注册、免 API 密钥搜索网页和读取正文。本文给出 MCP 配置、公开接口实测结果，并说明同一 IP 如何共享调用限额，以及哪些账户每月初始免费额度只有 1000 次。
cover: https://images.51allai.com/blog/keenable-cover_20261229_155027.png
---

> Keenable 为 AI 智能体提供网页搜索和正文提取工具。Codex 用户只需在配置文件里加两行，就能免注册接入这两项服务。
![Keenable 支持 Codex 免密钥搜索和读取网页](https://images.51allai.com/blog/keenable-cover_20261229_155027.png)

## 搜到链接后，怎样读到原文

用 AI 查软件的安装方法时，搜索摘要可能只提到支持哪些软件，具体配置还得点进文档看。Keenable 把这两步分给了两个工具。搜索工具 `search_web_pages` 返回网页标题、网址和摘录，读取工具 `fetch_page_content` 则把指定网页的正文整理成 Markdown 文本。

我们用 Keenable 的公开接口搜索 `Keenable MCP server tools`，把结果数量设为 3。排在首位的是 Keenable 的 MCP 接入文档。再把这个网址交给读取接口，就拿到了文档正文。两次请求都没有填写 API 密钥。

![Keenable 公开接口实测返回的三条搜索结果和首条网页正文节选](https://images.51allai.com/blog/keenable-api_20261229_155030.png)

## Codex 免密钥接入要用哪个地址

和[豆包搜索服务](/posts/2026/07/doubao-search-service/)一样，Keenable 支持 MCP。这是一套让 AI 应用调用外部工具的通用协议。

在 Codex 的配置文件 `~/.codex/config.toml` 中加入以下两行。

```toml
[mcp_servers.keenable]
url = "https://api.keenable.ai/mcp-public"
```

注意地址末尾的 `-public`。如果填成 `/mcp`，Codex 在没有密钥时可能会打开浏览器，要求登录。

重启 Codex 后，可以试着发出这条指令，检查两个工具能否配合使用。

> 用 Keenable 搜索“Keenable MCP server tools”，列出前三条结果的标题和链接。打开其中的接入文档，找出 Codex 免密钥配置使用的网址。

## 免费额度怎么算

免密钥搜索和读取网页都免费，同一公网 IP 下的用户共享调用限额。比如办公室里的多台电脑共用一个出口 IP，同事发出的请求也会占用这份额度。一次最多读取 10 个网址，每个网址单独占用额度。

使用 API 密钥后，搜索和读取网页共用组织的月度免费额度，通常为 10 万次。用临时邮箱或 Proton、Tuta 等隐私邮箱注册的组织，初始额度为每月 1000 次，在控制台绑定银行卡后可提高到 10 万次。

超出免费额度的部分按每 1000 次 4 美元计费，从预充值余额中扣除。
