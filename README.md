# ONLY SCHOOL SMM — дизайн-система і скіл

Джерело правил для всіх SMM-макетів ONLY SCHOOL: дописи й каруселі 4:5, Live / Design Stories, обкладинки Reels / TikTok і YouTube, рекламні креативи, картинки для Telegram.

Репозиторій — копія дизайн-системи «ONLY SCHOOL SMM» з Claude (артефакт `269f1b4d-27fb-4931-89b9-4f07c78381c5`) станом на 05.12.2026, плюс скіл для агентів.

## Структура

| Шлях | Що це |
|---|---|
| `project/README.md` | **почати звідси**: найважливіші правила, протокол роботи над макетом |
| `project/01-foundations.md` … `10-rubrics.md` | розділи: основи (колір, типографіка, головна група), брендова графіка, голос, принципи, формати, **каталог композицій**, ассети, чекліст, компоненти, рубрики |
| `project/tokens.json` | токени — єдине джерело значень (кольори предметів, градієнти, відступи, радіуси, тіні) |
| `project/tokens.css`, `project/manifest.json`, `project/api/` | згенеровані з токенів файли й довідка |
| `project/components/` | компоненти з прев'ю (`bundle.css`, `bundle.js`) |
| `project/assets/` | логотипи, пазли, рубрики, фони, текстури, референси (`References/`) і еталонні роботи (`Works/`) |
| `project/fonts/` | Caveat (OFL). **Druk і Gilroy тут немає** — див. `project/fonts/README.md` |
| `project/tools/os-check.txt` | скрипт автоматичної перевірки макета (Python) |
| `skill/only-school-smm-layout/` | скіл для Claude: як вести макет від брифу до здачі |

## Як дати це своєму Claude-агенту

1. Дай агенту посилання на цей репозиторій і попроси прочитати `project/README.md`, `project/06-compositions.md`, `project/05-formats.md` перед будь-яким макетом.
2. Скіл: завантаж папку `skill/only-school-smm-layout/` як скіл у Claude (Settings › Capabilities › Skills) або просто дай агенту прочитати `SKILL.md`.
3. Шрифти Druk Text LCG і Gilroy — з ліцензованого джерела команди (не з цього репозиторію).

## Головне правило

Заголовок і зміст — одна група: заголовок → 60px → зміст; група по центру робочої зони. Деталі — `project/01-foundations.md`, розділ «Головна група».
