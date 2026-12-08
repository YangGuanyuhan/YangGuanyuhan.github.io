# 网站素材库

所有网站使用的外部图片、实况视频和文档先入库到本目录。页面使用 `public/` 下可发布的副本，原件不依赖其他磁盘位置。

| 本地原始素材 | 网页副本 / 用途 |
| --- | --- |
| `originals/diving.jpg`、`originals/ski.jpg` | `public/images/diving*.webp`、`ski*.webp`，保留旧版照片 |
| `originals/profile.jpg` | 保留仓库已有个人照片原件 |
| `photos/*.jpg` | `public/images/portrait*.webp`、`ocean*.webp`、`exhibition*.webp` |
| `photos/20261208/*.jpg` | 新增旅行和水下影像的 WebP 封面 |
| `photos/20261208/motion-originals/*.mp4` | `public/media/*.mp4`，8 段完整实况的网页副本 |
| `opencv/easy_hard.jpg` | `public/images/opencv-matching*.webp`，OpenCV 作品匹配展示，可放大 |
| `opencv/OpenCV Summer of AI 2026Guanyuhan Yang.pdf` | `public/documents/opencv-summer-of-ai-2026.pdf`，用户明确授权公开的结业证书 |
| `opencv/certificate-preview.png` | 从证书完整页面渲染，生成 `public/images/opencv-certificate*.webp` 预览 |

`photos/`、`opencv/` 与本地导入清单不提交到 Git。已有 `originals/` 保持原有版本记录。新增的公开证书 PDF 逐字节保留原件；公开图片副本去除照片元数据。

2026-12-08：原 `images/` 整体移入 `assets/photos/`，24 份文件逐一核对哈希；用户指定的证书和 `easy_hard.jpg` 已移入 `assets/opencv/` 并核对哈希。完整旧、新路径和校验值在本地 `import-20261208-opencv.json`。

生成 OpenCV 网页素材：

```sh
node scripts/prepare-opencv-assets.mjs
node scripts/optimize-images.mjs opencv-matching opencv-certificate
```
