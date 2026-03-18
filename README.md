# 🌍 MultiPage Translato — Figma Plugin

**Duplicate Figma pages and auto-translate all text layers into multiple languages with one click.**

Built for designers who manage App Store Connect screenshots, Google Play Store listings, or any multilingual design workflow. Select your pages, pick your target languages, and let the plugin handle the rest — it clones each page and replaces every text layer with its translated version.

![MultiPage Translato — Figma Plugin](screenshot.png)

---

## The Problem

If you're shipping an app to multiple markets, you need localized App Store screenshots for every language. Manually duplicating pages, copying translations, and pasting them one by one is tedious, error-prone, and time-consuming — especially when you're dealing with 10, 20, or 30+ languages.

## The Solution

MultiPage Translato automates the entire process:

1. Pick which pages to translate
2. Select target languages (supports all 39 App Store Connect languages)
3. Click **"Çevir & Kopyala"** (Translate & Copy)
4. The plugin duplicates each page per language, translates every text node, and names the new pages with language codes like `[EN-US]`, `[DE]`, `[JA]`

That's it. 5 pages × 39 languages = 195 localized pages generated automatically.

---

## Features

- **Batch page cloning** — Select one or more pages and duplicate them for each target language
- **Auto-translation** — All text layers are translated via Google Translate (no API key required)
- **39 languages** — Full App Store Connect language support including regional variants
- **Preserves design** — Fonts, styles, layout, and positioning remain intact
- **Progress tracking** — Real-time progress bar with status updates
- **Select/deselect all** — Quick toggles for both pages and languages
- **Smart font handling** — Loads original fonts automatically, falls back to Inter if unavailable

---

## Supported Languages

| | | | |
|---|---|---|---|
| Turkish | Arabic | Catalan | Chinese (Simplified) |
| Chinese, Traditional | Croatian | Czech | Danish |
| Dutch | English (Australia) | English (Canada) | English (U.K.) |
| English (U.S.) | Finnish | French | French (Canada) |
| German | Greek | Hebrew | Hindi |
| Hungarian | Indonesian | Italian | Japanese |
| Korean | Malay | Norwegian | Polish |
| Portuguese (Brazil) | Portuguese (Portugal) | Romanian | Russian |
| Slovak | Spanish (Mexico) | Spanish (Spain) | Swedish |
| Thai | Ukrainian | Vietnamese | |

These match the languages available in **App Store Connect** for app metadata and screenshots.

---

## Installation

1. Download or clone this repository
2. Open the **Figma Desktop App** (plugins can't be loaded from the web version)
3. Go to **Menu → Plugins → Development → Import plugin from manifest...**
4. Select the `manifest.json` file from the downloaded folder
5. The plugin will appear under **Plugins → Development → MultiPage Translato**

---

## Usage

1. Open your Figma file with the pages you want to translate
2. Run the plugin: **Plugins → Development → MultiPage Translato**
3. **Select the source language** from the dropdown (the language your designs are currently in)
4. **Check the pages** you want to translate
5. **Check the target languages** (or click "Tümünü Seç" to select all)
6. Click **"Çevir & Kopyala"**
7. Wait for the progress bar to complete — new pages will appear in your page list

### Example

You have 5 App Store screenshot pages in English and want to localize for German, French, Japanese, Korean, and Spanish:

→ 5 pages × 5 languages = **25 new pages** created automatically

Each new page is named with the original name + language code:
- `Screenshots [DE]`
- `Screenshots [FR]`
- `Screenshots [JA]`
- `Screenshots [KO]`
- `Screenshots [ES]`

---

## How It Works

```
manifest.json    → Plugin metadata, permissions, and allowed domains
code.js          → Figma Plugin API logic (page cloning, text node traversal, font loading)
ui.html          → User interface + translation engine (Google Translate API calls)
```

The plugin uses Figma's `PageNode.clone()` to create exact copies of pages, then walks through every `TEXT` node in the cloned page and replaces its content with the translated version. Translation requests are batched (5 at a time with 200ms delays) to avoid rate limiting.

Font handling is automatic — the plugin reads the font used in each text node, loads it via `figma.loadFontAsync()`, and applies the translated text. If a font fails to load, it falls back to Inter Regular.

---

## Important Notes

- **Translation quality**: This plugin uses Google Translate's free endpoint. Translations are good for previewing layouts and catching localization issues, but you should have a native speaker review the final copy before publishing to the App Store.
- **No API key required**: The plugin uses a free Google Translate endpoint — no setup, no keys, no cost.
- **Rate limits**: If you're translating a very large number of pages with many text layers, the process may take a few minutes. The progress bar keeps you informed.
- **Regional variants**: Languages like English (U.S.) vs English (U.K.) or Portuguese (Brazil) vs Portuguese (Portugal) use the same base translation but create separate pages so you can manually adjust regional differences.

---

## Contributing

Found a bug or want to add a feature? Feel free to open an issue or submit a pull request.

---

## Author

**Bircan Bayram** — [bircanbayram.com](https://bircanbayram.com)

---

## License

MIT License — use it, modify it, share it.
