Тестові макети для `scripts/os_check.py`: `good.html` має пройти, `bad.html` і `bad2.html` — впасти на помилках A0/A1/A3/A4. `live.html` (сторіс): кадр `fine` проходить, `two` падає на A20 і A0, `near` — на A21 і A0, `word` — на A22 і A8 (150px за максимуму 140), `mark` — на A23 (плашка закриває літери), `shot` — на A24 (заголовок ширший за скрін); `markok` і `shotok` проходять.
Шрифти `DrukTextLCG-Medium.ttf` і `Gilroy-Medium.ttf` уже лежать поруч.

    CHROME=/path/to/chrome python3 ../scripts/os_check.py good.html
