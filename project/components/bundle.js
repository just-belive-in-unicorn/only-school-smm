/* @ds-bundle: {"format":4,"namespace":"OnlySchool","components":[{"name":"Canvas"},{"name":"Headline"},{"name":"Tag"},{"name":"CtaButton"},{"name":"InfoCard"},{"name":"ScheduleRow"},{"name":"ChatBubble"},{"name":"Ticker"},{"name":"DateTabs"},{"name":"HookTitle"},{"name":"ColorCloud"},{"name":"PostAnnounce"},{"name":"StoryWebinar"},{"name":"SquarePromo"}]} */
(function () {
  var h = window.React.createElement;
  var SIZES = { '4:5': 1350, '9:16': 1920, '1:1': 1080 };
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }

  // Полотно формату. Усі дочірні елементи позиціонуються в пікселях полотна 1080px.
  function Canvas(p) {
    var fmt = p.format || '4:5', H = SIZES[fmt] || 1350, s = p.scale == null ? 0.4 : p.scale;
    var inner = h('div', { className: 'os-canvas', 'data-subject': p.subject || 'brand', 'data-bg': p.photo ? 'ink' : (p.bg || 'ink'),
      style: { height: H + 'px', transform: 'scale(' + s + ')' } },
      p.photo !== undefined ? h('div', { className: 'os-photo' + (p.photo ? '' : ' os-photo--empty'), style: p.photo ? { backgroundImage: 'url(' + p.photo + ')' } : null }, p.photo ? null : 'ФОТО') : null,
      p.photo !== undefined && p.shade !== false ? h('div', { className: 'os-shade' }) : null,
      p.children);
    return h('div', { style: { width: 1080 * s + 'px', height: H * s + 'px', overflow: 'hidden', flex: 'none' } }, inner);
  }

  function Headline(p) {
    return h('h2', { className: cx('os-headline', 'os-headline--' + (p.size || 'l'), p.align === 'center' && 'os-headline--center'),
      style: { color: p.color } },
      p.children,
      p.script ? h('span', { className: 'os-script', style: { color: p.scriptColor } }, p.script) : null);
  }

  // Плашка: Gilroy Regular, малими, 2–3 слова в один рядок, повне заокруглення.
  function Tag(p) {
    return h('span', { className: cx('os-tag', 'os-tag--' + (p.tone || 'main'), p.shape === 'rect' && 'os-tag--rect'),
      style: p.rotate ? { transform: 'rotate(' + p.rotate + 'deg)' } : null },
      p.highlight ? h('span', { className: 'os-tag__hl' }, p.highlight) : null,
      p.children, p.dot ? h('span', { className: 'os-tag__dot' }) : null);
  }

  function CtaButton(p) {
    return h('span', { className: cx('os-cta', 'os-cta--' + (p.tone || 'main'), p.glow !== false && 'os-cta--glow') },
      p.children, p.arrow === false ? null : h('span', null, '↓'));
  }

  function InfoCard(p) {
    var light = ['eng', 'ukr', 'hist'].indexOf(p.subject) >= 0;
    return h('div', { className: 'os-card', 'data-on-accent': light ? 'dark' : null, style: p.width ? { width: p.width + 'px' } : null },
      h('span', { className: 'os-card__icon' }, p.icon || '+'),
      h('div', null, p.text, p.highlight ? h('span', null, ' ', h('span', { className: 'os-card__hl' }, p.highlight)) : null));
  }

  var MAIN = { ukr: ['var(--ukr-main)', 'var(--paper)'], eng: ['var(--eng-main)', 'var(--paper)'], osnova: ['var(--osnova-main)', 'var(--ink)'],
    hist: ['var(--hist-main)', 'var(--ink)'], bio: ['var(--bio-main)', 'var(--paper)'], math: ['var(--math-main)', 'var(--paper)'] };
  function ScheduleRow(p) {
    var c = MAIN[p.subject] || ['var(--brand-orange)', 'var(--ink)'];
    return h('div', { className: 'os-row' },
      h('div', { className: 'os-row__avatar', style: p.avatar ? { backgroundImage: 'url(' + p.avatar + ')' } : null }),
      h('div', { className: 'os-row__bar', style: { background: c[0], color: c[1] } },
        h('span', null, p.title), h('span', { className: 'os-row__time' }, p.time)));
  }

  function ChatBubble(p) {
    return h('span', { className: cx('os-bubble', 'os-bubble--' + (p.side || 'out')) },
      h('span', null, p.children), p.time ? h('span', { className: 'os-bubble__time' }, p.time + (p.side === 'in' ? '' : ' ✓✓')) : null);
  }

  function Ticker(p) {
    var items = p.items || ['ONLY-КУРС', '2 ГРУПА'], out = [];
    for (var r = 0; r < (p.repeat || 4); r++) items.forEach(function (t, i) {
      out.push(h('span', { key: r + '-' + i }, t)); out.push(h('span', { key: r + '-' + i + 's', className: 'os-ticker__sep' }, '|'));
    });
    return h('div', { className: cx('os-ticker', 'os-ticker--' + (p.tone || 'orange')), style: p.bottom != null ? { bottom: p.bottom + 'px' } : null }, out);
  }

  function DateTabs(p) {
    return h('div', { className: 'os-tabs' }, (p.tabs || []).map(function (t, i) {
      return h('span', { key: i, className: cx('os-tab', t.active && 'os-tab--active') }, t.label);
    }));
  }

  // «Акцентне слово + плашка»: опційний рукописний тизер, Druk-заголовок (з рукописним словом-містком), плашка предмета.
  function HookTitle(p) {
    var lines = String(p.title || '').split('\n');
    var head = p.bridge && lines.length === 2
      ? [lines[0], h('span', { key: 'b', className: 'os-hook__bridge' }, p.bridge), lines[1]]
      : p.title;
    return h('div', { className: cx('os-hook', p.shadow && 'os-shadowed') },
      p.tease ? h('span', { className: 'os-hook__tease' }, p.tease) : null,
      h(Headline, { size: p.size || 'm', align: 'center', color: p.color || 'var(--paper)' }, head),
      p.plashka ? h(Tag, { tone: p.plashkaTone || 'main', highlight: p.highlight }, p.plashka) : null);
  }

  // Кольорова «хмара» під текстом — для контрасту на фото без затемнення всього кадру.
  function ColorCloud(p) {
    return h('div', { className: cx('os-cloud', p.tone === 'main' && 'os-cloud--main'),
      style: { left: (p.x || 0) + 'px', top: (p.y || 0) + 'px', width: (p.w || 700) + 'px', height: (p.h || 360) + 'px' } });
  }

  // ---------- Шаблони ----------
  function PostAnnounce(p) {
    return h(Canvas, { format: '4:5', subject: p.subject || 'brand', bg: 'chalk', scale: p.scale },
      h('div', { className: 'os-layer', style: { top: '330px', textAlign: 'center' } },
        h(Headline, { size: 'l', align: 'center', script: p.script, scriptColor: 'var(--paper)' }, p.title || 'ШУКАЄМО\nМАЙБУТНІХ')),
      h('div', { className: 'os-layer', style: { top: '700px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '18px' } },
        p.lead ? h('span', { style: { font: '500 40px/1 var(--font-sans)', color: 'var(--line)' } }, p.lead) : null,
        h(Tag, { tone: 'main', dot: true, rotate: -3 }, p.tag || 'вступити на бюджет')),
      p.date ? h('div', { className: 'os-layer', style: { top: '1050px', textAlign: 'center', font: '400 40px/1 var(--font-sans)', color: 'var(--line)' } }, p.date) : null,
      h(Ticker, { items: p.ticker || ['ONLY-КУРС', '2 ГРУПА'], tone: p.subject && p.subject !== 'brand' ? 'main' : 'orange' }));
  }

  function StoryWebinar(p) {
    return h(Canvas, { format: '9:16', subject: p.subject || 'ukr', bg: 'ink', scale: p.scale },
      h('div', { className: 'os-layer', style: { top: '300px', textAlign: 'center' } },
        h(Headline, { size: 'm', align: 'center', color: 'var(--paper)' }, p.title || 'УСЕ ПРО СКЛАДНІ\nРЕЧЕННЯ НА НМТ'),
        h('div', { style: { marginTop: '-24px' } }, h(Tag, { tone: 'accent', rotate: -2 }, p.label || 'безкоштовний вебінар'))),
      h('div', { className: 'os-folder', style: { position: 'absolute', left: '130px', right: '130px', top: '700px', height: '560px' } }),
      h('div', { className: 'os-layer', style: { top: '1400px', textAlign: 'center' } },
        h(CtaButton, { tone: 'main' }, p.cta || 'Безкоштовна реєстрація'),
        h('div', { style: { marginTop: '28px' } }, h(Headline, { size: 's', align: 'center', color: 'var(--paper)' }, p.scarcity || 'ЛИШЕ 75 МІСЦЬ'))));
  }

  // Розмір заголовка квадрата за найдовшим рядком (Druk ~0.42em на літеру)
  function fit(t) { var m = Math.max.apply(null, String(t).split('\n').map(function (l) { return l.length; }));
    return m <= 11 ? 'xl' : m <= 15 ? 'l' : 'm'; }
  function SquarePromo(p) {
    return h(Canvas, { format: '1:1', subject: p.subject || 'brand', photo: p.photo || null, scale: p.scale },
      h('div', { style: { position: 'absolute', right: '64px', top: 0 } },
        h(DateTabs, { tabs: p.tabs || [{ label: '04.09' }, { label: '05.09' }, { label: '06.09 – ОСТАННІЙ ДЕНЬ', active: true }] })),
      h('div', { className: 'os-layer', style: { bottom: '64px' } },
        h(Headline, { size: fit(p.title || 'ДВЕРІ\nЗАЧИНЯЮТЬСЯ'), color: 'var(--paper)' }, p.title || 'ДВЕРІ\nЗАЧИНЯЮТЬСЯ')));
  }

  window.OnlySchool = { Canvas: Canvas, Headline: Headline, Tag: Tag, CtaButton: CtaButton, InfoCard: InfoCard, ScheduleRow: ScheduleRow,
    ChatBubble: ChatBubble, Ticker: Ticker, DateTabs: DateTabs, HookTitle: HookTitle, ColorCloud: ColorCloud, PostAnnounce: PostAnnounce, StoryWebinar: StoryWebinar, SquarePromo: SquarePromo };
})();
