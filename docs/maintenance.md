# 维护与视觉验收

## 设计约定

默认英文，支持中文切换并在浏览器记住选择。文案位于 src/data/translations.ts；中文原项目数据继续保留在 src/data/projects.ts，英文翻译保持原指标、来源与适用范围。

Manrope 用于展示标题，Inter 用于正文；字体随网站加载，无外部字体服务请求。颜色与字体系在 src/styles/tokens.css，布局在 src/styles/site.css，src/index.css 是入口。跟随系统深浅外观，磨砂只用于功能导航，照片保持原色。

个人标识按用户要求为简笔画小太阳，页头位于 src/components/ui/BrandMark.tsx，浏览器图标位于 public/favicon.svg。项目图标在 ProjectGlyph.tsx。动画采用 Motion；设计与许可说明见 apple-design-review.md 及 public/third-party-notices.txt。

## 照片与实况

所有外部素材统一存入 assets/ 素材库，约定见 AGENTS.md，对应关系见 assets/README.md。原 images/ 目录已整体移入 assets/photos/，逐文件核验哈希和大小。

12 份新附件的完整原件在本地 assets/photos/20261208/，该目录不公开、不提交到 Git。包含 9 份不同照片，其中 8 份 JPEG 含内嵌实况视频；3 份重复附件也保留。旧原图与旧网页照片均保留。

网页封面由 scripts/optimize-images.mjs 生成，指定名字可只处理本次素材，例如：

```sh
node scripts/optimize-images.mjs tennis-sunset snorkeling shark
```

实况由 scripts/prepare-live-photos.mjs 读取 JPEG 内的 MP4，并把完整提取视频留在 assets/photos/20261208/motion-originals/，H.264/AAC 网页副本写入 public/media/。需要本机 ffmpeg 与 ffprobe，核对帧数及时长后写入本地 import-report.json；重复运行会核对并复用已存在的副本，不删除或覆盖原件。

相册内容在 src/data/gallery.ts，所有照片嵌入纵向页面，桌面多列、手机单列，无横向拖动、翻页或加载更多。实况静音自动循环，可见时播放、离屏暂停，允许手动暂停和放大。打开查看器暂停背景实况，Escape 关闭并返回焦点。查看器可通过原生视频控件开启原声音轨。

实况媒体自动播放遵循本次用户的明确要求；系统减少动态设置用于关闭界面位移等装饰动效。

首页名字、标题与简介按用户要求自动入场一次，结束后定格；这段入场在系统关闭常规动画时也保留。验收必须覆盖浏览器的原生动态效果偏好，不能只在强制 `no-preference` 的测试环境中检查。

## OpenCV 作品素材

原始证书 PDF 和 easy_hard.jpg 在 assets/opencv/。证书按完整单页渲染预览，匹配图片保持完整内容与长宽比。页面位于 Projects/OpenCVEvidence.tsx，匹配图支持原生 dialog 放大、Escape 关闭和焦点返回；证书卡片打开完整 PDF。

运行 node scripts/prepare-opencv-assets.mjs，再运行 node scripts/optimize-images.mjs opencv-matching opencv-certificate。新克隆使用已提交的 public/ 网页素材即可构建。PDF 发布副本与用户授权的原件逐字节一致，scripts/check-public-content.mjs 只放行这一文件及其已审核 SHA-256。

## 发布验收

- 执行 npm run lint、npm run check:public、npm run format:check、npm run build。
- 检查 1440px、1024px、768px、390px、320px，双语与系统深色模式。
- 检查 200% 文字放大、增强对比度、减少透明度与键盘焦点。
- 所有照片在截图前等待解码，不能把懒加载中的黑色背景当作验收结果。
- 验证实况确实自动循环、离屏暂停、手动暂停与恢复；不能只看封面或按钮标签。
- 验证相册全部展示、查看器、项目展开、菜单 Escape、锚点及复制邮箱。
- 发布后核对线上 HTML 资源哈希与最终 dist 一致。

## 版本保留

重构前的源码、资源、文档、配置及旧 dist 保留在网站目录旁 website-backups/20261208-apple-redesign-before/；第一版中间结果保留在该备份下 first-pass/。本次不删除文件，不打包 ZIP，不安装 Apple Design Skill。
