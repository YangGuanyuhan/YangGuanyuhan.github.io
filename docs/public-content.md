# 公开内容与隐私边界

## 内容来源与表述

实习区根据本人提供的经历材料整理，只保留公司、岗位、月份、概括性职责与通用技术。使用“参与”描述职责，不将岗位改写为独立负责全部研发，也不虚构量化业绩。

研究兴趣是未来关注方向，不表示已被录取、已加入实验室或已取得对应科研成果。课程项目与开源贡献分别标注，不使用无法核实的 GSoC 官方身份。

OpenCV 组织的已合并 PR 于 2026-09-08 核验，共 5 个：

- [原生 ALIKED 与 LightGlue 接口 #28986](https://github.com/opencv/opencv/pull/28986)
- [张量广播修复 #28692](https://github.com/opencv/opencv/pull/28692)
- [ONNX 类型语义修复 #29621](https://github.com/opencv/opencv/pull/29621)
- [模型与参考数据 #1366](https://github.com/opencv/opencv_extra/pull/1366)
- [回归测试模型 #1400](https://github.com/opencv/opencv_extra/pull/1400)

[DISK + LightGlue 扩展 #29392](https://github.com/opencv/opencv/pull/29392) 在核验时仍开放，不计入已合并成果。更新状态前重新查询公开记录。

## 不公开的信息

不提交原始申请材料、实习报告、证件、成绩单、未经用户明确授权的证书扫描件或签名印章、学号、身份证号、私人电话、住址、导师联系方式、内部项目名、客户信息、系统地址、访问凭据或业务资料。页面仅保留既有公开邮箱与 GitHub 联系入口。

2026-12-08 用户明确要求公开 OpenCV Summer of AI 2026 结业证书及匹配图片。已逐页核对这一单页证书，公开 public/documents/opencv-summer-of-ai-2026.pdf 及其完整预览；原件保留在 assets/opencv/。公开内容脚本用文件路径与 SHA-256 精确放行这份证书，其他文档和归档仍须单独审阅。

新增原始照片保留在 Git 忽略的 `assets/photos/`，只提交压缩后的 WebP；图片副本去除 EXIF、XMP 与 IPTC。照片保留原有色彩，不使用黑白滤镜，不改动原图。

## 发布检查

`npm run check:public` 扫描网页来源中的常见证件号、电话和密钥模式，并检查公开图片元数据。该检查只是辅助，无法判断所有商业保密内容；发布前仍须人工核对新增文案和 Git 差异。

本次移除的手机号不再出现在当前网页与构建产物中。既有公开 Git 历史不会因页面更新自动消失；不要在未协调的情况下重写仓库历史。
