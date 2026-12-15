<div align="center">

<img src="shuixian-unified/images/icon-192.png" width="84" alt="水仙的 AI 提示词">

# 水仙的 AI 提示词

**5,736 条中文 AI 绘画提示词：按主题探索、快速搜索、复制即用。**

12 大类 · 79 个细分主题 · 中英双语 · 无需登录

[在线逛画廊](https://prompt.qqsrc.com/) · [功能介绍](#功能) · [本地运行与部署](#本地运行与部署) · [English](README.en.md)

[![Latest release](https://img.shields.io/github/v/release/BaYue-SYJ/shuixian-prompts?label=latest%20release)](https://github.com/BaYue-SYJ/shuixian-prompts/releases/latest)
[![Stars](https://img.shields.io/github/stars/BaYue-SYJ/shuixian-prompts?style=flat)](https://github.com/BaYue-SYJ/shuixian-prompts/stargazers)
[![Forks](https://img.shields.io/github/forks/BaYue-SYJ/shuixian-prompts?style=flat)](https://github.com/BaYue-SYJ/shuixian-prompts/network/members)

</div>

<img src="docs/screenshots/features/01-home.png?v=20261215" alt="水仙提示词花园首页" width="100%">

## 项目简介

水仙是一个免费、开源的中文 AI 绘画提示词花园。我们把适用于 Midjourney、Stable Diffusion、Flux、ChatGPT、Gemini、即梦、可灵、豆包、海螺等工具的提示词整理成可搜索、可筛选、可收藏的作品集，并为条目提供生成效果图，方便浏览和复用。

站点采用纯静态架构：无需注册，也没有站点账号。收藏、备注和使用记录保存在当前浏览器中；作品图片由 Cloudflare R2 提供。

**在线站点：<https://prompt.qqsrc.com/>**

## 功能

### 按主题发现灵感

- **12 大类、79 个细分主题**：显示实时条数，桌面和平板上细分主题完整换行，手机上可横向浏览。
- **快速搜索**：支持模糊匹配、标签和 ID 搜索，也支持拼音首字母，例如输入 `sbpk` 查找“赛博朋克”。
- **组合筛选**：按分类、媒介、风格、色调筛选，并可只看已收藏、已备注或用过的提示词。
- **多种浏览方式**：瀑布流或列表显示，可按最新、最热或随机排序。

| 桌面端：细分主题完整换行 | 平板端：分类与小类自适应 |
| --- | --- |
| <img src="docs/screenshots/features/category-nav-desktop.png?v=20261215b" alt="桌面端画廊分类导航" width="100%"> | <img src="docs/screenshots/features/category-nav-tablet.png?v=20261215b" alt="平板端画廊分类导航" width="100%"> |

| 手机端：当前分类 | 手机端：横向继续浏览 |
| --- | --- |
| <img src="docs/screenshots/features/category-nav-mobile.png?v=20261215b" alt="手机端分类栏当前视图" width="100%"> | <img src="docs/screenshots/features/category-nav-mobile-next.png?v=20261215b" alt="手机端横向浏览后续细分主题" width="100%"> |

<img src="docs/screenshots/showcase/gallery.png?v=20261215b" alt="新画廊布局与提示词卡片示例" width="100%">

### 复制、收藏与整理

- **一键复制提示词**：包含参数模板的提示词可先填写参数，再复制成品。
- **作品详情与灯箱**：查看完整提示词和多图作品，支持图片切换、下载与上下文浏览。
- **收藏合集**：创建多个合集、整理顺序、跨合集移动，也可以导出或导入 JSON、Markdown、CSV。
- **个人标记**：添加备注、记录使用状态；数据保存在本机浏览器。

| 标签筛选 | 中国城市海报详情 · ID #3843 | 收藏合集 |
| --- | --- | --- |
| <img src="docs/screenshots/features/03-facets.png?v=20261215b" alt="媒介、风格和色调筛选" width="100%"> | <img src="docs/screenshots/features/07-detail.png?v=20261215b" alt="中国城市地标海报作品详情，ID 3843" width="100%"> | <img src="docs/screenshots/features/08-collections.png?v=20261215b" alt="多合集收藏管理" width="100%"> |

### 轻量、响应式的体验

- **适配桌面、平板和手机**：分类浏览、搜索和卡片布局会随屏幕宽度调整。
- **图片按需加载**：首屏附近的图片优先请求，其余图片滚动到附近时再加载。
- **中英双语与 PWA**：可切换界面语言，也可安装到设备；离线时可打开应用外壳和已缓存内容。
- **命令面板**：按 `Ctrl / ⌘ + K` 搜索页面、分类和常用功能；按 `?` 查看快捷键。

## 界面预览

| 首页 | 命令面板 |
| --- | --- |
| <img src="docs/screenshots/features/01-home.png?v=20261215b" alt="首页" width="100%"> | <img src="docs/screenshots/features/02-command-palette.png?v=20261215b" alt="命令面板" width="100%"> |

| English home | 手机端导航 |
| --- | --- |
| <img src="docs/screenshots/features/10-english-home.png?v=20261215b" alt="英文首页" width="100%"> | <img src="docs/screenshots/features/16-mobile-nav.png?v=20261215b" alt="手机端导航菜单" width="100%"> |

### 提示词效果示例

以下示例展示不同主题的生成效果。作品由站点提示词生成，更多内容可在[在线画廊](https://prompt.qqsrc.com/)中浏览。

| 动漫角色设定 | 海报设计 | 人像摄影 | 生活抓拍 |
| --- | --- | --- | --- |
| <img src="docs/screenshots/showcase/cat-01-anime-rolesheet.jpg?v=20261215" alt="动漫角色设定" width="100%"> | <img src="docs/screenshots/showcase/cat-02-poster-singapore.jpg?v=20261215" alt="城市海报" width="100%"> | <img src="docs/screenshots/showcase/cat-03-portrait-fashion.jpg?v=20261215" alt="人像摄影" width="100%"> | <img src="docs/screenshots/showcase/cat-04-snapshot.jpg?v=20261215" alt="生活抓拍" width="100%"> |

| 插画艺术 | 表情贴纸 | 产品设计 | 汽车视觉 |
| --- | --- | --- | --- |
| <img src="docs/screenshots/showcase/cat-05-illustration-papercut.jpg?v=20261215" alt="剪纸插画" width="100%"> | <img src="docs/screenshots/showcase/cat-06-sticker.jpg?v=20261215" alt="表情贴纸" width="100%"> | <img src="docs/screenshots/showcase/cat-07-product-fridge.jpg?v=20261215" alt="文创产品" width="100%"> | <img src="docs/screenshots/showcase/cat-08-car-poster.jpg?v=20261215" alt="汽车视觉" width="100%"> |

| 游戏美术 | 空间设计 | 人物主题 |
| --- | --- | --- |
| <img src="docs/screenshots/showcase/cat-09-game-mecha.jpg?v=20261215" alt="游戏机甲" width="100%"> | <img src="docs/screenshots/showcase/cat-10-interior.jpg?v=20261215" alt="空间设计" width="100%"> | <img src="docs/screenshots/showcase/cat-11-xiaolan.jpg?v=20261215" alt="人物主题" width="100%"> |

> 成人向分类不在此处展示。

## 本地运行与部署

本站通过 `fetch` 加载数据，请通过本地 HTTP 服务打开，不要直接双击 HTML 文件。

```bash
git clone https://github.com/BaYue-SYJ/shuixian-prompts.git
cd shuixian-prompts
python -m http.server 8094 --directory shuixian-unified
```

然后访问 <http://localhost:8094/>。

### 部署到 Cloudflare Pages

将仓库中的 `shuixian-unified/` 作为静态站点根目录。直接上传时，上传该目录中的站点文件及子目录；连接 Git 构建时，将构建输出目录设为 `shuixian-unified`。项目无需安装依赖或运行打包命令。

`_headers` 已配置静态资源缓存策略。修改 CSS、JavaScript、HTML 或 Service Worker 后，请同步更新对应资源版本和 Service Worker 缓存版本，再部署新文件。

## 项目结构

```text
shuixian-prompts/
├── README.md                 中文说明
├── README.en.md              English documentation
├── LICENSE                   项目使用与署名约定
├── docs/                     功能截图与示例图
└── shuixian-unified/         可直接部署的静态站点
    ├── index.html            首页
    ├── gallery.html          提示词画廊
    ├── detail.html           作品详情
    ├── search.html           搜索
    ├── favorites.html        收藏合集
    ├── about.html            关于
    ├── submit.html           投稿
    ├── components/           页面组件
    ├── css/                  样式
    ├── js/                   页面逻辑与中英文案
    ├── data/                 提示词、分类和拼音数据
    ├── images/               站点图标与本地静态图片
    ├── tools/                本地维护和校验脚本
    ├── userscript/           浏览器用户脚本
    ├── sw.js                 Service Worker
    ├── manifest.webmanifest  PWA 配置
    └── _headers              Cloudflare Pages 响应头
```

## 数据与图片

列表数据与完整提示词分开加载：画廊先读取轻量列表；打开详情或复制时，再按需读取完整提示词。

| 文件 | 用途 |
| --- | --- |
| `data/list.part1~3.json` | 标题、分类、图片路径和热度等列表数据 |
| `data/prompts.part1~3.json` | 完整提示词正文 |
| `data/meta.json`、`data/categories.json` | 分类结构和统计 |
| `data/pinyin.json` | 拼音首字母搜索数据 |

作品图托管于 Cloudflare R2，站点通过 `js/base.js` 中的 `IMG_BASE` 地址加载。提示词和示例的原始版权归各自作者所有；本项目负责整理与展示。

## 相关项目

| 项目 | 说明 |
| --- | --- |
| [shuixian-manju-skills](https://github.com/BaYue-SYJ/shuixian-manju-skills) | 短剧漫剧创作技能：从小说到成片的创作流程 |
| [threads-ai-radar](https://github.com/BaYue-SYJ/threads-ai-radar) | 按互动量追踪 Threads 热门内容 |
| [zimeiti-workbuddy](https://github.com/BaYue-SYJ/zimeiti-workbuddy) | 公众号、小红书与短视频创作工具箱 |
| [web-html-image-skill](https://github.com/BaYue-SYJ/web-html-image-skill) | 使用 HTML/CSS 制作图片，不依赖生图模型 |
| [Awesome-shuixian-prompts-archive](https://github.com/BaYue-SYJ/Awesome-shuixian-prompts-archive) | 本项目历史版本归档 |

## 许可

本项目采用署名使用协议：可学习、fork、二次开发和非商业转载；请保留出处并链接回本仓库，衍生项目需注明来源，商业使用需先联系作者授权。完整条款见 [LICENSE](LICENSE)。

提示词与图片来自公开渠道的整理与收录，版权归各自原作者。使用者应自行确认素材的授权范围。

## 联系

- 网站：<https://prompt.qqsrc.com/>
- 公众号：**水仙的AI提示词**，分享 AI 工具与提示词相关内容。
- 微信：**Kas2026**，公益交流群，不收取费用。
- 投稿、纠错或建议：请提交 [GitHub Issue](https://github.com/BaYue-SYJ/shuixian-prompts/issues)。

| 赞赏码 | 微信 | 公众号 |
|:---:|:---:|:---:|
| <img src="docs/reward-qr.jpg?v=20261215" width="180" alt="赞赏码"> | <img src="docs/wechat-qr.jpg?v=20261215" width="180" alt="微信二维码"> | <img src="docs/wechat-mp-qr.jpg?v=20261215" width="180" alt="公众号二维码"> |

## 致谢

感谢 [Linux.Do](https://linux.do) 社区的交流、讨论与支持。

---

<div align="center">

[![Star History Chart](https://api.star-history.com/svg?repos=BaYue-SYJ/shuixian-prompts&type=Date)](https://star-history.com/#BaYue-SYJ/shuixian-prompts&Date)

更新记录见 [GitHub Releases](https://github.com/BaYue-SYJ/shuixian-prompts/releases)。如果这个项目对你有帮助，欢迎点亮 ⭐。

</div>