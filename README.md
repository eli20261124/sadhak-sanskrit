# Sadhak

Minimal Sanskrit learning web app for the Heart Sutra.

## What It Does

- Renders the sutra as three-line word blocks: Devanagari, IAST, and Chinese translation.
- Shows word-by-word etymology in a root analysis panel.
- Highlights root components in dark red.
- Marks high-frequency words with a gold star and gold border.

## Files

- `sadhak/index.html` - page shell
- `sadhak/style.css` - layout and typography
- `sadhak/main.js` - rendering and interaction logic
- `sadhak/src/data/heart_sutra.json` - sutra data

## Run Locally

Use any static server from the repository root or the `sadhak/` folder.

Example:

```bash
cd sadhak
python3 -m http.server 8787
```

Open `http://localhost:8787` in a browser.

## Notes

- The app uses vanilla HTML, CSS, and JavaScript.
- Sanskrit typography uses Google Fonts `Noto Serif Devanagari`.
