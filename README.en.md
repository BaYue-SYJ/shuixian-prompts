<div align="center">

<img src="shuixian-unified/images/icon-192.png" width="84" alt="Shuixian AI Prompts">

# Shuixian AI Prompts

**5,736 Chinese AI art prompts. Explore by theme, search quickly, and copy what inspires you.**

12 main categories · 79 subcategories · Chinese and English · No account required

[Browse the gallery](https://prompt.qqsrc.com/) · [Features](#features) · [Run and deploy](#run-locally-and-deploy) · [简体中文](README.md)

[![Latest release](https://img.shields.io/github/v/release/BaYue-SYJ/shuixian-prompts?label=latest%20release)](https://github.com/BaYue-SYJ/shuixian-prompts/releases/latest)
[![Stars](https://img.shields.io/github/stars/BaYue-SYJ/shuixian-prompts?style=flat)](https://github.com/BaYue-SYJ/shuixian-prompts/stargazers)
[![Forks](https://img.shields.io/github/forks/BaYue-SYJ/shuixian-prompts?style=flat)](https://github.com/BaYue-SYJ/shuixian-prompts/network/members)

</div>

<img src="docs/screenshots/features/01-home.png?v=20261215" alt="Shuixian prompt garden home page" width="100%">

## About

Shuixian is a free, open-source library of Chinese AI art prompts. It brings together prompts for Midjourney, Stable Diffusion, Flux, ChatGPT, Gemini, Jimeng, Kling, Doubao, Hailuo, and other image tools in a collection you can search, filter, save, and reuse. Entries include generated artwork to help you explore ideas visually.

The site is fully static. No registration or site account is required. Favorites, notes, and usage history stay in your browser. Artwork is served from Cloudflare R2.

**Live site: <https://prompt.qqsrc.com/>**

## Features

### Find ideas by theme

- **12 main categories and 79 subcategories**, with live counts. Subcategories wrap on desktop and tablet, and scroll horizontally on phones.
- **Fast search** with fuzzy matching, tags, IDs, and pinyin initials. For example, type `sbpk` to find “赛博朋克”.
- **Combined filters** for category, medium, style, and color, plus saved, noted, or previously used prompts.
- **Multiple views and sorting**: masonry or list, sorted by newest, most liked, or random.

| Desktop: subcategories wrap into full rows | Tablet: categories adapt to the screen |
| --- | --- |
| <img src="docs/screenshots/features/category-nav-desktop.png?v=20261215b" alt="Desktop gallery categories" width="100%"> | <img src="docs/screenshots/features/category-nav-tablet.png?v=20261215b" alt="Tablet gallery categories" width="100%"> |

| Mobile: current categories | Mobile: continue scrolling |
| --- | --- |
| <img src="docs/screenshots/features/category-nav-mobile.png?v=20261215b" alt="Mobile category row" width="100%"> | <img src="docs/screenshots/features/category-nav-mobile-next.png?v=20261215b" alt="Additional mobile subcategories after scrolling" width="100%"> |

<img src="docs/screenshots/showcase/gallery.png?v=20261215b" alt="Updated gallery layout and prompt card examples" width="100%">

### Copy, save, and organize

- **Copy a prompt in one click**. Fill in template parameters first when available, then copy the completed prompt.
- **Prompt details and lightbox** with full prompt text, multi-image browsing, downloads, and contextual navigation.
- **Collections** with multiple boards, reordering, moving prompts between boards, and JSON, Markdown, or CSV import and export.
- **Personal notes and usage markers** stored locally in the current browser.

| Faceted filters | Chinese city poster details · ID #3843 | Collections |
| --- | --- | --- |
| <img src="docs/screenshots/features/03-facets.png?v=20261215b" alt="Medium, style, and color filters" width="100%"> | <img src="docs/screenshots/features/07-detail.png?v=20261215b" alt="Chinese city landmark poster prompt, ID 3843" width="100%"> | <img src="docs/screenshots/features/08-collections.png?v=20261215b" alt="Multiple prompt collections" width="100%"> |

### A responsive, lightweight experience

- **Desktop, tablet, and phone layouts** adapt category browsing, search, and prompt cards to the screen.
- **Images load on demand**: images near the first viewport are prioritized, and the rest load as you scroll.
- **Chinese and English UI, plus PWA support**. Install the site on your device and reopen the shell and cached content offline.
- **Command palette**: press `Ctrl / ⌘ + K` to search pages, categories, and actions. Press `?` to view keyboard shortcuts.

## More screenshots

| Home page | Command palette |
| --- | --- |
| <img src="docs/screenshots/features/01-home.png?v=20261215b" alt="Home page" width="100%"> | <img src="docs/screenshots/features/02-command-palette.png?v=20261215b" alt="Command palette" width="100%"> |

| English home | Mobile navigation |
| --- | --- |
| <img src="docs/screenshots/features/10-english-home.png?v=20261215b" alt="English home page" width="100%"> | <img src="docs/screenshots/features/16-mobile-nav.png?v=20261215b" alt="Mobile navigation menu" width="100%"> |

### Prompt examples

These examples show artwork generated from prompts in the site. Browse more in the [online gallery](https://prompt.qqsrc.com/).

| Anime character sheet | Poster design | Portrait photography | Everyday photography |
| --- | --- | --- | --- |
| <img src="docs/screenshots/showcase/cat-01-anime-rolesheet.jpg?v=20261215" alt="Anime character sheet" width="100%"> | <img src="docs/screenshots/showcase/cat-02-poster-singapore.jpg?v=20261215" alt="City poster" width="100%"> | <img src="docs/screenshots/showcase/cat-03-portrait-fashion.jpg?v=20261215" alt="Portrait photography" width="100%"> | <img src="docs/screenshots/showcase/cat-04-snapshot.jpg?v=20261215" alt="Everyday photography" width="100%"> |

| Illustration | Sticker art | Product design | Automotive visuals |
| --- | --- | --- | --- |
| <img src="docs/screenshots/showcase/cat-05-illustration-papercut.jpg?v=20261215" alt="Papercut illustration" width="100%"> | <img src="docs/screenshots/showcase/cat-06-sticker.jpg?v=20261215" alt="Sticker art" width="100%"> | <img src="docs/screenshots/showcase/cat-07-product-fridge.jpg?v=20261215" alt="Product design" width="100%"> | <img src="docs/screenshots/showcase/cat-08-car-poster.jpg?v=20261215" alt="Automotive visuals" width="100%"> |

| Game art | Interior design | Portrait theme |
| --- | --- | --- |
| <img src="docs/screenshots/showcase/cat-09-game-mecha.jpg?v=20261215" alt="Game art" width="100%"> | <img src="docs/screenshots/showcase/cat-10-interior.jpg?v=20261215" alt="Interior design" width="100%"> | <img src="docs/screenshots/showcase/cat-11-xiaolan.jpg?v=20261215" alt="Portrait theme" width="100%"> |

> Adult-oriented categories are not shown here.

## Run locally and deploy

The site loads data with `fetch`, so run it over HTTP instead of opening the HTML files directly.

```bash
git clone https://github.com/BaYue-SYJ/shuixian-prompts.git
cd shuixian-prompts
python -m http.server 8094 --directory shuixian-unified
```

Then open <http://localhost:8094/>.

### Deploy to Cloudflare Pages

Use `shuixian-unified/` as the static site root. For a direct upload, upload the site files and subdirectories inside that folder. For a Git-connected project, set the build output directory to `shuixian-unified`. No dependency installation or bundling step is required.

`_headers` contains the static asset cache policy. After changing CSS, JavaScript, HTML, or the Service Worker, update the corresponding asset and Service Worker cache versions before deploying.

## Project structure

```text
shuixian-prompts/
├── README.md                 Chinese documentation
├── README.en.md              English documentation
├── LICENSE                   Usage and attribution terms
├── docs/                     Screenshots and examples
└── shuixian-unified/         Deployable static site
    ├── index.html            Home page
    ├── gallery.html          Prompt gallery
    ├── detail.html           Prompt details
    ├── search.html           Search
    ├── favorites.html        Collections
    ├── about.html            About
    ├── submit.html           Submissions
    ├── components/           Reusable page components
    ├── css/                  Styles
    ├── js/                   App logic and translations
    ├── data/                 Prompts, categories, and pinyin data
    ├── images/               Site icons and local assets
    ├── tools/                Local maintenance and verification scripts
    ├── userscript/           Browser userscript
    ├── sw.js                 Service Worker
    ├── manifest.webmanifest  PWA manifest
    └── _headers              Cloudflare Pages headers
```

## Data and images

The site separates lightweight listing data from full prompt text. The gallery loads the lists first; full prompt records are fetched as needed when you open details or copy a prompt.

| File | Purpose |
| --- | --- |
| `data/list.part1~3.json` | Titles, categories, image paths, and popularity |
| `data/prompts.part1~3.json` | Full prompt text |
| `data/meta.json`, `data/categories.json` | Category structure and counts |
| `data/pinyin.json` | Pinyin initial search data |

Artwork is hosted on Cloudflare R2 and loaded from the `IMG_BASE` address in `js/base.js`. Prompt text and artwork were collected from public sources; copyright belongs to their respective authors.

## Related projects

| Project | Description |
| --- | --- |
| [shuixian-manju-skills](https://github.com/BaYue-SYJ/shuixian-manju-skills) | A short-drama toolkit covering the workflow from story to finished video |
| [threads-ai-radar](https://github.com/BaYue-SYJ/threads-ai-radar) | Tracks trending Threads posts by engagement |
| [zimeiti-workbuddy](https://github.com/BaYue-SYJ/zimeiti-workbuddy) | A toolkit for WeChat, Xiaohongshu, and short-form video creation |
| [web-html-image-skill](https://github.com/BaYue-SYJ/web-html-image-skill) | Create images with HTML and CSS without an image model |
| [Awesome-shuixian-prompts-archive](https://github.com/BaYue-SYJ/Awesome-shuixian-prompts-archive) | Archive of earlier project versions |

## License

This project uses an attribution-based license: you may study, fork, adapt, and redistribute it for non-commercial use. Keep the credit and link back to this repository, identify the source in derivative projects, and contact the author for commercial permission. See [LICENSE](LICENSE) for the full terms.

Prompt text and artwork were collected from public sources. Copyright belongs to the respective authors; users are responsible for confirming usage rights.

## Contact

- Website: <https://prompt.qqsrc.com/>
- WeChat public account: **水仙的AI提示词** — AI tools and prompt writing.
- WeChat: **Kas2026** — a free community group for people interested in technology.
- Submissions, corrections, and suggestions: open a [GitHub Issue](https://github.com/BaYue-SYJ/shuixian-prompts/issues).

| Support the author | WeChat | Public account |
|:---:|:---:|:---:|
| <img src="docs/reward-qr.jpg?v=20261215" width="180" alt="Support QR code"> | <img src="docs/wechat-qr.jpg?v=20261215" width="180" alt="WeChat QR code"> | <img src="docs/wechat-mp-qr.jpg?v=20261215" width="180" alt="Public account QR code"> |

## Thanks

Thanks to the [Linux.Do](https://linux.do) community for sharing ideas, discussion, and support.

---

<div align="center">

[![Star History Chart](https://api.star-history.com/svg?repos=BaYue-SYJ/shuixian-prompts&type=Date)](https://star-history.com/#BaYue-SYJ/shuixian-prompts&Date)

See [GitHub Releases](https://github.com/BaYue-SYJ/shuixian-prompts/releases) for updates. If this project is useful to you, consider leaving a ⭐.

</div>