---
name: only-school-smm-layout
description: Use for any ONLY SCHOOL SMM layout (post, carousel, Live/Design Stories, Reels/TikTok or YouTube cover, ad creative, Telegram image): materials audit, composition from the design system, render, auto-check.
---

# ONLY SCHOOL — макет SMM від брифу до здачі

Скіл каже, **як** працювати. Усі значення (кольори, шрифти, сітки, сліпі зони, композиції, компоненти) — у дизайн-системі «ONLY SCHOOL SMM»; скіл їх не дублює. Відповідай користувачу українською.

**Межі.** Скіл і система — лише про дизайн та оформлення макета. Контент-плани, рубрикатор, стратегію, графік публікацій, підбір тем, аналітику й тексти постів поза макетом не плануй і не вигадуй: тема, повідомлення, дія й тексти приходять із брифу. Попросять таке — скажи, що це поза системою.

**Дизайн-система:** артефакт `269f1b4d-27fb-4931-89b9-4f07c78381c5` (https://claude.ai/artifact/5mcR9jmrbouNgf4zWFSCRa). Читай файли інструментом артефактів `read_file` (slug + path) або з GitHub-репозиторію `only-school-smm` — шляхи `project/...` однакові.

## 1. Прочитай систему (щоразу, коли починаєш новий макет)

Обовʼязково: `project/README.md` (найважливіші правила, протокол), `project/06-compositions.md` (каталог композицій), `project/05-formats.md` (сітки й сліпі зони формату). За потреби: `01-foundations.md` (колір, типографіка, головна група), `09-components.md`, `10-rubrics.md`, `02-brand-graphics.md` (логотип), `03-voice.md`, `08-checklist.md`, `tokens.json`. Перед першим макетом формату відкрий 1–2 еталони цього формату з `project/assets/References/` (`post-ref-*`, `yt-ref-*`, `reels-ref-*`, `live-ref-*`, `carousel-trig-*`, `story-own-*`) і `project/assets/Works/`.

Шрифти для рендеру: `project/fonts/DrukTextLCG-Medium.ttf`, `Gilroy-Medium.ttf`, `Gilroy-Regular.ttf` (сторіс), `Caveat-Regular.ttf` (`read_file` з `paths`, щоб отримати файли). У GitHub-репозиторії `only-school-smm` вони лежать у тій самій папці `project/fonts/`. Логотип: `project/assets/Logos/`.

**Синхронізація з GitHub (MUST, щоразу).** Перед роботою звір живу систему (хеші `list_files` артефакту) і цей скіл (`SKILL.md`, `scripts/`, `tests/`) з `main` репозиторію `only-school-smm`; правки користувачки, яких немає на GitHub, — коміт і пуш одразу (автор `just-belive-in-unicorn <just-belive-in-unicorn@users.noreply.github.com>`, без Co-Authored-By). Власні зміни системи чи скілу — в артефакт і на GitHub в одній роботі. Різні правки в обох місцях — не затирай, покажи різницю.

## 2. Задача

Запиши для себе: формат (див. таблицю форматів); предмет (тема кольору); мета; **одне** головне повідомлення; **одна** дія (поле директу, кодове слово, дата) або «дії немає».

## 3. Аудит матеріалів — до верстки (MUST)

Склади таблицю «потрібно → надано → що замість» для кожного кадру: фото / відео, скриншоти-докази, тексти, цифри, дати, кодове слово, фото викладача, логотипи сервісів. Покажи її користувачу **до** верстки одним коротким повідомленням.

- **Live Stories:** лише справжні фото / відео. Бракує чи не підходять (менше фото, ніж кадрів; одне фото на кілька кадрів; немає людини там, де композиція її вимагає; темні / розмиті) — **попередь**: скільки й яких кадрів бракує (що в кадрі, ракурс, вертикально 9:16). Не генеруй і не підставляй сток. Скажуть «роби з тим, що є» — верстай лише кадри, на які є фото.
- **Design Stories, дописи, каруселі, реклама, обкладинки:** на кожне відсутнє зображення — **окремий промпт для генерації**; у макеті на цьому місці сірий плейсхолдер «фото: промпт №N». Структура промпта:
  1. що в кадрі: герой / предмет-метафора теми, дія, емоція — з брифу;
  2. середовище й світло: реалістичне фото, мʼяке студійне чи природне світло, без фільтрів;
  3. колір: тло й акценти в гамі предмета (hex кольорів теми з `tokens.json`), без сторонніх яскравих кольорів;
  4. композиція під макет: пропорції кадру, де вільна зона під головну групу, чи потрібна вирізка (рівне контрастне тло);
  5. обмеження: без тексту, літер, логотипів, водяних знаків; українські реалії; без облич реальних публічних людей;
  6. для серії — спільний стиль і світло для всіх промптів.
- **Не генеруються ніколи:** тексти, цифри, дати, кодове слово, фото викладача. Бракує — запитай; у макеті помітна заглушка, не вигадане значення.

**Ієрархія й призначення (MUST, до верстки).** Для кожного текстового елемента кадру запиши рівень (заголовок / підзаголовок / текст / службовий) і мету (зачепити, пояснити, дані, дія, підпис). Оформлення випливає з цієї пари: однаковий рівень і мета — однаково; однаковий рівень, різна мета — по-різному; різні рівні чи мети не кладуться під одну плашку. Слова-вказівки (тут, сюди, нижче, тисни) — зі стрілкою на ціль. У Live текст здебільшого без плашки. Однакова мета, але різний рівень — теж різне оформлення. Заголовок у сторіс — за README 24: капс у ТЗ завжди Druk (крім абревіатур і кодового слова); без капсу кадр може бути без заголовка, коли головне показує фото, скрін чи відео з однією короткою фразою, текст — великий блок, питання стоїть у стікері, це колаж чи пауза або так сказав автор; інакше довге речення ділиться типографічно, без зміни слів. Заголовок за героєм (вирізка поверх Druk) — коли викладач по центру; вирізка: `rembg` з моделлю `u2net` (зберігає пальці), затемнення вирізки = затемнення тла. Скриншоти-відгуки — вирізати по контуру бульбашки (прозорий PNG: маска заокругленого прямокутника по межах кольору бульбашки), без фону чату й рамок, тінь `drop-shadow`. Пазли — фоном: великі з градієнтом чи візерунок, не дрібні по кутах. Заголовок — переважно 1–2 рядки (3 — виняток із поясненням), максимум 2 кеглі, кожен рядок Druk окремим блоком (інлайн-спани різних кеглів у одному блоці наїжджають на сусідів).

## 4. Композиція

За `06-compositions.md`: структура серії (що першим, що посередині, що останнім) і **код композиції для кожного кадру** (П-О1, П-С2, СД1, СЛ3, Т1, Ю1, РО1…). Ротація: та сама композиція двічі поспіль — лише в середині каруселі (там це обовʼязково); перший і останній кадр — з різних груп; у сторітейлі основа чергується фото ↔ графіка. Якщо жодна композиція не підходить — скажи й опиши нову за формою каталогу.

## 5. Верстка

HTML-полотно в розмірі формату, одне полотно = один кадр. Розмітка ролей потрібна скрипту перевірки:

| data-role | що це |
|---|---|
| `group` | головна група (заголовок + зміст) — обгортка |
| `title` / `subtitle` | заголовок / підводка (з `text-box: trim-both cap alphabetic`) |
| `content` | зміст групи (картка, носій, UI) |
| `plashka` | плашка з текстом (текст має бути по центру) — кожна, включно з плашками-чипами заголовка |
| `text` | багаторядковий текстовий блок |
| `fixed` | закріплене біля краю: шапка, перехід, логотип, стікер |
| `arrow` | стрілка (SVG): A7 — не перетинає й не торкається інших елементів, зазор ≥ 12px |
| `free` | фото навпроліт, тло, декор — не перевіряється |

На полотні: `data-format` (post · carousel · story · live · square · ad-feed · ad-square · ad-story · yt · reels) і `data-w` (ширина формату). `data-rotated` — повернутий елемент (без перевірки колонок); `data-minimal` на групі — фінальний заклик чи обкладинка (поріг заповнення 40% замість 65%).

Головні правила верстки (повністю — у системі):
- **Головна група:** заголовок → 60px → зміст (підводка — 36 видимих, однаково над і під заголовком; підводка над заголовком — на 0,2 її кегля більше від базової лінії (виносні): 44 для 40px; у сторіс — 36 на око: від базової лінії до верху малих літер, у Druk до верху великих, у плашки до видимого краю (README 56)); група по центру робочої зони; робоча зона = поля формату мінус закріплені елементи й 72px від кожного.
- Краї блоків — на колонках сітки або симетрично відносно осі; відстані кратні 12; текст у плашках по центру (Gilroy — `padding-top: 0.076em`; малі літери на плашці в сторіс — `0.056em`); рядки в блоці рівні.
- Сторіс Live (README 47–61): на першій — реакція чи опитування в зоні великого пальця; увесь Gilroy одного розміру; великий текстовий блок унизу; нічого громіздкого над людьми; відгуки компактною групою; `main` предмета переважає `accent`; один великий білий блок на кадр; опитування й тест — стікером Instagram, не власними кнопками; текст на дошку чи аркуш у фото — лише якщо вони порожні або так сказано в ТЗ; на плашці один рядок, дві плашки не поруч; відсоток — смугою чи кільцем точно за числом; викладач у центрі відкритий, елементи врівноважені навколо; фраза поруч із закликом оформлена інакше; обличчя у відео світле, фото не розмивай.
- Жирного Gilroy немає (Medium, у сторіс — Regular; виняток — кодове слово заклику); Caveat — не більше 2–3 слів; дудлів немає; стрілки — тонкі SVG 2.5px; градієнти — лише з токенів `gradient` свого предмета; без свайпів (виняток — README 9) і нумерації; без крапок на тлі.

Мінімальний приклад полотна (допис-карусель, П-С1):

```html
<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><style>
@font-face{font-family:Druk;src:url(DrukTextLCG-Medium.ttf)}
@font-face{font-family:Gilroy;src:url(Gilroy-Medium.ttf)}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#222;display:flex;gap:40px;padding:40px}
.c{position:relative;width:1080px;height:1350px;overflow:hidden;color:#fff;font-family:Gilroy;background:linear-gradient(to bottom right,#582D52,#3F1E3B)}
.head{position:absolute;left:0;right:0;top:72px;text-align:center;font:500 32px/1 Gilroy;color:rgba(255,255,255,.6);text-box:trim-both cap alphabetic}
.zone{position:absolute;left:96px;width:888px;top:166px;bottom:240px;display:flex;flex-direction:column;justify-content:center}
.title{font:500 96px/.9 Druk;letter-spacing:-.05em;text-transform:uppercase;text-box:trim-both cap alphabetic}
.cards{margin-top:60px;display:flex;flex-direction:column;gap:24px}
.card{background:#fff;color:#000;border-radius:24px;padding:60px 48px;font:500 60px/1.15 Gilroy}
.trans{position:absolute;left:50%;transform:translateX(-50%);bottom:96px}
.pl{height:72px;padding:.076em 36px 0;display:flex;align-items:center;border-radius:12px;background:rgba(0,0,0,.45);font:500 40px/1 Gilroy;white-space:nowrap}
</style></head><body>
<div class="c" id="s1" data-format="carousel" data-w="1080">
  <div class="head" data-role="fixed">ONLY SCHOOL</div>
  <div class="zone"><div data-role="group" id="g1">
    <div data-role="title"><div class="title">Логарифм добутку</div><div class="title" style="margin-top:12px;font-size:101px">не дорівнює сумі</div></div>
    <div class="cards" data-role="content">
      <div class="card">log(xy) = log x + log y</div>
      <div class="card">log(x + y) так не працює</div>
    </div></div></div>
  <div class="trans" data-role="fixed"><div class="pl" data-role="plashka">а тепер головна пастка</div></div>
</div>
</body></html>

```

## 6. Рендер і перевірка (MUST перед здачею)

1. Збережи скрипт нижче як `os_check.py` (один раз за сесію). Потрібні `playwright` і `Pillow` (`pip install playwright pillow --break-system-packages`; браузер — `playwright install chromium` або змінна `CHROME` зі шляхом до Chrome).
2. `python3 os_check.py layout.html --out check` — перевіряє кожне полотно: розмір полотна; поля й сліпі зони (A5); колонки — краї на колонках або блок симетричний (A1); головна група — заголовок → 60 → зміст, заголовок ↔ підводка 36 видимих зверху й знизу (підводка над заголовком — на 0,2 її кегля більше від базової лінії (виносні): 44 для 40px), ≥ 72 до закріплених, центр робочої зони й заповнення ≥ 65% (з `data-minimal` — 40%) (A0; для Live центр і заповнення не перевіряються — групу ставить фото); кратність 12 відстаней у групі (A2); центр тексту в плашках за пікселями ±2px, разом із пілюлями (A3); рівні рядки — заголовок ≥ 95%, текст і підводка ≥ 80%, у заголовку не більше 2 кеглів, у Live — один кегль і рядки ≥ 70% (A4); контраст кожного тексту з тим, що під ним, ≥ 4.5:1 по найгіршій ділянці, 3:1 лише для тексту від 48px на рівному кольорі (A6); стрілки не перетинають і не торкаються інших елементів, зазор ≥ 12px (A7). Код виходу 0 — усе ✓.
3. Кожен ✗ виправ і запусти знову, поки не буде ✓. Сітку-накладку `check/<кадр>_grid.png` подивись сам (Read): колонки, поля, баланс.
   У сторіс: якщо головний елемент кадру — один скрін, постав на ньому `data-main-shot`, інакше скрипт не перевірить ширину заголовка (A24, README 67). Плашку-маркер у заголовку верстай окремим рядком: поля рахуй від видимих літер (`text-box: trim-both cap alphabetic` на тексті всередині), відстань до сусіднього рядка — від краю плашки (A23, README 66).
4. Потім очима — те, чого скрипт не бачить: текст у Gilroy починається з малої літери (крім власних назв, абревіатур і дослівних цитат); текст не на обличчях; контраст на стиках (A6 міряє, але кольоровий акцент на строкатому фото перевір ще й очима — не проходить — інша ділянка → тінь тексту → у сторіс, де текст вище чи нижче за обличчя, — м'який градієнт суто зверху чи знизу (обличчя світле; бічного й кутового не роби), де текст на рівні обличчя або обличчя немає, — затемнення всього кадру (від 20% до 50%, найменше, що проходить A6) → лише потім кольоровий блюр предмета; чорний блюр і плашка-латка — ні); ієрархія (одне головне); жива деталь має функцію; Caveat ≤ 3 слів; одне речення — одна плашка (не дві плашки різних кольорів); капс не в сусідніх рівнях ієрархії (капс-заголовок → підзаголовок / ремарка малими, навіть якщо в брифі вони капсом); тексти з брифу дослівно (крім регістру за цим правилом); пункти рівнів B і C з `08-checklist.md`.
5. Рендер PNG кожного кадру в точному розмірі формату (Playwright, `device_scale_factor` 1; для YouTube — 2560×1440 або 1280×720).

```python
#!/usr/bin/env python3
"""ONLY SCHOOL — перевірка макета перед здачею.

Використання:
  python3 os_check.py layout.html [--frame '#s1'] [--out report_dir]

Макет — HTML з одним чи кількома полотнами `[data-format]`
(post | carousel | story | live | square | ad-feed | ad-square | ad-story | yt | reels).
Ролі елементів задаються атрибутом data-role:
  group     — головна група (заголовок + зміст), обгортка
  title     — заголовок (Druk/Gilroy з text-box: trim-both cap alphabetic)
  subtitle  — підводка
  content   — зміст групи (картка, носій, UI)
  plashka   — плашка з текстом усередині (текст має стояти по центру)
  text      — багаторядковий текстовий блок (перевірка рівних рядків)
  fixed     — закріплений елемент біля краю (шапка, перехід, логотип, стікер)
  free      — не перевіряти (фото навпроліт, тло, декор)
  arrow     — стрілка (SVG): A7 — не перетинає й не торкається інших елементів, зазор ≥ 12px
Атрибут data-rotated на елементі вимикає перевірку колонок для нього; нахил плашки (transform) визначається сам.
Атрибут data-minimal на групі (фінальний заклик, обкладинка) знижує поріг заповнення з 2/3 до 40%.
Перевірки: A5 поля й сліпі зони · A1 колонки · A0 група (60 / 36 видимих / 72, центр і заповнення; Live — без центру й заповнення) ·
A2 кратність 12 · A3 центр тексту в плашці (пілюлі — без кутів; малі літери в сторіс і рекламі 9:16 — за висотою малих) · A4 рівні рядки (заголовок ≥ 95%, у Live ≥ 70%, текст ≥ 80%, ≤ 2 кеглі в заголовку, у Live — один) ·
A7 стрілки з зазором ≥ 12px · A8 сторіс: без перепадів ширини рядків, плашок і карток, один кегль заголовка в серії · A9 сторіс: сусідні тексти не відрізняються лише розміром · A10 плашка не тісніша за таблицю розмірів; реклама 9:16: нижче y 1248 — лише кнопка · A11 сторіс: трекінг Druk −0.05em · A12 сторіс: нахилена плашка заходить на сусідній елемент · A13 сторіс: край заголовка = край підзаголовка · A14 Live: підзаголовок від 40px, на кадрі лише з людиною й текстом — 48px · A15 Live: по центру не більше двох сторіс поспіль · A16 Live: маркер лише для Druk, Gilroy на пігулці, плашка не стоїть усередині абзацу · A17 Live: заклик на пігулці — останній і найширший. · A18 сторіс: кодове слово в лапках, жирний Gilroy лише на ньому · A19 Live: Gilroy на кадрі одного розміру (підписи до 30px, UI й скриншоти не рахуються)
Сторіс: відступи в блоці — 36 на око (A0); Live: один рядок на плашці (A20), плашки не ближче 96px одна під одною (A21). Заголовок сторіс — до 140px (A8), з одного слова — без маркера (A22). Маркер у заголовку: 22px від його краю до літер сусіднього рядка, 32 з хвостиками (A23). Єдиний головний скрін кадру познач data-main-shot: заголовок не ширший за нього (A24). Стікер Instagram, бульбашка чату, скриншот — атрибут data-native.
A6: контраст кожного тексту з тим, що під ним на рендері, — ≥ 4.5:1 по найгірших 5% площі під рядком (на фото й неоднорідному тлі — для будь-якого кегля; 3:1 лише для тексту від 48px на рівному кольорі-токені, у сторіс — і для Gilroy Medium від 36px на плашці); тінь тексту враховується, емодзі — ні.
"""
import argparse, asyncio, json, os, re, sys
from statistics import median

FORMATS = {
    # w, h, top, bottom, side, cols, gutter, group_zone (optional y-range for the group)
    'post':      dict(w=1080, h=1350, top=96,  bottom=96,  side=96,  cols=12, gut=24),
    'carousel':  dict(w=1080, h=1350, top=96,  bottom=96,  side=96,  cols=12, gut=24),
    'square':    dict(w=1080, h=1080, top=96,  bottom=96,  side=96,  cols=12, gut=24),
    'ad-feed':   dict(w=1080, h=1350, top=96,  bottom=96,  side=96,  cols=12, gut=24),
    'ad-square': dict(w=1080, h=1080, top=96,  bottom=96,  side=96,  cols=12, gut=24),
    'story':     dict(w=1080, h=1920, top=250, bottom=350, side=120, cols=12, gut=24),
    'live':      dict(w=1080, h=1920, top=250, bottom=350, side=120, cols=12, gut=24),
    'ad-story':  dict(w=1080, h=1920, top=250, bottom=350, side=120, cols=12, gut=24),
    'reels':     dict(w=1080, h=1920, top=420, bottom=420, side=96,  cols=12, gut=24),
    'yt':        dict(w=1280, h=720,  top=72,  bottom=72,  side=88,  cols=12, gut=24),
}
TOL = 2
TITLE_GAP, SUB_GAP, CLEAR = 60, 36, 72
LEAD_GAP = 28  # stories: a lead-in that shares its row with a tilted plashka, from its baseline to the title
XTOP = .2  # Gilroy: x-height is this much of the size below cap height; in stories gaps are counted to the lowercase letters
BLOCKS = 72  # stories: separate blocks stand at least this far apart
PILLS = 96  # Live: two pills one under the other need at least this much air (README 56)
DESC = .2  # Gilroy descenders, all formats except stories: a lead-in above the title sits SUB_GAP + DESC * its size away from its baseline, so the visible gap equals the one under the title
STORY = ('live', 'story')
TILT_LAP = 15  # a tilted plashka above a story title may cover the tops of its letters by this much
TRACK = -0.05  # Druk tracking in stories, em (01-foundations)
MARK_GAP, MARK_TAIL, MARK_PAD = 22, 32, 20  # stories: from a title marker to the letters of the next row; the same when they have tails; padding of the marker (README 66)
MAX_TITLE = 140  # Druk in stories: the largest title size (README 34)
TALL = STORY + ('ad-story',)  # 9:16 frames: lowercase plashka text is centred by its x-height
AD_LOW = 1248  # ads 9:16: only the CTA (data-role="plashka") may stand below this line
PILL_H = ((28, 48), (36, 60), (44, 72), (64, 96))  # text size -> minimum plashka height (01-foundations, «Плашки»)
PILL_STORY = ((28, 48), (36, 60), (48, 72), (64, 96))  # stories: lower plashkas, and this is also the maximum
SUB_MIN, SUB_ALONE = 40, 48  # Live: the smallest subtitle; the subtitle on a frame with only a person and text (README 41)
CAPTION = 30  # Live: captions up to this size may differ from the rest of the Gilroy text
NEAR = 160  # Live: text blocks closer than this read as one column, even when they are separate groups
LOW = .6  # lowercase line on a story plashka: centred between the x-height (.5) and cap height (.7), otherwise it looks too low

JS_COLLECT = r"""
(sel) => {
  const frames = sel ? [document.querySelector(sel)] : [...document.querySelectorAll('[data-format]')];
  return frames.filter(Boolean).map((f, fi) => {
    const fr = f.getBoundingClientRect();
    const k = fr.width / parseFloat(f.dataset.w || fr.width);
    const rel = r => ({x: (r.left - fr.left), y: (r.top - fr.top), r: (r.right - fr.left), b: (r.bottom - fr.top)});
    const lines = (el, marks) => {  // marks: a row on a marker is as wide as the marker
      // text nodes only: a Range over the element also returns the boxes of block children, stretched to the container
      const rs = [], tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (tw.nextNode()) {
        if (!tw.currentNode.textContent.trim()) continue;
        const rg = document.createRange(); rg.selectNodeContents(tw.currentNode);
        let m = marks ? tw.currentNode.parentElement : null; while (m && m !== el && !filled(m)) m = m.parentElement;
        const mb = m && m !== el ? m.getBoundingClientRect() : null;
        rs.push(...[...rg.getClientRects()].filter(r => r.width > 2 && r.height > 2).map(r => mb ? {top: r.top, height: r.height, left: Math.min(r.left, mb.left), right: Math.max(r.right, mb.right)} : r));
      }
      // merge rects on the same line
      const L = [];
      for (const r of rs) {
        const m = L.find(l => Math.abs(l.top - r.top) < r.height * 0.5);
        if (m) { m.left = Math.min(m.left, r.left); m.right = Math.max(m.right, r.right); }
        else L.push({top: r.top, left: r.left, right: r.right});
      }
      return L.map(l => l.right - l.left);
    };
    const inkBox = e => {  // an arrow: the drawn lines, not the svg canvas around them
      const b = [...e.querySelectorAll('path,line,polyline')].map(p => p.getBoundingClientRect());
      if (!b.length) return e.getBoundingClientRect();
      const [l, t, r, d] = [Math.min(...b.map(q => q.left)), Math.min(...b.map(q => q.top)), Math.max(...b.map(q => q.right)), Math.max(...b.map(q => q.bottom))];
      return new DOMRect(l, t, r - l, d - t);
    };
    const filled = e => { const m = getComputedStyle(e).backgroundColor.match(/[\d.]+/g) || []; return m.length === 3 || (m.length > 3 && +m[3] > .3); };
    const texts = e => { const out = [], tw = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); while (tw.nextNode()) if (tw.currentNode.textContent.trim()) out.push(tw.currentNode.parentElement); return out; };
    const plain = e => {  // styles of the text that stands on the photo itself, not on a plashka
      const out = {};
      for (const t of texts(e)) {
        let on = false; for (let x = t; x; x = x.parentElement) { if (filled(x)) on = true; if (x === e) break; }
        const c = getComputedStyle(t); if (!on) out[[c.fontFamily, c.fontSize, c.color]] = {ff: c.fontFamily, fs: parseFloat(c.fontSize), color: c.color};
      }
      return Object.values(out);
    };
    const shapes = [...f.querySelectorAll('*')].filter(e => filled(e) && !e.closest('[data-role="free"],[data-ui],svg') && !(e.closest('[data-role="content"]') && filled(e.closest('[data-role="content"]'))) && texts(e).length && lines(e).length === 1).map(e => {
      const b = e.getBoundingClientRect(), par = e.parentElement.closest('[data-role="subtitle"],[data-role="text"]');
      return {text: e.innerText.trim().replace(/\s+/g, ' ').slice(0, 24), druk: texts(e).every(t => /druk/i.test(getComputedStyle(t).fontFamily)), h: b.height,
              pill: parseFloat(getComputedStyle(e).borderTopLeftRadius) >= b.height / 2 - 1, inPara: !!par && lines(par).length > 1};
    });
    const titleRows = e => {  // rows of a title: letters by font metrics, and the marker under them
      const c = document.createElement('canvas').getContext('2d'), rows = [];
      for (const tw = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); tw.nextNode();) {
        const n = tw.currentNode; if (!n.textContent.trim()) continue;
        const st = getComputedStyle(n.parentElement); c.font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;
        let m = n.parentElement; while (m && m !== e && !filled(m)) m = m.parentElement;
        if (m === e) m = null;
        const mb = m ? rel(m.getBoundingClientRect()) : null, q = c.measureText('Н');
        for (let i = 0; i < n.length; i++) {
          if (!n.data[i].trim()) { if (rows.length && i) rows[rows.length - 1].text += ' '; continue; }
          const rg = document.createRange(); rg.setStart(n, i); rg.setEnd(n, i + 1);
          const r = rg.getClientRects()[0]; if (!r || !r.height) continue;
          const z = r.height / (q.fontBoundingBoxAscent + q.fontBoundingBoxDescent), base = r.top - fr.top + z * q.fontBoundingBoxAscent, cap = z * q.actualBoundingBoxAscent;
          const key = m ? m.id || (m.id = 'oschk_m_' + Math.random().toString(36).slice(2, 8)) : '';
          let l = rows.find(w => w.key === key && Math.abs(w.base - base) < cap / 2);
          if (!l) rows.push(l = {key, base, top: base - cap, cap, text: '', mark: mb && {y: mb.y, b: mb.b}});
          l.text += st.textTransform === 'uppercase' ? n.data[i].toUpperCase() : n.data[i];
        }
      }
      return rows.sort((a, b) => a.base - b.base);
    };
    const isPill = e => {  // one line of text on a fully rounded fill
      const b = e.getBoundingClientRect();
      return filled(e) && b.height <= 100 * k && parseFloat(getComputedStyle(e).borderTopLeftRadius) >= b.height / 2 - 1 && texts(e).length > 0 && lines(e).length === 1;
    };
    const top = e => { let p = e.parentElement; while (p && p !== f) { if (filled(p) && !p.closest('[data-role="free"]')) return false; p = p.parentElement; } return true; };
    const pills = [...f.querySelectorAll('*')].filter(e => isPill(e) && top(e)).map(e => ({box: rel(e.getBoundingClientRect()), text: e.innerText.trim().replace(/\s+/g, ' ').slice(0, 24)}));
    // a paragraph on a fill: Instagram stickers, chat bubbles and screenshots carry data-native, cards built of blocks are UI
    const inline = e => [...e.querySelectorAll('*')].every(x => /inline|contents/.test(getComputedStyle(x).display) || x.tagName === 'BR' || !x.textContent.trim() || (x.parentElement === e && e.children.length === 1));
    const paras = [...f.querySelectorAll('*')].filter(e => filled(e) && !e.closest('[data-native],[data-role="free"],svg') && texts(e).length && lines(e).length > 1 && inline(e)).map(e => e.innerText.trim().replace(/\s+/g, ' ').slice(0, 30));
    const els = [...f.querySelectorAll('[data-role]')].map((e, i) => {
      if (!e.id) e.id = `oschk_${fi}_${i}`;
      const parentGroup = e.closest('[data-role="group"]');
      return {id: e.id, role: e.dataset.role, rotated: e.hasAttribute('data-rotated') || (e.dataset.role === 'plashka' && Math.abs(new DOMMatrix(getComputedStyle(e).transform).b) > .001),
              box: rel(e.dataset.role === 'arrow' ? inkBox(e) : e.getBoundingClientRect()), lines: lines(e), rowW: lines(e, true), pill: e.dataset.role === 'plashka' || isPill(e),
              inGroup: parentGroup && parentGroup !== e ? parentGroup.id || null : null,
              text: (e.innerText || '').trim().slice(0, 40),
              ta: getComputedStyle(e).textAlign, full: (e.innerText || '').replace(/\s+/g, ' ').trim(), fs: parseFloat(getComputedStyle(e).fontSize), ff: getComputedStyle(e).fontFamily, color: getComputedStyle(e).color,
              tfs: Math.max(0, ...[e, ...e.querySelectorAll('*')].filter(x => [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())).map(x => parseFloat(getComputedStyle(x).fontSize))),
              tff: [e, ...e.querySelectorAll('*')].filter(x => [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())).map(x => getComputedStyle(x).fontFamily),
              fss: [...new Set([e, ...e.querySelectorAll('*')].filter(x => [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())).map(x => parseFloat(getComputedStyle(x).fontSize)))],
              sizes: new Set([e, ...e.querySelectorAll('*')].filter(x => [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())).map(x => getComputedStyle(x).fontSize)).size,
              tr: [...new Set([e, ...e.querySelectorAll('*')].filter(x => [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && /druk/i.test(getComputedStyle(x).fontFamily)).map(x => Math.round(1000 * (parseFloat(getComputedStyle(x).letterSpacing) || 0) / parseFloat(getComputedStyle(x).fontSize)) / 1000))],
              markPad: (() => {  // a title whose first row stands on a marker: from the marker edge to the caps
                const t = texts(e)[0]; let m = t; while (m && m !== e && !filled(m)) m = m.parentElement;
                if (!t || !m || !filled(m)) return 0;
                const c = document.createElement('canvas').getContext('2d'), st = getComputedStyle(t), rg = document.createRange();
                c.font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`; rg.selectNodeContents(t);
                const q = c.measureText('Н'), r = rg.getClientRects()[0], z = r.height / (q.fontBoundingBoxAscent + q.fontBoundingBoxDescent);
                return Math.max(0, r.top + z * (q.fontBoundingBoxAscent - q.actualBoundingBoxAscent) - e.getBoundingClientRect().top);
              })(),
              mark: /^title$/.test(e.dataset.role) ? titleRows(e) : null,
              mixed: new Set([...e.children].map(c => getComputedStyle(c).fontSize)).size > 1,
              rad: Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, e.getBoundingClientRect().height / 2)};
    });
    // children of each group in order
    const groups = [...f.querySelectorAll('[data-role="group"]')].map(g => ({
      id: g.id, minimal: g.hasAttribute('data-minimal'), kids: [...g.children].filter(c => c.getBoundingClientRect().height > 0).map(c => {
        if (!c.id) c.id = 'oschk_k_' + Math.random().toString(36).slice(2, 8);
        return {id: c.id, role: c.dataset.role || '', box: rel(c.getBoundingClientRect()), plain: plain(c), list: !!c.closest('[data-list]')};
      })}));
    // bold Gilroy: allowed only on the code word of a story CTA
    const bold = [...new Set(texts(f))].filter(e => !e.closest('[data-role="free"],svg') && /gilroy/i.test(getComputedStyle(e).fontFamily) && parseFloat(getComputedStyle(e).fontWeight) >= 600)
      .map(e => e.textContent.trim()).filter(t => !/^«[^»]+»$/.test(t)).map(t => t.slice(0, 24));
    // Live: Gilroy of one size; UI elements, screenshots and small captions do not count
    const gilroy = [...new Set(texts(f).filter(e => !e.closest('[data-role="free"],[data-role="content"],[data-role="fixed"],[data-ui],svg') && /gilroy/i.test(getComputedStyle(e).fontFamily)).map(e => Math.round(parseFloat(getComputedStyle(e).fontSize))))];
    const shots = [...f.querySelectorAll('[data-main-shot]')].map(e => { const b = e.getBoundingClientRect(); return Math.abs(new DOMMatrix(getComputedStyle(e).transform).b) > .001 ? Math.min(b.width, e.offsetWidth || b.width) : b.width; });
    return {id: f.id || `frame${fi}`, shots, gilroy, format: f.dataset.format, w: fr.width, h: fr.height, els, groups, shapes, bold, pills, paras};
  });
}
"""


def columns(fm, scale):
    side, gut, cols = fm['side'] * scale, fm['gut'] * scale, fm['cols']
    W = fm['w'] * scale
    cw = (W - 2 * side - gut * (cols - 1)) / cols
    lefts = [side + i * (cw + gut) for i in range(cols)]
    rights = [l + cw for l in lefts]
    return lefts, rights, W / 2


def near(v, arr, tol):
    return min(abs(v - a) for a in arr) <= tol


CAP = {"druk": .744, "gilroy": .70, "caveat": .60}


def plashka_center(png_path, fs, ff, rad=0, cap=None):
    """Paddings (l, r, t, b) from the plashka box to its text: left/right by ink, top = cap height above the baseline (system rule: caps are centred), bottom = baseline."""
    from PIL import Image
    import numpy as np
    im = np.asarray(Image.open(png_path).convert('RGB')).astype(int)
    h, w, _ = im.shape
    # fill = median colour of a ring 25-35% in from the edges (inside rounded corners, outside text)
    ring = np.concatenate([im[h // 2, int(w * .03):int(w * .08)], im[h // 2, int(w * .92):int(w * .97)]])
    fill = np.median(ring, axis=0)
    diff = np.abs(im - fill).sum(-1)
    m = diff > 90
    # ignore outer 3px (anti-aliased border / radius)
    m[:3, :] = m[-3:, :] = False; m[:, :3] = m[:, -3:] = False
    cut = int(rad * .6)  # rounded corners of a pill: the photo / background shows there, not text
    if cut > 3:
        m[:, :cut] = False; m[:, -cut:] = False
    rows = m.sum(1); colsum = m.sum(0)
    ys = np.where(rows > 0)[0]; xs = np.where(colsum > 0)[0]
    if len(ys) == 0:
        return None
    # baseline: last row whose ink >= 35% of the median inked row (drops descenders)
    med = median([r for r in rows if r > 0])
    body = [y for y in ys if rows[y] >= .35 * med]
    base = body[-1] + 1
    cap = cap or next((v for k, v in CAP.items() if k in (ff or '').lower()), .7)
    top = base - cap * fs
    return dict(l=int(xs[0]), r=int(w - 1 - xs[-1]), t=float(top), b=float(h - base))


ARROW_GAP = 12
JS_ARROWS = r"""
(sel) => {
  const f = document.querySelector(sel); const fr = f.getBoundingClientRect();
  const k = fr.width / parseFloat(f.dataset.w || fr.width); const GAP = 12 * k;
  const arrows = [...f.querySelectorAll('[data-role="arrow"]')];
  const others = [...f.querySelectorAll('*')].filter(e => {
    if (arrows.some(a => a.contains(e) || e.contains(a))) return false;
    if (e.closest('[data-role="free"]') || e.closest('svg')) return false;
    const cs = getComputedStyle(e); const bg = cs.backgroundColor; const opaque = bg && !/rgba\([^)]*,\s*0\)|transparent/.test(bg);
    const ownText = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    return (opaque || ownText) && e.getBoundingClientRect().width > 0;
  });
  return arrows.map((a, i) => {
    const parts = [...a.querySelectorAll('path,line,polyline')].map(p => p.getBoundingClientRect());
    const hits = [];
    for (const o of others) {
      let boxes = [];
      if ([...o.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && getComputedStyle(o).backgroundColor.match(/rgba\([^)]*,\s*0\)|transparent/)) {
        const rg = document.createRange(); rg.selectNodeContents(o); boxes = [...rg.getClientRects()];
      } else boxes = [o.getBoundingClientRect()];
      let gap = Infinity;
      for (const p of parts) for (const b of boxes) {
        const dx = Math.max(b.left - p.right, p.left - b.right, 0), dy = Math.max(b.top - p.bottom, p.top - b.bottom, 0);
        gap = Math.min(gap, Math.hypot(dx, dy));
      }
      if (gap < GAP - 1) hits.push({text: (o.innerText || o.tagName).trim(), gap});
    }
    return {name: a.getAttribute('aria-label') || ('#' + (i + 1)), hits};
  });
}
"""


MIN_CONTRAST = 4.5
JS_TEXTS = r"""
(sel) => {
  const f = document.querySelector(sel); const fr = f.getBoundingClientRect(); const out = [];
  const walker = document.createTreeWalker(f, NodeFilter.SHOW_TEXT);
  const seen = new Map();
  while (walker.nextNode()) {
    const n = walker.currentNode; const txt = n.textContent.replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu, '').trim();
    if (!txt) continue;
    const el = n.parentElement; if (!el || el.closest('[data-role="free"]')) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) continue;
    const rg = document.createRange(); rg.selectNodeContents(n);
    for (const r of rg.getClientRects()) {
      if (r.width < 2 || r.height < 2) continue;
      const key = el; const e = seen.get(key) || {text: '', color: cs.color, fill: cs.webkitTextFillColor, fs: parseFloat(cs.fontSize), pill: !!el.closest('[data-role="plashka"]') && +cs.fontWeight >= 500, rects: []};
      e.text += txt + ' '; e.rects.push({x: r.left - fr.left, y: r.top - fr.top, r: r.right - fr.left, b: r.bottom - fr.top});
      seen.set(key, e);
    }
  }
  for (const e of seen.values()) out.push(e);
  return out;
}
"""


def _rgba(css):
    import re
    m = re.match(r"rgba?\(([^)]+)\)", css or '')
    if not m:
        return None
    v = [float(x) for x in re.split(r"[ ,/]+", m.group(1).strip()) if x]
    return (v[0], v[1], v[2], v[3] if len(v) > 3 else 1.0)


def _lum(rgb):
    import numpy as np
    c = np.asarray(rgb, dtype=float) / 255.0
    c = np.where(c <= 0.03928, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    return c[..., 0] * .2126 + c[..., 1] * .7152 + c[..., 2] * .0722


def contrast_of(bg_png, t, s):
    """Worst-case contrast of a text over the pixels under its line boxes (text hidden, its shadow kept)."""
    from PIL import Image
    import numpy as np
    col = _rgba(t.get('fill')) if (t.get('fill') or '').startswith('rgb') and _rgba(t.get('fill'))[3] > 0 else _rgba(t.get('color'))
    if not col or col[3] == 0:
        return None
    im = np.asarray(Image.open(bg_png).convert('RGB')).astype(float)
    px = []
    for r in t['rects']:
        y0, y1 = int(max(0, r['y'] + (r['b'] - r['y']) * .15)), int(min(im.shape[0], r['b'] - (r['b'] - r['y']) * .15))
        x0, x1 = int(max(0, r['x'])), int(min(im.shape[1], r['r']))
        if y1 > y0 and x1 > x0:
            px.append(im[y0:y1, x0:x1].reshape(-1, 3))
    if not px:
        return None
    bg = np.concatenate(px)
    a = col[3]
    fg = np.array(col[:3]) * a + bg * (1 - a)  # semi-transparent text over each pixel
    lf, lb = _lum(fg), _lum(bg)
    ratio = (np.maximum(lf, lb) + .05) / (np.minimum(lf, lb) + .05)
    flat = float(bg.std(axis=0).max()) < 6  # a flat brand colour, not a photo
    return float(np.percentile(ratio, 5)), flat  # the worst 5% of the area under the text decides


def column(g, fr, s):
    """Children of a group plus those of the neighbouring groups (Live): splitting one column into two groups must not hide its shape."""
    if fr['format'] != 'live':
        return g['kids']
    col, rest = list(g['kids']), sorted((q for q in fr['groups'] if q is not g and q['kids']), key=lambda q: q['kids'][0]['box']['y'])
    if not col:
        return col
    for q in rest + rest[::-1]:
        k = q['kids']
        if k[0] in col:
            continue
        top, bot = min(c['box']['y'] for c in col), max(c['box']['b'] for c in col)
        gap = max(min(c['box']['y'] for c in k) - bot, top - max(c['box']['b'] for c in k))
        if 0 <= gap < NEAR * s and min(c['box']['x'] for c in k) < max(c['box']['r'] for c in col) and max(c['box']['r'] for c in k) > min(c['box']['x'] for c in col):
            col = sorted(col + k, key=lambda c: c['box']['y'])
    return col


def widths(kids, byid):
    """Row widths of a text column, top to bottom; a plashka or card counts as a row."""
    rows, spans = [], []
    for c in kids:
        el = byid.get(c['id'], {})
        if c['role'] in ('title', 'subtitle', 'text'):
            rows += el.get('rowW') or el.get('lines', [])
        elif c['role'] not in ('free', 'arrow'):
            b0 = c['box']
            beside = next((i for i, q in enumerate(spans) if min(q['b'], b0['b']) - max(q['y'], b0['y']) > .5 * min(q['b'] - q['y'], b0['b'] - b0['y'])), None)
            if c['role'] == 'plashka' and beside is not None:  # stands next to a line: one row together
                q = spans[beside]
                rows[beside] = max(q['r'], b0['r']) - min(q['x'], b0['x'])
                continue
            rows.append(b0['r'] - b0['x'])
        while len(spans) < len(rows):
            spans.append(c['box'])
    return rows


async def run(path, frame_sel, outdir):
    from playwright.async_api import async_playwright
    os.makedirs(outdir, exist_ok=True)
    report = []
    async with async_playwright() as p:
        exe = os.environ.get('CHROME') or None
        b = await p.chromium.launch(executable_path=exe) if exe else await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 2400, 'height': 2200})
        await pg.goto('file://' + os.path.abspath(path))
        await pg.evaluate('document.fonts.ready')
        await pg.wait_for_timeout(400)
        frames = await pg.evaluate(JS_COLLECT, frame_sel)
        for fr in frames:
            fm = FORMATS.get(fr['format'])
            issues, ok = [], []
            if not fm:
                report.append({'frame': fr['id'], 'error': f"невідомий формат {fr['format']}"}); continue
            s = fr['w'] / fm['w']
            if abs(fr['h'] / s - fm['h']) > 1:
                issues.append(f"розмір полотна {fr['w']/s:.0f}×{fr['h']/s:.0f}, очікується {fm['w']}×{fm['h']}")
            L, R, axis = columns(fm, s)
            safe = dict(x=fm['side'] * s, y=fm['top'] * s, r=(fm['w'] - fm['side']) * s, b=(fm['h'] - fm['bottom']) * s)
            T = TOL * s
            byid = {e['id']: e for e in fr['els']}
            for e in fr['els']:
                if e['role'] == 'free':
                    continue
                bx = e['box']; name = f"{e['role']} «{e['text'][:24]}»"
                # 1. safe zone (fixed elements may sit outside the vertical safe zone, e.g. header at y 72)
                if e['role'] != 'fixed':
                    if bx['x'] < safe['x'] - T or bx['r'] > safe['r'] + T or bx['y'] < safe['y'] - T or bx['b'] > safe['b'] + T:
                        issues.append(f"A5 {name}: виходить за поля / сліпу зону ({bx['x']/s:.0f},{bx['y']/s:.0f})–({bx['r']/s:.0f},{bx['b']/s:.0f})")
                # 2. columns (top-level blocks only: group, and roles not inside a group)
                if e['role'] in ('group', 'plashka', 'content', 'title') and not e['rotated'] and not (e['inGroup'] and e['role'] != 'group'):
                    cx = (bx['x'] + bx['r']) / 2
                    sym = abs(cx - axis) <= T
                    if not sym and not (near(bx['x'], L, T) and near(bx['r'], R, T)):
                        issues.append(f"A1 {name}: краї {bx['x']/s:.0f}…{bx['r']/s:.0f} не на колонках і блок не по центру")
                if e['role'] == 'title' and fr['format'] in STORY and any(abs(t - TRACK) > .006 for t in e.get('tr', [])):
                    issues.append(f"A11 трекінг Druk {', '.join(f'{t:g}' for t in e['tr'])}em, у сторіс треба {TRACK:g}em")
                # 3. equal lines
                if e['role'] == 'title' and fr['format'] == 'live' and e.get('sizes', 1) > 1:  # Live: one Druk size per story
                    issues.append(f"A4 {name}: у заголовку {e['sizes']} різні кеглі, у Live на кадрі Druk лише одного розміру")
                elif e['role'] == 'title' and e.get('sizes', 1) > 2:
                    issues.append(f"A4 {name}: у заголовку {e['sizes']} різні кеглі, максимум 2 — рівність рядків добирай розбиттям рядків")
                if e['role'] in ('title', 'text', 'subtitle') and len(e['lines']) > 1 and not (e.get('mixed') and e['role'] != 'title'):  # different sizes = different elements (titles still must be equal)
                    ratio = min(e['lines']) / max(e['lines'])
                    big = e['role'] == 'title' and fr['format'] == 'live'  # one size, so the widths may differ
                    need = .7 if big else .95 if e['role'] == 'title' else .8
                    beside = any(q['role'] == 'plashka' and min(q['box']['b'], bx['b']) - max(q['box']['y'], bx['y']) > .8 * (q['box']['b'] - q['box']['y']) and min(q['box']['r'], bx['r']) > max(q['box']['x'], bx['x']) for q in fr['els'])  # a plashka stands in a title row and fills it
                    grows = fr['format'] in STORY and (e['role'] != 'title' or beside) and e['lines'] == sorted(e['lines'])  # each line longer than the one above: a valid shape
                    if ratio < need and not grows:
                        issues.append(f"A4 {name}: рядки нерівні (найкоротший {ratio:.0%} від найдовшого, треба ≥ {need:.0%})")
            # 3b. stories: title and subtitle of one side stand on one vertical line
            if fr['format'] in STORY:
                ts = [e for e in fr['els'] if e['role'] == 'title' and not e['rotated']]
                for e in [q for q in fr['els'] if q['role'] == 'subtitle' and not q['rotated']]:
                    for t in ts:
                        a, c = t['box'], e['box']
                        centred = any(abs((q['x'] + q['r']) / 2 - axis) <= 2 * T for q in (a, c))
                        dl, dr = abs(a['x'] - c['x']) / s, abs(a['r'] - c['r']) / s
                        same_side = ((a['x'] + a['r']) / 2 < axis) == ((c['x'] + c['r']) / 2 < axis)  # framing (top left + bottom right) is fine
                        if not centred and same_side and min(dl, dr) > 6:
                            issues.append(f"A13 край заголовка і підзаголовка «{e['text'][:24]}» розходиться на {min(dl, dr):.0f}px: постав їх на одну вертикальну лінію")
            # 3b2. stories: the code word stands in quotes, bold Gilroy only on it
            if fr['format'] in STORY:
                for m in {m for e in fr['els'] for m in re.findall(r'кодов\w*\s+(?:слов\w*\s+)?([А-ЯІЇЄҐ]{3,})(?![а-яіїєґ])', e['full'])}:
                    issues.append(f"A18 кодове слово {m} без лапок: пиши «{m}»")
                for t in dict.fromkeys(fr['bold']):
                    issues.append(f"A18 «{t}»: жирний Gilroy дозволений лише на кодовому слові в лапках")
            # 3b4. stories: a one-word title has nothing to highlight, so it never stands on a marker (a date or a number may)
            if fr['format'] in STORY:
                for e in [q for q in fr['els'] if q['role'] == 'title']:
                    w = e['full'].split()
                    if len(w) == 1 and not re.search(r'\d', w[0]) and any(q['druk'] and q['text'] == w[0][:24] for q in fr['shapes']):
                        issues.append(f"A22 заголовок «{w[0]}» з одного слова стоїть на маркері: виділяти нічого, постав його просто на фото")
            # 3b5. stories: a marker never comes close to the letters of the neighbouring title row
            if fr['format'] in STORY:
                for rows in [q['mark'] for q in fr['els'] if q.get('mark')]:
                    for i, a in enumerate(rows):
                        c = next((q for q in rows[i + 1:] if q['base'] - a['base'] > a['cap'] / 2), None)  # pieces of one row stand at the same height
                        same = [q for q in rows if c and abs(q['base'] - c['base']) <= c['cap'] / 2]
                        for d in same:
                            if not (a['mark'] or d['mark']) or a['key'] and a['key'] == d['key']:
                                continue
                            tail = not a['mark'] and re.search('[ЦЩД,]', a['text'])
                            need = MARK_TAIL if tail else MARK_GAP
                            gap = ((d['mark']['y'] if d['mark'] else d['top']) - (a['mark']['b'] if a['mark'] else a['base'])) / s
                            if abs(gap - need) > TOL:
                                what = 'плашка закриває літери' if gap < 0 else 'відстань від краю плашки до сусіднього рядка'
                                issues.append(f"A23 «{a['text'][:16]}» / «{d['text'][:16]}»: {what} ({gap:.0f}px, треба {need})")
                    for q in rows:
                        if q['mark']:
                            up, dn = (q['top'] - q['mark']['y']) / s, (q['mark']['b'] - q['base']) / s
                            if max(up, dn) > MARK_PAD + 6:
                                ok.append(f"увага: поля плашки «{q['text'][:16]}» {up:.0f} / {dn:.0f} від літер, орієнтир {MARK_PAD}")
                # 3b6. a single main screenshot: no title row is wider than it
                if len(fr['shots']) == 1:
                    for e in [q for q in fr['els'] if q['role'] == 'title' and q['rowW']]:
                        if max(e['rowW']) > fr['shots'][0] + T:
                            issues.append(f"A24 заголовок «{e['text'][:24]}» ширший за єдиний скрін ({max(e['rowW'])/s:.0f} > {fr['shots'][0]/s:.0f}): збільш скрін (до 840), перебудуй рядки або зменш кегль (від 96)")
            # 3b3. Live: one Gilroy size per story
            if fr['format'] == 'live':
                gs = sorted({round(g / s) for g in fr['gilroy'] if g / s > CAPTION + .5})
                if gs and gs[-1] - gs[0] > 1:
                    issues.append(f"A19 Gilroy різного розміру ({', '.join(map(str, gs))}px), у Live на кадрі один розмір")
            # 3c. Live: subtitle size and the two plashka shapes
            if fr['format'] == 'live':
                area = fr['w'] * fr['h']
                props = [e for e in fr['els'] if e['role'] in ('plashka', 'content', 'arrow', 'fixed') and not any(t['role'] == 'title' and t['box']['y'] - T <= e['box']['y'] and t['box']['b'] + T >= e['box']['b'] for t in fr['els'])
                         or e['role'] == 'free' and (e['box']['r'] - e['box']['x']) * (e['box']['b'] - e['box']['y']) < .5 * area]
                top_title = min((e['box']['y'] for e in fr['els'] if e['role'] == 'title'), default=None)
                for e in [q for q in fr['els'] if q['role'] == 'subtitle' and 'caveat' not in q['ff'].lower()]:
                    if e['tfs'] / s < SUB_MIN - .5:
                        issues.append(f"A14 підзаголовок «{e['text'][:24]}» {e['tfs']/s:.0f}px, у Live не менше {SUB_MIN}")
                    elif not props and top_title is not None and e['box']['y'] > top_title and abs(e['tfs'] / s - SUB_ALONE) > .5:
                        issues.append(f"A14 підзаголовок «{e['text'][:24]}» {e['tfs']/s:.0f}px: на кадрі лише людина й текст, треба {SUB_ALONE}")
                for t in fr['paras']:
                    issues.append(f"A20 «{t}»: на плашці більше одного рядка, у Live — лише один; решту винеси звичайним текстом (стікер Instagram чи бульбашку чату познач data-native)")
                for i, p in enumerate(fr['pills']):
                    for q in fr['pills'][i + 1:]:
                        u, d = sorted((p, q), key=lambda z: z['box']['y'])
                        air = (d['box']['y'] - u['box']['b']) / s
                        if min(u['box']['r'], d['box']['r']) > max(u['box']['x'], d['box']['x']) and -T <= air < PILLS - TOL:
                            issues.append(f"A21 плашки «{u['text']}» і «{d['text']}» стоять надто близько ({air:.0f}px, треба ≥ {PILLS}): рознеси їх або лиши одну")
                for q in fr['shapes']:
                    if q['inPara']:
                        issues.append(f"A16 плашка «{q['text']}» стоїть усередині абзацу й розсуває рядки: винеси її окремим рядком")
                    if not q['druk'] and not q['pill']:
                        issues.append(f"A16 «{q['text']}»: текст Gilroy стоїть на прямокутній плашці, маркер — лише для Druk у заголовку, Gilroy — на пігулці (UI-елемент познач data-ui)")
                    if q['druk'] and q['pill']:
                        issues.append(f"A16 «{q['text']}»: Druk стоїть на пігулці, треба маркер radius-m")
            # 4. group: gaps, centring in the work zone, clearance to fixed elements
            fixed = [e['box'] for e in fr['els'] if e['role'] == 'fixed']
            for g in fr['groups']:
                gb = byid.get(g['id'], {}).get('box')
                if not gb:
                    continue
                kids = g['kids']
                for a, c in zip(kids, kids[1:]):
                    gap = (c['box']['y'] - a['box']['b']) / s
                    ea, ec = byid.get(a['id'], {}), byid.get(c['id'], {})
                    pa, pc = ea.get('pill') and not ea.get('rotated'), ec.get('pill') and not ec.get('rotated')
                    words = ('title', 'subtitle', 'text')
                    beside = a['role'] == 'subtitle' and c['role'] == 'title' and any(k['role'] == 'plashka' and min(k['box']['b'], a['box']['b']) - max(k['box']['y'], a['box']['y']) > .5 * (a['box']['b'] - a['box']['y']) for k in kids)
                    if fr['format'] in STORY and not beside and ((a['role'] in words and pc) or (pa and c['role'] in words) or {a['role'], c['role']} == {'title', 'subtitle'}):
                        # stories: one optical gap inside a block — baseline, lowercase tops, Druk caps, the visible edge of a plashka
                        if gap < -T:
                            continue  # they stand in one row
                        if c['role'] in ('subtitle', 'text') and not pc and 'gilroy' in ec['ff'].lower():
                            gap += XTOP * ec['tfs'] / s
                        if c['role'] == 'title' and not pa:
                            gap += ec.get('markPad', 0) / s  # a title on a marker: to the letters, the marker is a part of the title
                        if abs(gap - SUB_GAP) > TOL and not (gap >= BLOCKS - TOL and (pa or pc)):
                            issues.append(f"A0 відстань {a['role']} → {c['role']} = {gap:.0f}, треба {SUB_GAP} на око (до малих літер, а в плашки до видимого краю) або ≥ {BLOCKS} між окремими блоками")
                        continue
                    if (a['role'], c['role']) == ('title', 'subtitle'):
                        want = SUB_GAP
                    elif (a['role'], c['role']) == ('plashka', 'title') and fr['format'] in STORY and not byid[a['id']]['rotated']:
                        want = SUB_GAP  # a plashka above the title: count from its edge, otherwise it sticks to the title
                    elif (a['role'], c['role']) == ('plashka', 'title') and fr['format'] in STORY:
                        if gap < -(TILT_LAP + TOL):
                            issues.append(f"A0 нахилена плашка заходить на заголовок на {-gap:.0f}px, можна до {TILT_LAP}")
                        else:
                            ok.append(f"нахилена плашка над заголовком (захід {max(0, -gap):.0f}px): перевір очима, що літери читаються")
                        continue
                    elif (a['role'], c['role']) == ('subtitle', 'title'):
                        want = round(SUB_GAP + DESC * byid[a['id']]['tfs'] / s)
                        gap += byid[c['id']].get('markPad', 0) / s  # to the letters, not to the marker edge
                        if fr['format'] in STORY and any(k['role'] == 'plashka' and min(k['box']['b'], a['box']['b']) - max(k['box']['y'], a['box']['y']) > .5 * (a['box']['b'] - a['box']['y']) for k in kids):
                            want = LEAD_GAP  # the lead-in shares its row with a plashka
                    elif c['role'] == 'plashka' and fr['format'] in STORY and byid[c['id']]['rotated']:
                        ok.append('плашка торкається заголовка: перевір очима, що захід ≤ 12px і літери читаються'); continue
                    elif a['role'] in ('title', 'subtitle'):
                        want = TITLE_GAP
                    else:
                        want = None
                    if want is not None and abs(gap - want) > TOL:
                        issues.append(f"A0 відстань {a['role']} → {c['role'] or 'зміст'} = {gap:.0f}, треба {want}")
                    elif want is None and abs(gap / 12 - round(gap / 12)) * 12 > TOL:
                        issues.append(f"A2 відстань між елементами групи {gap:.0f} не кратна 12")
                if fr['format'] in STORY:
                    rows = widths(column(g, fr, s), byid)
                    dips = [i for i in range(1, len(rows) - 1) if rows[i] < .9 * max(rows[:i]) and max(rows[i + 1:]) > 1.1 * rows[i]]
                    if len(rows) <= 3:  # three lines may dip a little, but not by a third
                        dips = [i for i in dips if rows[i] < .67 * max(rows[:i])]
                    peaks = [i for i in range(1, len(rows) - 1) if max(rows[:i]) < .7 * rows[i] and max(rows[i + 1:]) < .7 * rows[i]]
                    if peaks:
                        issues.append(f"A8 «короткий → довгий → короткий» ({' → '.join(f'{r/s:.0f}' for r in rows)}): рядки лише довшають, лише коротшають або майже рівні")
                    for c in kids:
                        el, b0 = byid.get(c['id'], {}), c['box']
                        if c['role'] == 'plashka' and el.get('rotated') and not any(k is not c and min(k['box']['b'], b0['b']) > max(k['box']['y'], b0['y']) and min(k['box']['r'], b0['r']) > max(k['box']['x'], b0['x']) for k in kids):
                            issues.append(f"A12 плашка «{el['text'][:24]}» нахилена, але ні на що не заходить: постав рівно або трохи заведи на сусідній елемент")
                    if dips:
                        issues.append(f"A8 перепади ширини рядків ({' → '.join(f'{r/s:.0f}' for r in rows)}): кожен наступний трохи довший, або всі майже рівні, або рядків лише три з невеликим перепадом; картки й плашки теж рахуються")
                    col = column(g, fr, s)
                    for a, c in zip(col, col[1:]):  # neighbours: compare only the text that is not on a plashka
                        if (a['list'] and c['list']) or c['box']['y'] - a['box']['b'] > NEAR * s:
                            continue
                        for x in a['plain']:
                            for y in c['plain']:
                                if 'druk' in x['ff'].lower() or x['ff'] != y['ff'] or x['color'] != y['color']:
                                    continue
                                n1, n2 = (byid.get(k['id'], {}).get('text', '')[:20].replace('\n', ' ') or k['role'] for k in (a, c))
                                if abs(x['fs'] - y['fs']) > .5:
                                    issues.append(f"A9 «{n1}» і «{n2}» відрізняються лише розміром (плашка на одному слові не рахується): вирівняй розмір і об'єднай у блок або винеси одне на плашку чи в UI-елемент")
                                elif fr['format'] == 'live':
                                    issues.append(f"A9 «{n1}» і «{n2}» оформлені однаково, але це не один блок і не список (data-list): об'єднай їх в один абзац або оформи по-різному")
                    for c in col:
                        el = byid.get(c['id'], {})
                        if fr['format'] == 'live' and c['role'] == 'plashka' and re.search(r'пиш[іи]|директ', el.get('full', '').lower()):
                            if any(k['box']['y'] > c['box']['b'] and k['role'] not in ('free', 'arrow') for k in col):
                                issues.append(f"A17 заклик «{el['text'][:24]}» не останній у блоці: під ним нічого не став")
                            if rows and (c['box']['r'] - c['box']['x']) < max(rows) - 2 * T:
                                issues.append(f"A17 заклик «{el['text'][:24]}» вужчий за текст над ним ({(c['box']['r'] - c['box']['x'])/s:.0f} < {max(rows)/s:.0f}): він має бути найширшим")
                top_lim, bot_lim = safe['y'], safe['b']
                for fx in fixed:
                    if fx['b'] <= gb['y']:
                        top_lim = max(top_lim, fx['b'] + CLEAR * s)
                        if gb['y'] - fx['b'] < CLEAR * s - T:
                            issues.append(f"A0 група ближче за {CLEAR} до закріпленого елемента зверху ({(gb['y']-fx['b'])/s:.0f})")
                    elif fx['y'] >= gb['b']:
                        bot_lim = min(bot_lim, fx['y'] - CLEAR * s)
                        if fx['y'] - gb['b'] < CLEAR * s - T:
                            issues.append(f"A0 група ближче за {CLEAR} до закріпленого елемента знизу ({(fx['y']-gb['b'])/s:.0f})")
                above, below = (gb['y'] - top_lim) / s, (bot_lim - gb['b']) / s
                if abs(above - below) > 4 and fr['format'] not in ('live', 'yt', 'ad-story'):
                    issues.append(f"A0 група не по центру робочої зони: зверху {above:.0f}, знизу {below:.0f}")
                zone_h = (bot_lim - top_lim) / s
                fill = (gb['b'] - gb['y']) / s / zone_h if zone_h > 0 else 1
                need = .4 if g.get("minimal") else .65
                if fill < need and fr['format'] not in ('live', 'ad-story'):
                    issues.append(f"A0 група займає {fill:.0%} висоти робочої зони (треба ≥ {need:.0%}): збільш зміст, а не відстані")
                ok.append(f"група: {fill:.0%} висоти робочої зони, порожнеча {above:.0f} / {below:.0f}")
            # 10. plashka not tighter than the size table; ads 9:16: nothing but the CTA below AD_LOW
            for e in fr['els']:
                if e['role'] == 'plashka' and len(e['lines']) == 1:
                    size, high = e['tfs'] / s, (e['box']['b'] - e['box']['y']) / s
                    story = fr['format'] in STORY
                    need_h = next((h for k, h in (PILL_STORY if story else PILL_H) if size <= k + .5), None)
                    if story and need_h and not e['rotated'] and high > need_h + TOL:
                        issues.append(f"A10 плашка «{e['text'][:24]}»: висота {high:.0f} для тексту {size:.0f}px, у сторіс не вище {need_h}")
                    if need_h and not e['rotated'] and high < need_h - TOL:
                        issues.append(f"A10 плашка «{e['text'][:24]}»: висота {high:.0f} для тексту {size:.0f}px, треба ≥ {need_h}")
                if fr['format'] == 'ad-story' and e['role'] in ('title', 'subtitle', 'content', 'text') and e['box']['b'] / s > AD_LOW + TOL:
                    issues.append(f"A5 реклама 9:16: «{e['text'][:24]}» нижче y {AD_LOW} — там лише кнопка заклику")
            # 5. plashka centring (pixels)
            for e in fr['els']:
                if e['role'] != 'plashka' or e['rotated']:  # a rotated plashka: check centring by eye
                    continue
                shot = os.path.join(outdir, f"{fr['id']}_{e['id']}.png")
                # a CTA button: hide its icon and outline, so that only the text is measured
                icon = await pg.evaluate("""(id) => { const e = document.getElementById(id); const k = [...e.children].filter(c => (c.matches('svg,img') || c.querySelector('svg,img')) && !c.innerText?.trim());
                    k.forEach(c => { c.dataset.oschkVis = c.style.visibility; c.style.visibility = 'hidden'; });
                    if (k.length) { e.dataset.oschkBorder = e.style.borderColor; e.style.borderColor = getComputedStyle(e).backgroundColor; } return k.length > 0; }""", e['id'])
                await pg.locator('#' + e['id']).screenshot(path=shot)
                if icon:
                    await pg.evaluate("""(id) => { const e = document.getElementById(id); e.style.borderColor = e.dataset.oschkBorder;
                        [...e.children].forEach(c => { if ('oschkVis' in c.dataset) c.style.visibility = c.dataset.oschkVis; }); }""", e['id'])
                low = fr['format'] in TALL and e['text'][:1].islower() and '\n' not in e['text'] and len(e['lines']) == 1
                pad = plashka_center(shot, e['tfs'] if low else e['fs'], e['ff'], e.get('rad', 0) * s, LOW if low else None)
                if pad:
                    dx, dy = 0 if icon else abs(pad['l'] - pad['r']) / s, abs(pad['t'] - pad['b']) / s
                    if dx > TOL or dy > TOL:
                        issues.append(f"A3 плашка «{e['text'][:24]}»: текст не по центру (ліво/право {pad['l']/s:.0f}/{pad['r']/s:.0f}, верх/низ {pad['t']/s:.0f}/{pad['b']/s:.0f})")
                    else:
                        ok.append(f"плашка «{e['text'][:20]}» по центру (±{max(dx,dy):.1f}px)")
            # 7. arrows: never touch or cross any other element, keep >= 12px clear of it
            arr = await pg.evaluate(JS_ARROWS, '#' + fr['id'] if not frame_sel else frame_sel)
            for a in arr:
                for o in a['hits']:
                    issues.append(f"A7 стрілка {a['name']} заходить на «{o['text'][:24]}» (зазор {o['gap']/s:.0f}px, треба ≥ {ARROW_GAP}): стрілка не перетинає й не торкається інших елементів")
                if not a['hits']:
                    ok.append(f"стрілка {a['name']}: вільна, зазор ≥ {ARROW_GAP}px")
            # 6. contrast of every text over what is really under it (MUST >= 4.5:1, any size)
            texts = await pg.evaluate(JS_TEXTS, '#' + fr['id'] if not frame_sel else frame_sel)
            if texts:
                bgshot = os.path.join(outdir, f"{fr['id']}_bg.png")
                await pg.add_style_tag(content='[data-format] *{color:transparent!important;-webkit-text-fill-color:transparent!important;caret-color:transparent!important}')
                await pg.wait_for_timeout(50)
                await pg.locator('#' + fr['id'] if not frame_sel else frame_sel).screenshot(path=bgshot)
                await pg.evaluate("document.querySelectorAll('style').forEach(s=>{if(s.textContent.includes('-webkit-text-fill-color:transparent!important'))s.remove()})")
                lows = []
                for t in texts:
                    res = contrast_of(bgshot, t, s)
                    if res is None:
                        continue
                    cr, flat = res
                    lows.append(cr)
                    on_pill = fr['format'] in STORY and t.get('pill') and t['fs'] >= 36 * s  # stories: Gilroy Medium 36+ on a subject-colour plashka
                    need = 3.0 if (flat and (t['fs'] >= 48 * s or on_pill)) else MIN_CONTRAST  # 3:1 only for big text on a flat token colour
                    if cr < need:
                        issues.append(f"A6 контраст «{t['text'][:24]}» = {cr:.1f}:1, треба ≥ {need}:1 ({'рівний колір' if flat else 'фото / неоднорідне тло'}, по найгіршій ділянці під текстом)")
                if lows:
                    ok.append(f"контраст тексту: мінімум {min(lows):.1f}:1 ({len(lows)} текстів)")
            issues = list(dict.fromkeys(issues))
            # overlay with grid
            over = os.path.join(outdir, f"{fr['id']}_grid.png")
            await pg.evaluate("""([sel, L, R, safe]) => {
                const f = document.querySelector(sel); const o = document.createElement('div');
                o.id='oschk_overlay'; o.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:99999';
                for (let i=0;i<L.length;i++){const c=document.createElement('div');
                  c.style.cssText=`position:absolute;top:0;bottom:0;left:${L[i]}px;width:${R[i]-L[i]}px;background:rgba(255,0,80,.08);border-left:1px solid rgba(255,0,80,.35);border-right:1px solid rgba(255,0,80,.35)`;o.appendChild(c);}
                const s=document.createElement('div');
                s.style.cssText=`position:absolute;left:${safe.x}px;top:${safe.y}px;width:${safe.r-safe.x}px;height:${safe.b-safe.y}px;outline:2px dashed rgba(0,160,255,.8)`;o.appendChild(s);
                if (getComputedStyle(f).position==='static') f.style.position='relative';
                f.appendChild(o);}""", ['#' + fr['id'] if not frame_sel else frame_sel, L, R, safe])
            await pg.locator('#' + fr['id'] if not frame_sel else frame_sel).screenshot(path=over)
            await pg.evaluate("document.getElementById('oschk_overlay').remove()")
            report.append({'frame': fr['id'], 'format': fr['format'], 'pass': not issues, 'issues': issues, 'ok': ok, 'overlay': over})
        # 7a. Live: at most two centred stories in a row
        run_c = []
        for fr in frames:
            t = next((e for e in fr['els'] if e['role'] == 'title'), None)
            run_c = run_c + [fr['id']] if fr['format'] == 'live' and t and t['ta'] == 'center' else []
            if len(run_c) > 2:
                for r in report:
                    if r['frame'] == fr['id']:
                        r['issues'].append(f"A15 {len(run_c)}-тя сторіс поспіль по центру ({', '.join(run_c)}): максимум дві, цю вирівняй по стороні"); r['pass'] = False
        # 8. one title size across a series of stories, except the first frame; no title above MAX_TITLE
        sizes = [(fr['id'], {round(v / (fr['w'] / 1080)) for v in e['fss']}) for fr in frames if fr['format'] in STORY for e in fr['els'] if e['role'] == 'title' and 'druk' in ''.join(e['tff']).lower()]
        for i, v in sizes:
            if max(v) > MAX_TITLE:
                for r in report:
                    if r['frame'] == i:
                        r['issues'].append(f"A8 кегль заголовка {max(v)}, максимум у сторіс {MAX_TITLE}"); r['pass'] = False
        first = next((fr['id'] for fr in frames if fr['format'] in STORY), None)
        sizes = [(i, v) for i, v in sizes if i != first]
        if len(sizes) > 1 and not set.intersection(*[v for _, v in sizes]):
            txt = 'A8 кегль заголовка в серії різний: ' + ', '.join(f"{i} {'/'.join(map(str, sorted(v)))}" for i, v in sizes)
            for r in report:
                if r.get('format') in STORY and r['frame'] == sizes[0][0]:
                    r['issues'].append(txt); r['pass'] = False
        await b.close()
    return report


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('html'); ap.add_argument('--frame'); ap.add_argument('--out', default='check_out')
    a = ap.parse_args()
    rep = asyncio.run(run(a.html, a.frame, a.out))
    allok = True
    for r in rep:
        if 'error' in r:
            print(f"✗ {r['frame']}: {r['error']}"); allok = False; continue
        print(f"{'✓' if r['pass'] else '✗'} {r['frame']} ({r['format']})")
        for i in r['issues']: print('   ✗', i)
        for o in r['ok']: print('   ·', o)
        allok &= r['pass']
    json.dump(rep, open(os.path.join(a.out, 'report.json'), 'w'), ensure_ascii=False, indent=2)
    sys.exit(0 if allok else 1)


if __name__ == '__main__':
    main()
```

## 7. Здача

- **Дошка з можливістю редагування (MUST, щоразу).** Результат будь-якої роботи за системою — дошка типу Design: перелічи типи артефактів, створи дошку з назвою серії (правка — та сама дошка, перечитана перед зміною). Фото й шрифти (`Gilroy-Medium.ttf`, `Caveat-Regular.ttf`, за потреби Druk) завантаж як ассети; систему встанови (`project/tokens.json` → `project/ds/onlyschool/tokens.json` + запис `designSystems`). Кожен кадр — артборд у розмірі формату з напрямною `columns` формату, тексти — живою розміткою, а не картинкою; назва артборду «N · суть · код композиції»; нотатка-заголовок над рядом, стікер з відхиленнями й зонами нативних стікерів під ним. Верстка й `os_check.py` — як і раніше на HTML; дошка повторює перевірений макет 1:1.
- Додатково — файли PNG кожного кадру (і HTML-джерело, якщо просять). Якщо до сесії підʼєднаний компʼютер користувача — запиши файли в папку, яку він назвав (за замовчуванням «Завантаження»).
- Коротко: формат і коди композицій по кадрах («П-О1 → П-С2 → П-С2 → П-Ф1»); результат перевірки («сітка ✓, відступи ✓, центрування ✓» або що виправлено); аудит матеріалів і промпти для генерації, якщо були; відкриті питання (бракує фото, текстів, рішень).
- Правки в коментарях до артефакту: відповідай у треді коментаря + один рядок у чаті; треди не закривай. Перед правкою живого артефакту перечитай його — не затирай чужих змін.
