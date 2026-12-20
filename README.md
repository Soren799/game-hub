# GameHub 游戏大厅

这是本地展示用的 React、TypeScript 和 Vite 项目。首页包含 8 个虚构的游戏条目和本地像素插画，仅供预览布局和交互。未接入游戏或账号。

## 本地运行

在本目录运行 `npm.cmd run dev`，打开终端中显示的本地链接。也可以双击 `本地预览.cmd`。关闭预览终端即可停止该次服务。

项目依赖已安装。更换电脑后请在 Node.js 22.12 或更高的 22.x 环境运行 `npm.cmd ci`。用 `npm.cmd run build` 执行类型检查并生成 dist。

## 更换内容

- 在 `src/data/games.ts` 修改标题、分类、简介和精选排序。`featured` 数值越小越靠前，省略该字段可只在列表中展示。
- 将对应 PNG 封面放在 `public/art/<id>.png`。普通封面按约 16∶9 显示，首张月夜横幅采用全宽画面。像素插画的绘制源码保存在 scripts 目录中，修改现有图片时无需运行它。
- 每个条目使用唯一且稳定的 id。收藏和最近浏览存在当前浏览器、当前地址的 localStorage，未上传至服务器。
- 按 / 聚焦搜索，按 Esc 清空当前搜索或关闭详情。
## GitHub Actions 自动发布

推送到 Soren799/game-hub 的 main 分支后，GitHub Actions 在 Node 22 上构建。未配置仓库 Secret `EDGEONE_API_TOKEN` 时只运行构建。保存密钥后在 Actions 中手动运行 GameHub · EdgeOne。

首次发布会在 Token 对应的工作空间创建独立的 game-hub 项目，选择 overseas 区域。成功后把摘要中的项目 ID 保存为仓库变量 `EDGEONE_PROJECT_ID`。同名项目已存在但未配置 ID 时会停止，避免覆盖其他站点。以后每次推送自动发布 dist。

部署工具与前端依赖分开锁定。密钥只能保存在 GitHub Actions Secrets，不要放在前端环境变量或代码中。预览链接在 Actions 运行摘要中，有效期受平台限制。