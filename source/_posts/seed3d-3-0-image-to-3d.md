---
title: 字节跳动发布 Seed3D 3.0，最多用六张参考图生成 3D 模型
permalink: posts/2026/12/seed3d-3-0-image-to-3d/
tags: [bytedance, doubao-seed, seed3d, volcengine, model-release]
date: 2026-12-16 16:08:42
categories: 多模态
description: 字节跳动发布 Seed3D 3.0，支持用同一物体的 1 至 6 张参考图生成三维模型，提供五档几何精度和最高 8K 纹理，并可单独精修部件。即梦网页版已开放体验，火山方舟 API 向部分企业客户邀测。
cover: https://images.51allai.com/blog/seed3d-3-0-cover_20261216_162458.png
sources:
  - name: 字节跳动 Seed3D 3.0 发布公告
    url: https://seed.bytedance.com/zh/blog/introducing-seed3d-3-0-finer-detail-more-control
    note: 发布日期、五档几何精度、纹理规格、多视角输入与部件精修演示
  - name: 火山方舟 Seed3D Studio 文档
    url: https://docs.volcengine.com/docs/ark/seed3d-studio?lang=zh
    note: Studio 白名单申请、工作区、计费方式和仿真资产配置
  - name: 火山方舟 Seed3D Studio 多视角生成文档
    url: https://docs.volcengine.com/docs/ark/seed3d-studio-cli-generation-and-assets?lang=zh
    note: 1 至 6 张参考图、正面图要求和五档几何精度
  - name: 科创板日报即梦 3D 生成实测
    url: https://www.cls.cn/detail/2562548
    note: 即梦网页实测、界面截图、可用模式与 GLB 输出
  - name: 徽州人工智能研究院转引火山引擎 12 月 16 日公告
    url: https://haii.com.cn/ai-tourism-watch?entry=local-aihot-foy009alw4npmkixwfhv8h18i
    note: 火山方舟 API 企业邀测与 Seed3D Studio 上线
---

> 12 月 14 日，字节跳动 Seed 团队发布 Seed3D 3.0。模型可用同一物体的 1 至 6 张参考图生成三维模型，支持最高 4K 几何分辨率和 8K 纹理，还能选定部件单独精修。个人用户可在即梦网页版体验，火山方舟 API 于 12 月 16 日向部分企业客户开放邀测。
![Seed3D 3.0 多视角生成与三维部件拆分示意](https://images.51allai.com/blog/seed3d-3-0-cover_20261216_162458.png)

## 在即梦用正面图起步，按需补充其他角度

打开[即梦网页版](https://jimeng.jianying.com/ai-tool/home)，依次进入「创作 → 生成 → 3D 生成」，选择 Seed3D 3.0。网页提供图生 3D、文生 3D 和白模生纹理三种模式。白模是只有形状的模型，可以在已有白模上生成材质。图生 3D 可输出 GLB 文件，这种格式能把网格和材质放在同一个文件里。

![即梦网页版 Seed3D 3.0 的参考图视角、模型精度和纹理设置](https://images.51allai.com/blog/seed3d-3-0-jimeng-ui_20261216_162502.png)

图生 3D 从一张正面图起步，还可补充同一物体的背面、左右侧面、顶面和底面。只给正面图时，背面的形状由模型推断。补上背面和侧面图后，可以直接给出这些位置的结构和纹样。下图里的三组输入共用一张正面图，分别更换侧面和背面图，生成的背部结构也随之变化。

![Seed3D 3.0 用同一正面图和不同侧背参考图生成的三个模型](https://images.51allai.com/blog/seed3d-3-0-multiview-demo_20261216_162504.png)

## 五档几何精度，纹理另有 4K 和 8K 两档

几何决定物体的形状，例如边缘是否锋利、浮雕有没有起伏。纹理描述表面外观，例如颜色、图案和粗糙度。模型提供 Low、Medium、High、XHigh、Ultra 五档几何精度，Ultra 最高支持 4K 级几何分辨率。设计初期可先用 Low 检查轮廓和比例，再按刻字、薄壁等细节需求提高档位。

火山方舟 Studio 的命令行支持上述五档精度。即梦网页版的精度菜单显示「低」「中」「超高」。

纹理可选 4K 或 8K。输出的 PBR 材质将基础色、金属度和粗糙度分别记录，渲染软件可以在更换灯光后重新计算表面的反光和明暗。对于要放入游戏或实时场景的模型，面数和网格排列还需要单独检查。

## 拆出的部件可单独精修，再装回原位

Seed3D 2.0 已支持拆件和补全。3.0 新增对选定部件的精修，可以单独调整一个齿轮的表面细节，同时保留其他部件的几何结构。拆出的部件可以补齐原先相互遮挡的表面，并保留在整件模型里的位置，精修后可按原位装回。

![Seed3D 3.0 部件精修演示中拆开显示的机械零件](https://images.51allai.com/blog/seed3d-3-0-part-splitting_20261216_162507.png)

例如，微波炉可拆出单独的炉门，水瓶可拆出瓶盖。要在机器人仿真里开门或拧盖，还要给部件设置尺寸、质量、碰撞体和关节。碰撞体决定模拟器在什么位置判定两个物体接触，关节则规定部件能怎样移动。

## 火山方舟 API 面向部分企业客户邀测

12 月 16 日，火山方舟开始面向部分企业客户邀测 Seed3D 3.0 API。火山方舟也提供 [Seed3D Studio](https://ark.volcengine.com/seed3dstudio)，可以在可视化工作区生成、编辑和管理三维资产。使用 Studio 需联系火山引擎工作人员申请白名单。Studio 本身免收工具费，模型调用通过绑定的火山方舟接入点计费。
