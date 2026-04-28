# Product Hunter AI — Your Browser's Shopping Copilot

**A Chrome extension that scrapes product data from Daraz, eBay, and AliExpress — price, title, ratings — and pipes it through AI to help you instantly decide if a product is worth your money. Like having a shopping assistant that lives in your browser.**

![Chrome Extension](https://img.shields.io/badge/Platform-Chrome_Extension-4285F4?logo=google-chrome&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Architecture-Manifest_V3-green)
![JavaScript](https://img.shields.io/badge/Language-JavaScript-F7DF1E?logo=javascript&logoColor=black)
![OpenRouter](https://img.shields.io/badge/AI_Backend-OpenRouter-blueviolet)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 🔴 The Problem This Solves

Online shoppers waste hours comparing products across Daraz, eBay, and AliExpress — reading reviews, comparing prices, guessing quality. There's no quick way to tell if a product is actually worth buying. This extension automates the research: scrape, analyze, decide. Who it's for: online shoppers, dropshippers, deal hunters, product researchers.

## 🚀 What This Actually Does

You land on a Daraz product page. Product Hunter AI instantly scrapes the title, price, and rating. It stores this data locally. When you open the popup, the extension sends the scraped data through OpenRouter AI (your choice of model) and returns a quick verdict: Is this product a good deal? Are the reviews suspicious? Should you buy or skip?

---

## ⚙️ Capabilities

| Capability | What It Does |
|------------|--------------|
| **One-Click Product Scrape** | Auto-extracts price, title, and rating from Daraz.pk, eBay, and AliExpress |
| **Local Storage** | Saves last-viewed product for popup access |
| **AI-Powered Analysis** | Connects to OpenRouter API for product evaluation |
| **Configurable API Key** | Options page to set your own OpenRouter key |
| **Manifest V3** | Modern Chrome extension architecture, future-proof |
| **Cross-Platform** | Works on Daraz.pk, eBay, AliExpress (more coming) |

---

## 🌍 Supported Platforms

- **Daraz.pk** (CSS selectors: `.pdp-price_type_normal`, `.pdp-mod-product-badge-title`, `.score-average`)
- **eBay.com**
- **AliExpress.com**
- *More can be added via `host_permissions` in `manifest.json`*

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Extension Framework** | Chrome Extensions Manifest V3 |
| **Scraping** | Vanilla JavaScript DOM selectors |
| **Storage** | `chrome.storage.local` API |
| **AI Backend** | OpenRouter API (multi-model) |
| **UI** | Popup HTML + Options page |

---

## ⚡ Installation

1. Clone the repo:
   ```bash
   git clone https://github.com/Alchemist-PANDA/Product-hunter-.git
   cd Product-hunter-
   ```
2. Go to `chrome://extensions` → Enable **Developer mode**.
3. Click **Load unpacked** → Select the repo folder.
4. Go to **Options** → Set your OpenRouter API key.
5. Browse Daraz/eBay/AliExpress — extension auto-scrapes.

---

## 📸 Screenshots

![Popup View](docs/screenshots/popup.png)
![Options Page](docs/screenshots/options.png)
![Content Script](docs/screenshots/content_script.png)

*(See the [screenshots directory](docs/screenshots/) for all visual assets)*

---

## 🗂️ Project Structure

```text
Product-hunter-/
├── manifest.json        # Extension config (Manifest V3)
├── content.js           # Product scraper (auto-runs on product pages)
├── popup.html           # Extension popup UI
├── options.html         # API key settings page
└── README.md
```

---

## 🏗️ Engineering Decisions Worth Noting

- **Why Manifest V3?** Latest Chrome extension standard, better security, service-worker based.
- **Why Vanilla JS (no React/jQuery)?** Zero dependencies, instant load, no build step.
- **Why `chrome.storage.local`?** Data persists across page navigations, no backend needed.
- **Why OpenRouter?** One API key gives access to multiple AI models, user chooses.

---

## 🔮 What's Coming Next

- Price history tracking across visits
- Auto product comparison (Daraz vs eBay same product)
- One-click "Buy or Skip" verdict in popup
- Support for more platforms (Amazon, Shopee, etc.)

---

<div align="center">
  <p>Built with 🧠 and JavaScript.</p>
  <p>Licensed under MIT.</p>
  <h3>⭐ If you find this project useful, please consider giving it a star! ⭐</h3>
</div>
