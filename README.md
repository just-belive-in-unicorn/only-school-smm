# ONLY SCHOOL SMM — дизайн-система і скіл

Джерело правил для всіх SMM-макетів ONLY SCHOOL: дописи й каруселі 4:5, Live / Design Stories, обкладинки Reels / TikTok і YouTube, рекламні креативи, картинки для Telegram.

Візуальна версія системи в Claude: https://claude.ai/artifact/5mcR9jmrbouNgf4zWFSCRa

## Структура

| Шлях | Що це |
|---|---|
| `project/README.md` | **почати звідси**: найважливіші правила, протокол роботи над макетом |
| `project/01-foundations.md` … `10-rubrics.md` | розділи: основи (колір, типографіка, головна група), брендова графіка, голос, принципи, формати, **каталог композицій**, ассети, чекліст, компоненти, рубрики |
| `project/tokens.json` | токени — єдине джерело значень (кольори предметів, градієнти, відступи, радіуси, тіні) |
| `project/tokens.css`, `project/manifest.json`, `project/api/` | згенеровані з токенів файли й довідка |
| `project/components/` | компоненти з прев'ю (`bundle.css`, `bundle.js`) |
| `project/assets/` | логотипи, пазли, рубрики, фони, текстури, референси (`References/`) і еталонні роботи (`Works/`) |
| `project/fonts/` | усі шрифти системи: Druk Text LCG, Gilroy, Caveat |
| `project/tools/os-check.txt` | скрипт автоматичної перевірки макета (Python) |
| `skill/only-school-smm-layout/` | скіл для Claude: як вести макет від брифу до здачі |
