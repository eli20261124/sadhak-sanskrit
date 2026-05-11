# Sadhak

**A minimalist Sanskrit etymology web app for the Heart Sutra.**  
**梵文心經逐詞詞源解析工具**

---

## English

Sadhak is a static, browser-based study tool for reading the Sanskrit *Prajñāpāramitā Hṛdaya* (Heart Sutra) word by word. Every word is broken down into its etymological roots and morphological components.

### Features (V2)

- **9 sentence groups** — the full Heart Sutra divided into natural phrases, each with its original source line shown as a header.
- **Three-line word blocks** — Devanagari script, IAST romanisation, and English/Chinese translation stacked per word.
- **Root analysis panel** — click any word to see its complete morphological decomposition (prefix → root → suffix), with roots highlighted in dark red.
- **Sandhi notes** — 26 words carry sandhi change annotations; a small gold dot marks them; the panel shows the full phonological rule on click.
- **繁中 / EN toggle** — switch the entire UI and all 116 word translations + 366 component glosses between Traditional Chinese and English instantly.
- **High-frequency words** — marked with a gold ★ and gold border.
- **Save as PDF** — browser print stylesheet included.
- Fully responsive — sticky side panel on desktop, bottom drawer on mobile.

### Live Demo

**[https://eli20261124.github.io/sadhak-sanskrit/](https://eli20261124.github.io/sadhak-sanskrit/)**

### Run Locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` in a browser.

### Tech Stack

- Vanilla JavaScript, HTML5, CSS3 — no build tools, no frameworks.
- Sanskrit typography: [Noto Serif Devanagari](https://fonts.google.com/noto/specimen/Noto+Serif+Devanagari) via Google Fonts.
- Data: `src/data/heart_sutra.json` — 9 sentences, 116 words, 366 etymological components.

### Files

| File | Purpose |
|---|---|
| `index.html` | App shell |
| `style.css` | Layout and typography |
| `main.js` | Rendering and interaction logic |
| `src/data/heart_sutra.json` | Full sutra data with etymology |

---

## 繁體中文

**薩達卡（Sadhak）** 是一個靜態網頁工具，用於逐詞研讀梵文《般若波羅蜜多心經》。每個詞彙均拆解為詞源字根與形態學組成。

### 功能特色（V2）

- **9個句群分組** — 完整心經依自然語意切分，每組附原文句子作為標題。
- **三行詞塊排版** — 每個詞彙縱向顯示天城體、IAST羅馬拼音、中英文譯義。
- **字根分析面板** — 點擊任意詞彙，即可查看完整形態分析（前綴→字根→後綴），字根以深紅色高亮。
- **連聲（Sandhi）注釋** — 26個詞彙標有語音變化說明；金色圓點標記，點擊後面板顯示完整音韻規則。
- **繁中／EN 切換** — 一鍵切換全部介面語言、116個詞彙譯義及366個組件釋義。
- **高頻詞標記** — 金色★與金色邊框標示常見詞彙。
- **儲存為PDF** — 內建列印樣式表。
- 完整響應式設計 — 桌面版側邊固定面板，手機版底部抽屜。

### 線上展示

**[https://eli20261124.github.io/sadhak-sanskrit/](https://eli20261124.github.io/sadhak-sanskrit/)**

### 本地運行

```bash
python3 -m http.server 8080
```

開啟瀏覽器訪問 `http://localhost:8080`

### 技術架構

- 純 Vanilla JavaScript、HTML5、CSS3，無任何框架或建置工具。
- 梵文字體：[Noto Serif Devanagari](https://fonts.google.com/noto/specimen/Noto+Serif+Devanagari)（Google Fonts）。
- 資料：`src/data/heart_sutra.json` — 9句、116詞、366個詞源組件。
