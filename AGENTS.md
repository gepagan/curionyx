# Curionyx Site — Project Rules

## Folder Map
- `index.html` — Home / Threshold
- `essays/` — Essay index and full reading room pages (`sample-essay.html`)
- `sound/` — Minimalist dark HTML5 audio room reading `.mp3` files from `audio/`
- `archive/` — Curated reading, film/media notes, and Marginalia by theme
- `offerings/` — Unhurried shelf for future digital editions (Stripe / Gumroad links)
- `assets/css/style.css`, `assets/js/main.js`, `assets/js/player.js` — Shared styles and scripts
- `audio/` — Drop local `.mp3` tracks here for the Sound room
- `raw_data/` — Scratch files only; never link production assets from here

## Verification Commands
- Hallmark lint: `node "../.agents/skills/hallmark/scripts/sloplint.mjs" index.html essays/index.html essays/sample-essay.html sound/index.html archive/index.html offerings/index.html --genre editorial`
- Relative link & file check: `python3 -c "import pathlib, re; ..."` (verify all local `href`/`src` targets resolve cleanly)
