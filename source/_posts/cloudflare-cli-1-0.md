---
title: Cloudflare CLI 1.0 正式发布，成为默认推荐工具
permalink: posts/2026/12/cloudflare-cli-1-0/
tags: [cloudflare, developer-tools, product-update]
sources:
  - name: Cloudflare CLI 1.0 正式发布公告
    url: https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/
    note: 正式发布日期、默认推荐定位、升级差异和迁移演示
  - name: Cloudflare cf 1.0.0 版本记录
    url: https://github.com/cloudflare/cf/releases/tag/cf@1.0.0
    note: 首个稳定版本、构建产物格式和 Vite 插件版本
  - name: npm cf 包版本记录
    url: https://registry.npmjs.org/cf
    note: 1.0.0 上架时间、运行时要求和最新稳定版本标签
  - name: Cloudflare CLI 安装与登录文档
    url: https://developers.cloudflare.com/cf/get-started/
    note: 安装命令、版本检查、交互式登录及公测版更新方式
  - name: Cloudflare CLI Wrangler 迁移文档
    url: https://developers.cloudflare.com/cf/wrangler/migrate/
    note: 预览、配置转换、手动处理项及构建依赖
  - name: Cloudflare CLI Workers 构建与部署文档
    url: https://developers.cloudflare.com/cf/projects/
    note: 构建产物目录、部署预览和跨任务复用产物
date: 2026-12-11 09:57:45
categories: 行业观察
description: Cloudflare CLI（cf）1.0 正式发布，成为 Cloudflare 新建和现有项目的默认推荐工具。公测版可通过 npm 升级，Workers 项目可预览 Wrangler 配置迁移，也可直接部署已构建产物。
cover: https://images.51allai.com/blog/cloudflare-cli-1-0-cover_20261211_100347.png
---

> 12 月 8 日（UTC），Cloudflare 发布命令行工具 `cf` 的首个稳定版，并将它列为新建和现有项目的默认推荐工具。已有 Workers 项目可以先预览 Wrangler 配置迁移，再决定何时切换。团队也可以把构建产物单独保存，在部署时直接使用。
![Cloudflare CLI 1.0 正式发布封面，展示 Cloudflare 标志与 Workers 配置迁移](https://images.51allai.com/blog/cloudflare-cli-1-0-cover_20261211_100347.png)

## 公测用户可以直接用 npm 升级

`cf` 把域名、DNS、存储等账户资源和 Workers 项目的开发、部署放在同一个命令行入口。[9 月的公测版](/posts/2026/10/cloudflare-cf-cli/)已经支持 2900 多个 API 命令。1.0 采用稳定版 Workers 配置和构建产物格式，升级时需要检查项目依赖和脚本中调用的旧命令。

安装或更新可使用以下命令。首次登录时，`cf auth login` 会打开浏览器授权。

```bash
npm install --global cf@latest
cf --version
cf auth login
```

截至 12 月 11 日，`cf@latest` 已指向 1.1.0。需要复现首个稳定版时，可把安装命令里的版本改为 `cf@1.0.0`。该版本要求 Node.js 22.23.0、24.22.0 或 26.12.0 起的对应版本分支。较新的候选版可以用 `cf self-update` 更新。

## 从 Wrangler 迁移前，先看会改哪些文件

在旧项目里运行 `cf migrate --dry-run`，终端会列出计划改动的文件和需要手动处理的项目。实际运行 `cf migrate` 后，原 Wrangler 配置仍保留，新生成的 `cloudflare.config.ts` 支持编辑器补全和类型检查。遇到需要手动处理的绑定时，迁移器会在新配置里标出 `TODO`。绑定是 Worker 访问数据库、存储等资源时使用的名称和连接配置。

![Cloudflare CLI 官方迁移演示截图，终端显示 cloudflare.config.ts 及 D1、KV 资源绑定](https://images.51allai.com/blog/cloudflare-cli-1-0-wrangler-migration_20261211_100354.png)

`package.json` 的运行脚本和 CI 部署命令需要自行切换。使用 Vite 的项目需要 `@cloudflare/vite-plugin` 2.0 或更新版本。继续使用 Wrangler 打包的项目，仍由 Wrangler 处理打包，构建和部署需要 Wrangler 4.163.0 或更新版本。

## 构建与部署可以分开跑

`cf build` 把产物写进 `.cloudflare/output/v1/`。团队可以在一项持续集成（CI）任务中构建并保存整个目录，再在部署任务中恢复该目录。`--prebuilt` 会直接使用这份产物，跳过重新构建。加上 `--dry-run` 可先检查部署配置，整个预览过程无需登录，也不会上传文件。

```bash
cf build
cf deploy --prebuilt --dry-run
```

正式版还会在部署请求发出前核对目标账户。若环境变量 `CLOUDFLARE_ACCOUNT_ID` 与产物记录的账户 ID 不一致，部署就会停止。

## 这些公测命令需要更新

从较早的测试版升级时，可以先搜索仓库里的脚本，检查以下调用。

| 旧写法 | 1.0 写法 |
| --- | --- |
| `cf init workers` | `cf init` |
| `cf migrate <路径>` | `cf migrate --wrangler-config <路径>` |
| `cf o11y telemetry live-tail` | `cf observability tail` |
| `cf dns records batch` | `cf dns records bulk-apply` |
