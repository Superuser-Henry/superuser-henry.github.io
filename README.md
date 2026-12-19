# Henry Huang 个人主页

## 本地查看

首次运行请使用 Node.js 22.13 或以上，在仓库根目录依次执行 `npm ci --prefix tools/whisper-desk`、`npm run build --prefix tools/whisper-desk` 和 `npm test`。之后在 macOS 双击 `Preview.command`。也可以在本目录执行 `npm run preview`，浏览器打开 [本地主页](http://127.0.0.1:4173/)。用完在终端按 Control+C 即可关掉服务。

`dist/` 是已生成的静态网站。工具使用 JavaScript 模块，完整预览请使用本地服务。只想看首页，也可以直接打开 `dist/index.html`。

## 编辑

| 文件 | 用途 |
| --- | --- |
| `src/projects.mjs` | 精选项目、分类、工具地址和显示状态 |
| `src/content.mjs` | 经历、相册、社交账号和文档路径 |
| `src/templates.mjs` | 导航、首屏、个人介绍、联系区和弹窗 |
| `src/graphics.mjs`、`src/artwork.mjs` | 个人图标、地砖上的插图和项目封面 |
| `assets/css/styles.css` | 颜色、字号、排版、响应式设计和减少动态效果 |
| `assets/js/interactions.js` | 筛选、菜单、达拉斯时间、看图和简历预览 |
| `assets/js/play.js` | 标题变字、照片回弹和地砖互动 |
| `assets/js/photos.js` | 图片选档、按需加载和断网恢复 |
| `src/photo.mjs`、`src/photo-catalog.mjs` | 图片标签和自动生成的尺寸清单 |
| `assets/images/` | 多尺寸 WebP 照片和简历预览 |
| `assets/documents/` | 原版 PDF 简历和音乐史论文 |

改完运行 `npm test`，它会先重新构建网站，再检查主页和工具路径。浏览器刷新即可查看。只需构建时用 `npm run build`。请在源文件中修改，构建会覆盖 `dist/` 中的同名文件。

更新简历时请同时更换 PDF 和 `assets/images/resume.webp`，后者是手机与桌面共用的单页预览。

## 照片自适应加载

首页根据照片在页面上的尺寸、裁切比例、屏幕像素密度、网络状况和省流量偏好选择图片。相册和项目照片滚动到附近时才开始加载。点击预览时先显示已加载的缩略图，随后换成适合当前窗口的大图。网络改善时会升级可见图片。网络变慢时，已显示的图片保留清晰度，新请求按当前网速选图。

| 网络情况 | 首屏单张宽度上限 | 项目和相册宽度上限 | 点开放大宽度上限 |
| --- | ---: | ---: | ---: |
| 慢网或省流量 | 256 px | 384 px | 540 px |
| 一般或信息不足 | 384 px | 800 px | 1080 px |
| 高速 | 800 px | 1440 px | 2560 px |

访问时优先参考浏览器提供的[网络信息](https://developer.mozilla.org/en-US/docs/Web/API/NetworkInformation)，同时用本站最近几次[资源传输](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceResourceTiming)估算速度。不发测速请求，不记录访客数据。禁用 JavaScript 时，浏览器仍能按 `srcset` 和 `sizes` 显示页面照片。用浏览器开发者工具查看网络请求，筛选 `webp` 并关掉缓存后刷新，即可比较限速前后的大小。打开照片后解除限速可以观察自动升级。

### 更换原片

已有的 12 张照片和 99 个 WebP 文件可以直接使用。只有替换原片时才需要重新生成。`scripts/prepare-photos.cjs` 的 `originals` 表指向原站仓库的 `assets/images` 目录内的文件。修车照使用已公开的横版构图，保留原裁切以避开车牌。导入脚本会校正方向、移除原片元数据，并限制最高宽度，较小的原片不会被放大。

在 macOS 上可用以下命令重新导入。将 `IMAGES` 改为原仓库的实际照片目录。转换出的 PNG 可以放在站点目录外。构建和预览均不依赖 sharp。

```sh
IMAGES="/path/to/superuser-henry.github.io/assets/images"
npm install --no-save --package-lock=false sharp@0.35.6
TEMP_DIR="$(mktemp -d)"
sips -s format png "$IMAGES/gallery/RAW pic for web/BicycleandLake.heic" --out "$TEMP_DIR/lake.png"
npm run photos -- "$IMAGES" "$TEMP_DIR/lake.png"
npm test
```

## 工具入口

生成的短路径和已有路径都保留完整静态文件。GitHub Pages 无需服务器重写规则。两个地址来自同一份工具文件，后续更新只需换掉 `tools/` 下的对应目录并重新构建。访问 `/tools/` 会回到主页工具列表。

| 工具 | 新地址 | 原地址 |
| --- | --- | --- |
| Instax Layout | `/instax/` | `/tools/instax-layout/` |
| Whisper Desk | `/whisper/` | `/tools/whisper-desk/` |
| smartADSB | `/adsb/` | `/tools/smart-adsb/` |
| Life Balance | `/balance/` | `/tools/work-life-balance/` |

Whisper Desk 从 `tools/whisper-desk/dist` 读取构建产物。修改该工具后需要先重新构建。

smartADSB 原版的 `js/smartADSB-main.js` 在第 122、348 行存在未解决的合并标记。当前保留项目介绍和新旧路径，主页不主动引导访客进入。修复并验证工具后，可在 `src/projects.mjs` 去掉它的 `unavailable: true` 并重新构建。

## 参考与素材

内容和照片来自 [原站仓库](https://github.com/Superuser-Henry/superuser-henry.github.io/tree/6434e2f50fce57666141778557b6ca9dca21d615)。沿用 Fieldnotes 的静态生成结构、分类浏览和相册交互，按所给 DESIGN.md（2026-10-06 采集的 [Plnty](https://plnty.app/)）调整色彩、字号和节奏，参考 [Animorio 的动效拆解](https://animorio.com/en/journal/plnty-how-its-made/) 编写交互。

参考文档列出的 KMR Apparat 和 Suisse Intl 未附字体文件。若本机没有这两种字体，默认使用随站点提供的 Geist，手写标注使用 Caveat。字体许可保存在 `assets/fonts/`。
