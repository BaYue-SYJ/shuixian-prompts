<div align="center">

<img src="shuixian-unified/images/icon.svg" width="96" alt="Shuixian's AI Prompts">

# 水仙的AI提示词 · Shuixian's AI Prompts

**5,736 curated Chinese AI-art prompts — search, browse, copy in one click. Fully open source.**

12 categories · 79 subcategories · a preview image for every prompt · no login required

[🖥 Live site](https://prompt.qqsrc.com/) ·
[✨ Features](#-features) ·
[🚀 Deploy](#-run-locally--deploy) ·
[🕘 Changelog](https://github.com/BaYue-SYJ/shuixian-prompts/releases) ·
[中文](README.md)

</div>

<img src="docs/screenshots/features/01-home.png?v=20261210" alt="Home" width="100%">

## What is this

A **Chinese prompt library for AI art**: prompts collected from all over the place, each paired with its generated result, so you can find them, understand them and copy them straight into your tool.

The prompts cover Midjourney, Stable Diffusion, Flux, ChatGPT and Gemini, plus Chinese models such as Jimeng (即梦), Kling (可灵), Doubao (豆包), Hailuo (海螺) and Wenxin Yige (文心一格). The site is **pure static pages**; code and data are fully open source, while the images live in Cloudflare R2 — the repository only holds code and JSON.

**Live site: <https://prompt.qqsrc.com/>**

## 🖼️ What it looks like

<img src="docs/screenshots/showcase/gallery.png?v=20261210" alt="Gallery" width="100%">

A category tree on the left — 12 categories and 79 subcategories, each with a live count — and a card wall on the right showing the actual result image. Grid / list views, plus a random-walk mode. Click any card for the lightbox; the detail view holds the full prompt with one-click copy.

## 🎨 What the prompts produce

Every prompt ships with its result image. One pick per category, 11 in total — the original files served on the site, not re-encoded
((大凶) is an adult-oriented category and is not shown here):

<table>
<tr><td align="center" valign="top"><sub><b>Anime & 2D · character sheet</b></sub><br><img src="docs/screenshots/showcase/cat-01-anime-rolesheet.jpg?v=20261210c" alt="Anime character sheet" width="96%"></td><td align="center" valign="top"><sub><b>Posters & ads · city type</b></sub><br><img src="docs/screenshots/showcase/cat-02-poster-singapore.jpg?v=20261210c" alt="City typographic poster" width="96%"></td><td align="center" valign="top"><sub><b>Portrait · fashion</b></sub><br><img src="docs/screenshots/showcase/cat-03-portrait-fashion.jpg?v=20261210c" alt="Fashion portrait" width="96%"></td><td align="center" valign="top"><sub><b>Snapshots · home</b></sub><br><img src="docs/screenshots/showcase/cat-04-snapshot.jpg?v=20261210c" alt="Everyday snapshot" width="96%"></td></tr>
<tr><td align="center" valign="top"><sub><b>Illustration · paper-cut</b></sub><br><img src="docs/screenshots/showcase/cat-05-illustration-papercut.jpg?v=20261210c" alt="Paper-cut illustration" width="96%"></td><td align="center" valign="top"><sub><b>Other / unclassified · stickers</b></sub><br><img src="docs/screenshots/showcase/cat-06-sticker.jpg?v=20261210c" alt="Sticker sheet" width="96%"></td><td align="center" valign="top"><sub><b>Product & e-commerce · merch</b></sub><br><img src="docs/screenshots/showcase/cat-07-product-fridge.jpg?v=20261210c" alt="Enamel fridge magnet" width="96%"></td><td align="center" valign="top"><sub><b>Vehicles & 3D · car poster</b></sub><br><img src="docs/screenshots/showcase/cat-08-car-poster.jpg?v=20261210c" alt="Car poster" width="96%"></td></tr>
<tr><td align="center" valign="top"><sub><b>Games · mecha ink</b></sub><br><img src="docs/screenshots/showcase/cat-09-game-mecha.jpg?v=20261210c" alt="Mecha ink-wash" width="96%"></td><td align="center" valign="top"><sub><b>Architecture & space · interior</b></sub><br><img src="docs/screenshots/showcase/cat-10-interior.jpg?v=20261210c" alt="Interior proposal" width="96%"></td><td align="center" valign="top"><sub><b>Xiaolan · city portrait</b></sub><br><img src="docs/screenshots/showcase/cat-11-xiaolan.jpg?v=20261210c" alt="City portrait" width="96%"></td></tr>
</table>

## ✨ Features

**Find**

- Keyword search: fuzzy matching (`海报设计` also hits 「设计感海报」), with highlight in results
- Pinyin initials: type `sbpk` to get 赛博朋克 (cyberpunk)
- Facet tags: medium (12) / style (16) / tone (8), with live counts and multi-select
- Filters: only-with-image / with-note / favourites / used
- Command palette: `Ctrl / ⌘ + K` searches commands, categories and prompts in one box

**Use**

- One-click copy; `{parameter}` placeholders are left as-is so you can fill them in
- Image download (filename auto-built from title + ID), `#id=` deep links, context-aware ‹ › paging in the lightbox
- Notes and a “used” counter — saved as you type, kept in your browser only

**Manage**

- Collections: multiple collections, drag-and-drop ordering, move between collections
- Export to Markdown / JSON / CSV (BOM included so Excel opens it cleanly), and re-import your own JSON

**More**

- Full bilingual UI: click `EN / 中` to translate the whole site, including all 87 category names (12 categories + 79 subcategories); the choice is remembered
- PWA: installable to desktop, browse the shell and lightweight data offline; press `?` for shortcuts
- Userscript: summon a sidebar to search and copy from ChatGPT / Claude / Gemini / Midjourney / 即梦 pages

## 🚀 Run locally & deploy

Serve it over HTTP — opening the HTML directly will hit `fetch` CORS limits:

```bash
git clone https://github.com/BaYue-SYJ/shuixian-prompts.git
cd shuixian-prompts
python -m http.server 8094 --directory shuixian-unified
```

Open <http://localhost:8094/>.

**Deploy**: `shuixian-unified/` is a self-contained static folder — drag it into Cloudflare Pages or any static host.
Caching rules live in `_headers`; after changing CSS / JS run `python tools/bump_version.py` to bump `?v=` and `ASSET_VERSION`, then purge the cache.

<details>
<summary>More screenshots (prompt detail / command palette / facets / collections / English UI / mobile)</summary>

| Prompt detail · copy & save | Command palette ⌘K |
| --- | --- |
| <img src="docs/screenshots/features/07-detail.png?v=20261210" alt="Prompt detail"> | <img src="docs/screenshots/features/02-command-palette.png?v=20261210" alt="Command palette"> |

| Facet tags | Collections manager |
| --- | --- |
| <img src="docs/screenshots/features/03-facets.png?v=20261210" alt="Facet tags"> | <img src="docs/screenshots/features/08-collections.png?v=20261210" alt="Collections"> |

| English UI | Mobile |
| --- | --- |
| <img src="docs/screenshots/features/10-english-home.png?v=20261210" alt="English UI"> | <img src="docs/screenshots/features/16-mobile-nav.png?v=20261210" alt="Mobile"> |

</details>

## 📁 Project layout

```
shuixian-unified/          The site (self-contained, deployable as-is)
├── index.html  gallery.html  categories.html  detail.html  search.html
├── favorites.html  about.html  sponsor.html  submit.html  404.html
├── components/  css/      Components and styles
├── js/
│   ├── base.js            Data loading, cards, lightbox, favourites
│   ├── features.js        Variable filling / facets / search / palette / collections / i18n
│   └── i18n.js            233 UI strings + 87 category names
├── data/                  Dataset
├── tools/                 Maintenance scripts (pinyin table, version bump, i18n injection, tests)
├── userscript/            Tampermonkey sidebar script
├── sw.js  manifest.webmanifest   PWA
├── robots.txt  images/og-cover.png   SEO & social share cover
└── _headers               Cloudflare Pages caching rules
docs/                      Feature notes + screenshots
```

> Older source trees are not kept here — they are archived at
> [Awesome-shuixian-prompts-archive](https://github.com/BaYue-SYJ/Awesome-shuixian-prompts-archive).

## 🗂 Data

Loaded in layers: a lightweight list renders the first screen, the full data is fetched only when you open a detail view or copy a prompt.

| File | Contents |
| --- | --- |
| `data/list.part1~3.json` | Lightweight list (title, category, likes, image path) — first screen |
| `data/prompts.part1~3.json` | Full data including the `prompt` body — loaded on demand |
| `data/meta.json` `data/categories.json` | Category structure (major → subcategory tree / flat map) |
| `data/pinyin.json` | Hanzi → pinyin-initial table used by pinyin search |

Fields: `id` `title` `prompt` `image` `thumb` `images` `category` `likes` `w` `h`.

Images are not distributed with the repository: originals live in Cloudflare R2 and the site loads them from
`https://r2.qqsrc.com`. The base URL is the `IMG_BASE` constant in `js/base.js`.

## 🔗 Related projects

| Project | Description |
| --- | --- |
| [shuixian-manju-skills](https://github.com/BaYue-SYJ/shuixian-manju-skills) | A six-piece drama toolkit: from novel to finished short drama |
| [threads-ai-radar](https://github.com/BaYue-SYJ/threads-ai-radar) | Threads viral-content radar, ranked by engagement |
| [zimeiti-workbuddy](https://github.com/BaYue-SYJ/zimeiti-workbuddy) | Creator Buddy: a toolbox for WeChat, Xiaohongshu and short video |
| [web-html-image-skill](https://github.com/BaYue-SYJ/web-html-image-skill) | web-image: render images with HTML/CSS, no image model required |
| [Awesome-shuixian-prompts-archive](https://github.com/BaYue-SYJ/Awesome-shuixian-prompts-archive) | Archived older versions of this project |

## 📄 License

**Attribution licence**: free to study, fork, build upon and repost non-commercially, but please
**keep the credit and link back to this repository**; derivatives must state their source, and commercial use
requires permission from the author first. See [LICENSE](LICENSE) for details.

The prompts and images in this repository were collected and curated from public sources; **copyright belongs to
their respective authors**. This project only organises, categorises and displays them. Please verify the rights
before any commercial use.

## 💬 Contact

- Live site: <https://prompt.qqsrc.com/>
- WeChat Official Account: **水仙的AI提示词** — frequent posts on AI tools and prompts
- WeChat: **Kas2026** — a free community group, no fees; tech-minded folks welcome
- Submissions, fixes and suggestions: open an [Issue](https://github.com/BaYue-SYJ/shuixian-prompts/issues)

| Tip jar | WeChat | Official account |
|:---:|:---:|:---:|
| <img src="docs/reward-qr.jpg" width="180" alt="Tip jar"> | <img src="docs/wechat-qr.jpg" width="180" alt="WeChat"> | <img src="docs/wechat-mp-qr.jpg" width="180" alt="Official account"> |

## ❤️ Thanks

| Community | Note |
| --- | --- |
| [Linux.Do](https://linux.do) | Share, discuss and follow along with the community — recognised by the LINUX DO community |

---

<div align="center">

[![Star History Chart](https://api.star-history.com/svg?repos=BaYue-SYJ/shuixian-prompts&type=Date)](https://star-history.com/#BaYue-SYJ/shuixian-prompts&Date)

<sub>

**Release notes live in [Releases](https://github.com/BaYue-SYJ/shuixian-prompts/releases)** — this README describes the project itself and is not updated for every version.

If this library helps you, a ⭐ is the best way to say thanks.

</sub>

</div>
