# Apple Design Skill 个人网站重构记录

日期：2026-12-08。按照 [Apple Design Skill](https://github.com/dickwu/apple-design-skill/blob/main/SKILL.md) 在线读取说明与相关参考，进行一次性审查和实现。没有安装、注册或把 skill 复制进项目。

## Summary

网站服务于想了解作者、项目成果及合作方式的研究与开源访客。最终方向是 Apple 官网式的清晰大字、宽幅真实影像和克制的叙事动画；默认英文，保留完整中文切换。

设计主线是“认真创造，也向外探索”：Manrope 展示字体、OpenCV 匹配示意、真实实况影像构成页面的辨识度。按用户最终要求，个人标识为手绘线条小太阳；照片全部嵌入纵向页面，不使用左右拖动、分页或加载更多。

这是 React 响应式网站，采用 HIG 的基础原则，使用网页原生按钮、锚点、details、video 和 dialog。原生 Apple 应用的菜单栏、底部标签栏不直接套用到网页。

## Critical 与修正

- 原版移动端说明低至 8px、英文标签 9px。现在有意义的说明文字至少 0.75rem（默认 12px），正文 16–17px；测试 200% 文字放大。[accessibility.md › Vision](https://github.com/dickwu/apple-design-skill/blob/main/references/hig/accessibility.md)："Support larger text sizes."
- 交互区域统一至少 44px 高，项目详情至少 48px；提供键盘焦点、菜单 Escape 关闭、原生照片查看器与焦点返回。[buttons.md › Best practices](https://github.com/dickwu/apple-design-skill/blob/main/references/hig/buttons.md)："Always include a press state for a custom button."
- 照片有真实的内嵌实况视频，不能只根据 .jpg 后缀当静态照片处理。完整 JPEG 原件保留在本地；提取原始视频另存，并生成 H.264/AAC 网页副本，逐段核对帧数及总时长。

## Improvements

- **High / 信息层级**：第一版本仍接近旧版的左右分栏，未建立足够鲜明的观点。最终改成居中展示标题、宽幅动态影像、完整 OpenCV 作品故事与独立的个人介绍，减少同尺寸卡片重复。
- **High / 材料**：内容改为实色，磨砂限于功能导航。[materials.md › Liquid Glass](https://github.com/dickwu/apple-design-skill/blob/main/references/hig/materials.md)："Don’t use Liquid Glass in the content layer."
- **High / 外观**：完整语义深浅色跟随系统，导航支持增强对比度与减少透明度。[dark-mode.md › Best practices](https://github.com/dickwu/apple-design-skill/blob/main/references/hig/dark-mode.md)："Ensure that your app looks good in both appearance modes."
- **Medium / 写作**：增加英文和中文内容字典，界面、替代文本、页面语言及元信息一并切换。保持原项目数据、证据链接及核验日期，未把设计更新当作成果重新核验。

## 实施前的紧凑方案与复核

六个主要语义角色均有浅深两套值，按 sRGB 相对亮度计算代表性文字对比度：

| 角色   | 浅色    | 深色    | 对应对比度（浅 / 深） |
| ------ | ------- | ------- | --------------------- |
| 页面   | #fbfbfd | #0c0c0f | 主文字 17.32 / 17.94  |
| 表面   | #f2f2f5 | #19191e | 次文字 5.41 / 8.62    |
| 主文字 | #171719 | #f5f5f7 | 对页面 17.32 / 17.94  |
| 次文字 | #62626a | #b5b5c0 | 对表面 5.41 / 8.62    |
| 说明   | #6a6a73 | #a5a5b2 | 对页面 5.18 / 8.02    |
| 主操作 | #171719 | #f5f5f7 | 使用反色文字          |

重点作品另用 #151518 深色内容表面，次文字 #bdbdc8 的对比度为 9.79。照片保持原色，不加黑白滤镜。背景中的摄影颜色不被用来表达按钮状态。

标题使用本地 Manrope，正文使用本地 Inter，技术注释用系统等宽字体。展示文字约 46–124px，章节标题 32–60px，卡片标题 24–52px，正文 16–17px，说明 12–14px。使用 rem 与流式字号，宽度变化时允许换行、堆叠和容器增高。

```text
常规宽度                         紧凑宽度
[小太阳  作者   导航  语言 联系]   [小太阳 作者  语言 菜单]
[       居中双行标题           ]   [    双行标题与主操作   ]
[       宽幅实况影像           ]   [    实况影像           ]
[       OpenCV 完整作品        ]   [    OpenCV 作品        ]
[  作品  ][  作品  ][  作品   ]   [    项目依次阅读       ]
[       企业与开源经历         ]   [    经历               ]
[  网球实况  ][  个人介绍      ]   [    个人介绍与实况     ]
[       教育与工具             ]   [    教育与工具         ]
[  全部照片，纵向三列瀑布流    ]   [    全部照片，纵向单列 ]
[       联系方式               ]   [    联系方式           ]
```

计划复核：大字与灰色本身不足以成为设计观点，因此不止调整颜色和圆角，而把作者自己的开源能力与实况素材放进构图。去掉虚构顺序的数字、重复的装饰标签和不必要的内容玻璃。这是针对本作品集的设计判断。

## Motion

从 GitHub 比较后选用 [Motion](https://github.com/motiondivision/motion)，MIT 许可。项目使用 m / LazyMotion 和所需的动画功能，不安装它的 AI skill 或 MCP。实现标题分段入场、有限的影像位移、章节轻微进入、特征匹配路径绘制与明确的重播按钮。正文保持可见，不把阅读依赖于动画完成。

界面动效尊重系统减少动态设置。按用户明确要求，实况媒体默认静音自动循环，进入可视区域播放、离开暂停，并提供手动暂停与放大查看；这一媒体播放偏好独立于界面动效设置。打开查看器时暂停背景视频，原始声音轨道保留，可在查看器中自行开启。

8 段不同的实况中，浮潜为 44 帧、网球为 75 帧，另外 6 段为 90 帧；网页副本逐段保持相同帧数和总时长。12 份上传附件全部保留，包含 3 份字节相同的重复附件；页面仅重复利用一次对应素材。

## Craft notes

小太阳是用户指定的个人标识，线条、圆角与通用图标统一；不替代 OpenCV 等项目的官方标志。页头与 favicon 均使用 SVG，并适配深浅背景。[icons.md › Best practices](https://github.com/dickwu/apple-design-skill/blob/main/references/hig/icons.md)："Create a recognizable, highly simplified design."

## What works

保留真实照片、可核验的贡献来源、课程项目与实验指标的适用范围。项目细节渐进展开；生活影像以完整页面展示并保留原始长宽比、相机标记和动态内容。资料来源核验日期仍为 2026.09.08。

## 验收范围

生产发布前执行 ESLint、公开内容检查、格式检查、TypeScript 与生产构建；浏览器检查双语、深浅外观、320–1440px、200% 文字、键盘导航、展开详情、邮箱复制、查看器以及实况播放和离屏暂停。截图在不提交的 output/playwright/；只部署 dist/。

本文件只记录本网站的决策与结果，不是 skill 的副本。

## 2026-12-08 OpenCV 素材更新

按用户补充材料，把 OpenCV 主展示改为完整匹配图片，并加入原生放大查看；附结业证书预览与完整 PDF 入口。原有 FeatureScene 源文件保留，作品卡片改用提供的影像，其他入场与滚动动画继续使用。原 images/ 及新增素材统一归入 assets/ 素材库；新增 AGENTS.md 固定入库约定。匹配图不另加运行时间说明。
