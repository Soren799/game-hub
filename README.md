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

[线上大厅](https://game-hub.edgeone.dev/) · [部署记录](https://github.com/Soren799/game-hub/actions/workflows/deploy-edgeone.yml)

推送到 main 分支后，GitHub Actions 使用 Node 22 构建，将 dist 发布到独立的 game-hub 项目。也可以从 Actions 手动运行。检查 Deploy game-hub to EdgeOne 步骤是否成功。若缺少密钥，工作流会跳过发布，仅验证构建。

- 仓库变量 `EDGEONE_PROJECT_ID` 已绑定目标项目。不要删除该变量或改为日记站的 ID。
- 部署令牌保存在仓库 Secret `EDGEONE_API_TOKEN`。到期后在原工作空间新建令牌，更新密钥并重新运行工作流。请勿把令牌写入代码或前端环境变量。
- 使用 overseas 加速区域。预设域名有地区访问限制。可在部署摘要中打开临时预览链接。
