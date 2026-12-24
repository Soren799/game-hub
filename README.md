# GameHub · 游戏大厅

打开浏览器，挑一款小游戏。第一款可玩的作品是《捏捏屋》，可以捏碎甜点的脆皮，再慢慢揉开内芯。

**[进入大厅](https://play.7991111.xyz/)**　·　[直接玩《捏捏屋》](https://play.7991111.xyz/games/mochi-house/)　·　[接入游戏与部署](docs/publishing.md)

[![GameHub 首页，精选游戏为捏捏屋，下方是带有可玩和示例标识的游戏卡片](docs/images/home.jpg)](https://play.7991111.xyz/)

## 逛逛游戏库

- **找游戏**　按分类筛选，或按 `/` 搜索。按 `Esc` 清空搜索或关闭详情。
- **选游戏**　切换网格和列表视图，或点「随机看看」打开一张游戏卡片。
- **收藏游戏**　点心形图标收藏，回到「最近浏览」找回刚看过的游戏。记录保存在当前浏览器里。

目前有 1 款可玩的游戏和 8 张示例卡片。认准「可玩」标识就能直接进入游戏。

## 本地运行

使用 Node.js 22.12 或更新的 22.x 版本，在项目根目录执行以下命令。

```sh
npm ci
npm run dev
```

打开终端显示的地址。Windows 用户完成依赖安装后，也可以双击 `本地预览.cmd`。运行 `npm run build` 检查类型并生成 `dist/`，再用 `npm run preview` 预览。

## 项目结构

大厅使用 React、TypeScript、Vite 和 Tailwind CSS。各款游戏可以独立运行。

| 位置 | 用途 |
| --- | --- |
| [src/data/games.ts](src/data/games.ts) | 标题、分类、排序和游戏入口 |
| [public/art](public/art/) | 游戏封面 |
| [public/games/mochi-house](public/games/mochi-house/) | 《捏捏屋》的独立页面和返回大厅入口 |
| [scripts](scripts/) | 像素插画绘制脚本 |

[更新记录](https://github.com/Soren799/game-hub/commits/main/)　·　[部署记录](https://github.com/Soren799/game-hub/actions/workflows/deploy-edgeone.yml)

## 参与开发与许可

[开发与发布](CONTRIBUTING.md) · [变更记录](CHANGELOG.md) · [第三方组件与素材](THIRD_PARTY.md)

本项目的原创代码采用 [MIT 许可证](LICENSE)。第三方组件与素材保留各自的许可条款。
