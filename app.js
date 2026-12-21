/* ============================================================
   Yours, From Here — application
   A one-week (7-day) long-distance diary · English + اردو
   Vanilla JS, no build step. All data stays in this browser.
   ============================================================ */
(function () {
  'use strict';

  /* ───────────── Data & constants ───────────── */
  const KEY = 'yoursFromHere.v2';
  const DATA = { en: window.DIARY, ur: window.DIARY_UR };
  const I18N = window.UI;
  const LOCALES = { en: 'en-GB', ur: 'ur-PK-u-nu-latn' };
  const MOTIF_ALIAS = { home: 'house' };
  const WEEK_MOTIF = { 1: 'clock' };
  const ENV_COLOR = { miss: 'blush', sleep: 'blue', 'hard-day': 'sage', doubt: 'sand', loved: 'rose', proud: 'lilac' };
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TOTAL_DAYS = DATA.en.days.length;

  // 10 spreads: dedication, one week opener + 7 days, finale
  // (built from the data so changing the number of days/weeks needs no code edits)
  const SPREADS = (function () {
    const s = [{ type: 'dedication' }];
    DATA.en.weeks.forEach((w) => {
      s.push({ type: 'week', week: w.id });
      DATA.en.days.filter((d) => d.week === w.id).forEach((d) => s.push({ type: 'day', day: d.day }));
    });
    s.push({ type: 'finale' });
    return s;
  })();
  const SPREAD_INDEX = {};
  SPREADS.forEach((sp, i) => {
    if (sp.type === 'week') SPREAD_INDEX['week' + sp.week] = i;
    if (sp.type === 'day') SPREAD_INDEX['day' + sp.day] = i;
  });
  SPREAD_INDEX.dedication = 0;
  SPREAD_INDEX.finale = SPREADS.length - 1;

  /* ───────────── Small helpers ───────────── */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  const pad = (n) => (n < 10 ? '0' + n : String(n));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const escAttr = esc;
  function stripTags(html) { const d = document.createElement('div'); d.innerHTML = String(html); return d.textContent || ''; }
  function sanitizeRich(html) {
    return String(html == null ? '' : html)
      .replace(/<(?!\/?em\b)[^>]*>/gi, '')
      .replace(/&nbsp;/gi, ' ');
  }
  function motifId(m) { return MOTIF_ALIAS[m] || m; }
  function weekPill(w) { return w.pill || w.roman || ''; }

  /* ───────────── State & persistence ───────────── */
  function todayISO() {
    const n = new Date();
    return n.getFullYear() + '-' + pad(n.getMonth() + 1) + '-' + pad(n.getDate());
  }
  function freshState() {
    return {
      lang: 'en',
      settings: {
        herName: '', hisName: '',
        herCity: DATA.en.defaults.herCity || '', hisCity: DATA.en.defaults.hisCity || '',
        herTz: DATA.en.defaults.herTz, hisTz: DATA.en.defaults.hisTz,
        startDate: todayISO()
      },
      details: { en: {}, ur: {} },
      edits: { en: {}, ur: {} },
      read: [],
      opened: [],
      spread: 0,
      started: false
    };
  }
  function loadState() {
    const s = freshState();
    try {
      const raw = window.localStorage.getItem(KEY);
      if (!raw) return s;
      const p = JSON.parse(raw);
      if (p && typeof p === 'object') {
        if (p.lang === 'ur' || p.lang === 'en') s.lang = p.lang;
        if (p.settings && typeof p.settings === 'object') {
          ['herName', 'hisName', 'herCity', 'hisCity', 'herTz', 'hisTz', 'startDate'].forEach((k) => {
            if (typeof p.settings[k] === 'string') s.settings[k] = p.settings[k];
          });
        }
        if (!s.settings.startDate) s.settings.startDate = todayISO();
        if (!s.settings.herTz) s.settings.herTz = DATA.en.defaults.herTz;
        if (!s.settings.hisTz) s.settings.hisTz = DATA.en.defaults.hisTz;
        if (!s.settings.herCity) s.settings.herCity = DATA.en.defaults.herCity || '';
        if (!s.settings.hisCity) s.settings.hisCity = DATA.en.defaults.hisCity || '';
        ['en', 'ur'].forEach((l) => {
          if (p.details && p.details[l] && typeof p.details[l] === 'object') s.details[l] = p.details[l];
          if (p.edits && p.edits[l] && typeof p.edits[l] === 'object') s.edits[l] = p.edits[l];
        });
        if (Array.isArray(p.read)) s.read = p.read.filter((n) => Number.isInteger(n) && n >= 1 && n <= TOTAL_DAYS);
        if (Array.isArray(p.opened)) s.opened = p.opened.filter((x) => typeof x === 'string');
        if (Number.isInteger(p.spread) && p.spread >= 0 && p.spread < SPREADS.length) s.spread = p.spread;
        s.started = !!p.started;
      }
    } catch (e) { /* private mode or corrupt data — start fresh */ }
    return s;
  }
  let saveTimer = null;
  function saveNow() {
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }
  function saveSoon() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 320);
  }
  function clearSaved() {
    try { window.localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  }

  let state = loadState();
  let coverVisible = true;
  let lastFocus = null;
  let activeDrawer = null;
  let activeModal = null;
  let toastTimer = null;

  /* ───────────── Localized accessors ───────────── */
  function cur() { return DATA[state.lang] || DATA.en; }
  function U(key) {
    const pack = I18N[state.lang] || I18N.en;
    return (pack && pack[key] !== undefined) ? pack[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key);
  }
  function t(key, params) {
    let s = U(key);
    if (params) Object.keys(params).forEach((k) => { s = s.split('{' + k + '}').join(params[k]); });
    return s;
  }
  function herNameRaw() { return (state.settings.herName || '').trim() || U('herFallback'); }
  function herDisplay() { return (state.settings.herName || '').trim() || U('herDisplayFallback'); }
  function hisSig() { return (state.settings.hisName || '').trim() || U('hisFallback'); }
  function withHer(str) { return String(str == null ? '' : str).split('{her}').join(herNameRaw()); }
  function withHerHtml(str) { return String(str == null ? '' : str).split('{her}').join(esc(herDisplay())); }
  function salutation() { return t('salutation', { her: herNameRaw() }); }
  function getDay(n) { return cur().days.filter((d) => d.day === n)[0]; }
  function getWeek(n) { return cur().weeks.filter((w) => w.id === n)[0]; }
  function currentWeek(spreadIdx) {
    const sp = SPREADS[spreadIdx];
    if (!sp) return null;
    if (sp.type === 'week') return sp.week;
    if (sp.type === 'day') return Math.ceil(sp.day / 7);
    return null;
  }
  function tzCity(tz) {
    const parts = String(tz || 'UTC').replace(/_/g, ' ').split('/');
    return parts[parts.length - 1];
  }
  function clockCity(which) {
    const typed = (which === 'her' ? state.settings.herCity : state.settings.hisCity) || '';
    if (typed.trim()) return typed.trim();
    const tz = which === 'her' ? state.settings.herTz : state.settings.hisTz;
    return cityPlaceholder(which) || tzCity(tz);
  }
  function cityPlaceholder(which) {
    const key = which === 'her' ? 'herCityPh' : 'hisCityPh';
    return U(key);
  }

  /* ───────────── Dates & time formatting ───────────── */
  function parseISO(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    if (m) {
      const d = new Date(+m[1], +m[2] - 1, +m[3]);
      if (!isNaN(d.getTime())) return d;
    }
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }
  function addDays(date, n) {
    const d = new Date(date.getTime());
    d.setDate(d.getDate() + n);
    return d;
  }
  function startDateObj() { return parseISO(state.settings.startDate); }
  function dayDate(day) { return addDays(startDateObj(), day - 1); }
  function fmt(date, lang, opts) {
    try { return new Intl.DateTimeFormat(LOCALES[lang] || 'en-GB', opts).format(date); }
    catch (e) {
      try { return new Intl.DateTimeFormat('en-GB', opts).format(date); }
      catch (e2) { return date.toDateString(); }
    }
  }
  function fmtLong(date, lang) { return fmt(date, lang || state.lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
  function fmtFull(date, lang) { return fmt(date, lang || state.lang, { day: 'numeric', month: 'long', year: 'numeric' }); }
  function fmtShort(date, lang) { return fmt(date, lang || state.lang, { day: 'numeric', month: 'short' }); }
  function weekDateRange(weekNo, lang) {
    const L = lang || state.lang;
    const from = addDays(startDateObj(), (weekNo - 1) * 7);
    const to = addDays(from, 6);
    const same = from.getMonth() === to.getMonth() && from.getFullYear() === to.getFullYear();
    if (same) {
      return fmt(from, L, { day: 'numeric' }) + '–' + fmt(to, L, { day: 'numeric', month: 'long', year: 'numeric' });
    }
    return fmt(from, L, { day: 'numeric', month: 'long' }) + ' – ' + fmt(to, L, { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function fmtTime(tz) {
    const now = new Date();
    try {
      return new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true }).format(now);
    } catch (e) {
      try { return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).format(now); }
      catch (e2) { return ''; }
    }
  }
  function updateClocks() {
    const herEl = $('[data-clock="her"]');
    const hisEl = $('[data-clock="his"]');
    if (herEl) herEl.textContent = fmtTime(state.settings.herTz);
    if (hisEl) hisEl.textContent = fmtTime(state.settings.hisTz);
  }

  /* ───────────── Editable-text lookup ───────────── */
  function plain(id, fallbackRaw) {
    const ov = state.edits[state.lang][id];
    return esc(ov !== undefined ? ov : withHer(fallbackRaw));
  }
  function rich(id, fallbackHtml) {
    const ov = state.edits[state.lang][id];
    if (ov !== undefined) return sanitizeRich(ov);
    return withHerHtml(fallbackHtml);
  }
  function editAttrs(id, isRich) {
    return 'data-edit="' + id + '"' + (isRich ? ' data-rich="1"' : '') + (state.editing ? ' contenteditable="true" spellcheck="false"' : '');
  }
  function originalFor(id) {
    const D = cur();
    let m;
    if ((m = /^d(\d+)-(title|remember|ps|sought)$/.exec(id))) {
      const d = getDay(+m[1]);
      const key = { title: 'title', remember: 'remembered', ps: 'ps', sought: 'sought' }[m[2]];
      return { text: withHer(d[key]), html: null };
    }
    if ((m = /^d(\d+)-p(\d+)$/.exec(id))) {
      const d = getDay(+m[1]);
      return { text: withHer(d.letter[+m[2]] || ''), html: null };
    }
    if ((m = /^w(\d+)-(title|epigraph|note)$/.exec(id))) {
      const w = getWeek(+m[1]);
      if (m[2] === 'title') return { text: stripTags(withHerHtml(w.titleHtml)), html: withHerHtml(w.titleHtml) };
      return { text: withHer(w[m[2]] || ''), html: null };
    }
    if ((m = /^ded-p(\d+)$/.exec(id))) return { text: withHer(D.dedication.note[+m[1]] || ''), html: null };
    switch (id) {
      case 'ded-eyebrow': return { text: withHer(D.dedication.eyebrow), html: null };
      case 'ded-epigraph': return { text: withHer(D.dedication.epigraph), html: null };
      case 'ded-for': return { text: t('dedicationFor', { herDisplay: herDisplay() }), html: null };
      case 'ded-note-t': return { text: withHer(D.dedication.noteTitle), html: null };
      case 'fin-eyebrow': return { text: D.finale.eyebrow, html: null };
      case 'fin-title': return { text: stripTags(D.finale.titleHtml), html: D.finale.titleHtml };
      case 'fin-intro': return { text: D.finale.intro, html: null };
      case 'fin-hint': return { text: D.finale.hint, html: null };
      case 'fin-list-eyebrow': return { text: D.finale.listEyebrow, html: null };
      case 'fin-list-title': return { text: stripTags(D.finale.listTitleHtml), html: D.finale.listTitleHtml };
      case 'fin-closing': return { text: D.finale.closing, html: null };
      default: return { text: '', html: null };
    }
  }
  function norm(s) { return String(s == null ? '' : s).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim(); }
  function commitEdit(el) {
    const id = el.getAttribute('data-edit');
    if (!id) return;
    const L = state.lang;
    const orig = originalFor(id);
    if (el.getAttribute('data-rich') === '1') {
      const html = sanitizeRich(el.innerHTML).trim();
      const text = norm(stripTags(html));
      if (!text || html === orig.html) delete state.edits[L][id];
      else state.edits[L][id] = html;
    } else {
      const raw = norm(el.innerText || el.textContent || '');
      if (!raw || raw === norm(orig.text)) delete state.edits[L][id];
      else state.edits[L][id] = raw;
    }
    saveSoon();
  }

  /* ══════════════════ COVER ══════════════════ */
  function langSwitchHtml(cls) {
    const curLang = state.lang;
    return '<div class="lang-switch ' + (cls || '') + '" role="group" aria-label="' + escAttr(U('languageLabel')) + '">' +
      '<button type="button" data-set-lang="en" class="' + (curLang === 'en' ? 'is-active' : '') + '" aria-pressed="' + (curLang === 'en') + '">EN</button>' +
      '<button type="button" data-set-lang="ur" lang="ur" class="' + (curLang === 'ur' ? 'is-active' : '') + '" aria-pressed="' + (curLang === 'ur') + '">اردو</button>' +
      '</div>';
  }
  function renderCover() {
    const el = $('#coverStage');
    if (!el) return;
    const L = state.lang, ur = L === 'ur';
    el.className = 'cover-stage' + (ur ? ' is-ur' : '') + (el.classList.contains('is-opening') ? ' is-opening' : '') + (coverVisible ? '' : ' is-hidden');
    el.setAttribute('dir', ur ? 'rtl' : 'ltr');
    const started = !!state.started;
    const ctaLabel = t(started ? 'continueReading' : 'openDiary');
    const sealChar = ur ? 'ی' : 'Y';
    el.innerHTML =
      '<div class="cover-top">' +
        '<div class="cover-top__note">' + esc(t('siteTopLeft')) + '</div>' +
        '<div class="cover-top__actions">' +
          '<button type="button" class="btn-ghost" data-action="personalize"><svg class="icon" aria-hidden="true"><use href="#i-sliders"></use></svg>' + esc(t('makeItYours')) + '</button>' +
          langSwitchHtml('') +
        '</div>' +
      '</div>' +
      '<div class="cover-scene">' +
        '<div class="desk-envelope" aria-hidden="true"><span></span><span></span><span></span></div>' +
        '<div class="desk-sprig" aria-hidden="true"><svg viewBox="0 0 100 100"><use href="#m-sprig"></use></svg></div>' +
        '<button type="button" class="cover-book' + (ur ? ' is-ur' : '') + '" data-action="open" aria-label="' + escAttr(t('openDiary')) + '">' +
          '<span class="cover-book__pages" aria-hidden="true"></span>' +
          '<span class="cover-book__pages cover-book__pages--left" aria-hidden="true"></span>' +
          '<span class="cover-book__ribbon" aria-hidden="true"></span>' +
          '<span class="cover-book__face">' +
            '<span class="cover-book__frame">' +
              '<span class="cover-book__eyebrow">' + esc(t('coverEyebrow')) + '</span>' +
              '<span class="cover-book__for">' + esc(t('coverFor', { herDisplay: herDisplay() })) + '</span>' +
              '<span class="cover-book__title"><span>' + esc(t('coverTitle1')) + '</span><span>' + esc(t('coverTitle2')) + '</span></span>' +
              '<span class="cover-book__rule" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 0 L12 6 L6 12 L0 6 Z" fill="currentColor"/></svg></span>' +
              '<span class="cover-book__sub">' + esc(t('coverSubtitle')) + '</span>' +
              '<span class="cover-book__days">' + esc(t('coverHand')) + '</span>' +
            '</span>' +
            '<span class="cover-book__seal" aria-hidden="true">' + sealChar + '</span>' +
          '</span>' +
        '</button>' +
        '<div class="cover-scene__cta">' +
          '<button type="button" class="btn-primary" data-action="open">' + esc(ctaLabel) + ' <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg></button>' +
          (started ? '<button type="button" class="btn-ghost" data-action="restart">' + esc(t('startOver')) + '</button>' : '') +
          (started
            ? '<p class="cover-scene__note cover-scene__note--saved">' + esc(t('coverReadNote')) + '</p>'
            : '<p class="cover-scene__note">' + esc(t('coverFrom')) + '</p>') +
        '</div>' +
      '</div>';
  }

  /* ══════════════════ TOPBAR ══════════════════ */
  function renderTopbar() {
    const el = $('#topbar');
    if (!el) return;
    const L = state.lang, ur = L === 'ur', D = cur();
    el.className = 'topbar' + (ur ? ' is-ur' : '');
    const cw = currentWeek(state.spread);
    const pills = D.weeks.map((w) => {
      const dots = [];
      for (let i = 0; i < 7; i++) {
        const dn = (w.id - 1) * 7 + i + 1;
        dots.push('<span class="week-pill__dot' + (state.read.indexOf(dn) !== -1 ? ' is-read' : '') + '"></span>');
      }
      const aria = ur
        ? (w.eyebrow + ' — ' + w.title)
        : t('weekAria', { word: w.word, title: w.title });
      return '<button type="button" class="week-pill' + (cw === w.id ? ' is-active' : '') + '" data-action="goto-week" data-week="' + w.id + '" aria-label="' + escAttr(aria) + '"' + (cw === w.id ? ' aria-current="true"' : '') + '>' +
        '<span class="week-pill__num">' + esc(weekPill(w)) + '</span>' +
        '<span class="week-pill__title">' + esc(ur ? w.shortTitle : w.title) + '</span>' +
        '<span class="week-pill__dots" aria-hidden="true">' + dots.join('') + '</span>' +
      '</button>';
    }).join('');
    const herLabel = clockCity('her'), hisLabel = clockCity('his');
    const soundOn = SoundEngine.active;
    const soundLabel = soundOn ? t('soundOn') : t('soundOff');
    el.innerHTML =
      '<div class="topbar__inner">' +
        '<button type="button" class="brand" data-action="cover" aria-label="' + escAttr(t('brandLabel')) + '" title="' + escAttr(t('brandLabel')) + '">' +
          '<span class="brand__seal" aria-hidden="true">' + (ur ? 'ی' : 'Y') + '</span>' +
          '<span class="brand__text"><em>' + esc(t('brandTitle')) + '</em><small>' + esc(t('coverSubtitle')) + '</small></span>' +
        '</button>' +
        '<nav class="weeks" aria-label="' + escAttr(t('weekNavAria')) + '">' + pills + '</nav>' +
        '<div class="topbar__right">' +
          '<div class="clocks">' +
            '<div class="clock clock--you" role="group" aria-label="' + escAttr(t('clockYouAria', { name: herLabel })) + '">' +
              '<span class="clock__label"><i></i>' + esc(t('clockYou')) + '</span>' +
              '<span class="clock__time" data-clock="her">' + esc(fmtTime(state.settings.herTz)) + '</span>' +
              '<span class="clock__city">' + esc(herLabel) + '</span>' +
            '</div>' +
            '<div class="clocks__path" aria-hidden="true"><svg viewBox="0 0 40 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M2 11 C10 2 24 2 38 7" stroke-dasharray="2 4"/></svg><span>✈</span></div>' +
            '<div class="clock clock--me" role="group" aria-label="' + escAttr(t('clockMeAria')) + '">' +
              '<span class="clock__label">' + esc(t('clockMe')) + '<i></i></span>' +
              '<span class="clock__time" data-clock="his">' + esc(fmtTime(state.settings.hisTz)) + '</span>' +
              '<span class="clock__city">' + esc(hisLabel) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="topbar__actions">' +
            langSwitchHtml('lang-switch--top') +
            '<button type="button" class="icon-btn" data-action="contents" title="' + escAttr(t('contents')) + '" aria-label="' + escAttr(t('contents')) + '"><svg class="icon" aria-hidden="true"><use href="#i-list"></use></svg></button>' +
            '<button type="button" class="icon-btn" data-action="personalize" title="' + escAttr(t('personalizeTitle')) + '" aria-label="' + escAttr(t('personalizeTitle')) + '"><svg class="icon" aria-hidden="true"><use href="#i-sliders"></use></svg></button>' +
            '<button type="button" class="icon-btn' + (soundOn ? ' is-on' : '') + '" data-action="sound" title="' + escAttr(soundLabel) + '" aria-label="' + escAttr(soundLabel) + '" aria-pressed="' + soundOn + '"><svg class="icon" aria-hidden="true"><use href="#' + (soundOn ? 'i-music' : 'i-music-off') + '"></use></svg></button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  /* ══════════════════ BOOK · shared pieces ══════════════════ */
  function pageHtml(side, inner, num, extra) {
    return '<section class="page page--' + side + '">' +
      '<div class="page__scroll ' + (extra || '') + '">' + inner + '</div>' +
      '<div class="page-num" aria-hidden="true">' + num + '</div>' +
    '</section>';
  }
  function signatureHtml(extraClass) {
    return '<div class="letter-sign ' + (extraClass || '') + '"><p class="signature">' + esc(t('authorSign')) + '<span class="hand">' + esc(hisSig()) + '</span></p></div>';
  }
  function ornRule() {
    return '<div class="rule-orn" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 0 L12 6 L6 12 L0 6 Z" fill="currentColor"/></svg></div>';
  }

  /* ───────────── Dedication ───────────── */
  function dedicationLeft(num) {
    const D = cur(), L = state.lang;
    const start = startDateObj(), end = addDays(start, TOTAL_DAYS - 1);
    const dates = fmtFull(start, L) + ' – ' + fmtFull(end, L);
    const inner =
      '<div class="dedication-inner">' +
        '<svg class="dedication-art" viewBox="0 0 100 100" aria-hidden="true"><use href="#m-feather"></use></svg>' +
        '<p class="eyebrow" ' + editAttrs('ded-eyebrow') + '>' + plain('ded-eyebrow', D.dedication.eyebrow) + '</p>' +
        '<h1 class="dedication-for" ' + editAttrs('ded-for') + '>' + plain('ded-for', t('dedicationFor', { herDisplay: herDisplay() })) + '</h1>' +
        '<p class="dedication-epigraph" ' + editAttrs('ded-epigraph') + '>' + plain('ded-epigraph', D.dedication.epigraph) + '</p>' +
        ornRule() +
        '<p class="dedication-meta">' + esc(t('dedicationMeta')) + '</p>' +
        '<p class="dedication-dates">' + esc(dates) + '</p>' +
        '<p class="dedication-sign">' + esc(t('authorSign')) + '<span class="hand">' + esc(hisSig()) + '</span></p>' +
      '</div>';
    return pageHtml('left', inner, num);
  }
  function dedicationRight(num) {
    const D = cur();
    const note = D.dedication.note || [];
    const paras = note.slice(1).map((p, i) =>
      '<p ' + editAttrs('ded-p' + (i + 1)) + '>' + plain('ded-p' + (i + 1), p) + '</p>'
    ).join('');
    const inner =
      '<p class="eyebrow" ' + editAttrs('ded-note-t') + '>' + plain('ded-note-t', D.dedication.noteTitle) + '</p>' +
      '<p class="salutation">' + esc(salutation()) + '</p>' +
      '<div class="letter">' + paras + '</div>' +
      '<button type="button" class="text-link" data-action="next">' + esc(t('turnThePage')) + ' <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg></button>';
    return pageHtml('right', inner, num);
  }

  /* ───────────── Week opener ───────────── */
  function weekEyebrow(w) { return state.lang === 'ur' ? w.eyebrow : t('weekEyebrow', { word: w.word }); }
  function weekLeft(w, num) {
    const inner =
      '<div class="week-left">' +
        '<p class="eyebrow">' + esc(weekEyebrow(w)) + '</p>' +
        '<div class="week-roman" aria-hidden="true">' + esc(weekPill(w)) + '</div>' +
        '<h1 class="week-title" ' + editAttrs('w' + w.id + '-title', true) + '>' + rich('w' + w.id + '-title', w.titleHtml) + '</h1>' +
        '<p class="week-epigraph" ' + editAttrs('w' + w.id + '-epigraph') + '>' + plain('w' + w.id + '-epigraph', w.epigraph) + '</p>' +
        '<p class="week-dates">' + esc(weekDateRange(w.id)) + '</p>' +
        '<svg class="week-art" viewBox="0 0 100 100" aria-hidden="true"><use href="#m-' + motifId(w.motif || WEEK_MOTIF[w.id] || 'sprig') + '"></use></svg>' +
      '</div>';
    return pageHtml('left', inner, num, 'page__scroll--flex');
  }
  function weekRight(w, num) {
    const days = cur().days.filter((d) => d.week === w.id);
    const items = days.map((d) =>
      '<button type="button" class="week-toc__item' + (state.read.indexOf(d.day) !== -1 ? ' is-read' : '') + '" data-action="goto-day" data-day="' + d.day + '">' +
        '<span class="week-toc__num">' + pad(d.day) + '</span>' +
        '<span class="week-toc__title">' + esc(withHer(d.title)) + '</span>' +
        '<span class="week-toc__dot" aria-hidden="true"></span>' +
        '<svg class="icon" aria-hidden="true"><use href="#i-chevron"></use></svg>' +
      '</button>'
    ).join('');
    const inner =
      '<p class="eyebrow week-note-label">' + esc(t('weekNoteLabel')) + '</p>' +
      '<p class="week-note" ' + editAttrs('w' + w.id + '-note') + '>' + plain('w' + w.id + '-note', w.note) + '</p>' +
      '<p class="eyebrow week-toc-label">' + esc(t('weekContentsLabel')) + '</p>' +
      '<div class="week-toc">' + items + '</div>';
    return pageHtml('right', inner, num);
  }

  /* ───────────── Day spread ───────────── */
  function glossaryHtml(day) {
    if (!day.glossary || !day.glossary.length) return '';
    const items = day.glossary.map((g) =>
      '<li><span class="glossary__word">' + esc(g.word) + '</span><span class="glossary__meaning">— ' + esc(g.meaning) + '</span></li>'
    ).join('');
    return '<details class="glossary">' +
      '<summary><span>' + esc(t('hardWords')) + '</span>' +
        '<span class="glossary__hint">— <span class="glossary__show">' + esc(t('showMeanings')) + '</span><span class="glossary__hide">' + esc(t('hideMeanings')) + '</span></span>' +
      '</summary>' +
      '<ul class="glossary__list">' + items + '</ul>' +
    '</details>';
  }
  function dayLeft(day, num) {
    const idT = 'd' + day.day + '-title', idR = 'd' + day.day + '-remember', idS = 'd' + day.day + '-sought';
    const inner =
      '<div class="day-left">' +
        '<div class="day-meta">' +
          '<p class="eyebrow">' + esc(t('dayLabel', { n: day.day })) + '</p>' +
          '<span class="day-count">' + pad(day.day) + ' / ' + TOTAL_DAYS + '</span>' +
        '</div>' +
        '<p class="day-date">' + esc(fmtLong(dayDate(day.day))) + '</p>' +
        '<div class="day-head">' +
          '<div class="day-head__text">' +
            '<h1 class="day-title" ' + editAttrs(idT) + '>' + plain(idT, day.title) + '</h1>' +
          '</div>' +
          '<div class="keepsake ks--' + day.tone + '" aria-hidden="true">' +
            '<span class="keepsake__tape"></span>' +
            '<div class="keepsake__card">' +
              '<svg class="keepsake__motif" viewBox="0 0 100 100"><use href="#m-' + motifId(day.motif) + '"></use></svg>' +
              '<span class="keepsake__no">No. ' + pad(day.day) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="remember-card">' +
          '<p class="remember-card__label">' + esc(t('rememberedLabel')) + '</p>' +
          '<p class="remember-card__text" ' + editAttrs(idR) + '>' + plain(idR, day.remembered) + '</p>' +
        '</div>' +
        glossaryHtml(day) +
        '<div class="sought">' +
          '<span class="sought__icon" aria-hidden="true"><svg class="icon"><use href="#i-heart"></use></svg></span>' +
          '<div class="sought__body">' +
            '<span class="sought__label">' + esc(t('soughtLabel')) + '</span>' +
            '<p class="sought__text" ' + editAttrs(idS) + '>' + plain(idS, day.sought) + '</p>' +
          '</div>' +
        '</div>' +
      '</div>';
    return pageHtml('left', inner, num, 'page__scroll--flex');
  }
  function dayRight(day, num) {
    const letter = day.letter || [];
    const paras = letter.map((p, i) => {
      const id = 'd' + day.day + '-p' + i;
      return '<p ' + editAttrs(id) + '>' + plain(id, p) + '</p>';
    }).join('');
    const last = letter[letter.length - 1] || '';
    const hasSignoff = /Yours, from here|تمہارا، یہیں سے/.test(last);
    const idPs = 'd' + day.day + '-ps';
    const inner =
      '<p class="salutation">' + esc(salutation()) + '</p>' +
      '<div class="letter">' + paras + '</div>' +
      (hasSignoff ? '' : signatureHtml()) +
      '<div class="day-ps">' +
        '<span class="day-ps__label">' + esc(t('psLabel')) + '</span>' +
        '<p ' + editAttrs(idPs) + '>' + plain(idPs, day.ps) + '</p>' +
      '</div>';
    return pageHtml('right', inner, num);
  }

  /* ───────────── Finale ───────────── */
  function envProgressHtml(n, total) {
    return esc(t('envProgress', { n: '\u0001', total: '\u0002' }))
      .split('\u0001').join('<b id="envCount">' + n + '</b>')
      .split('\u0002').join('<span id="envTotal">' + total + '</span>');
  }
  function detailValue(D, id) {
    const ov = state.details[state.lang] ? state.details[state.lang][id] : undefined;
    if (ov !== undefined && String(ov).trim() !== '') return String(ov);
    const row = D.details.filter((d) => d.id === id)[0];
    return row ? row.value : '';
  }
  function envAria(env, opened) {
    return opened ? t('envOpenedAria', { title: env.title }) : t('envAria', { title: env.title });
  }
  function finaleLeft(num) {
    const D = cur(), f = D.finale;
    const envs = D.envelopes || [];
    const openCount = envs.filter((e) => state.opened.indexOf(e.id) !== -1).length;
    const envHtml = envs.map((env) => {
      const opened = state.opened.indexOf(env.id) !== -1;
      const color = env.color || ENV_COLOR[env.id] || 'blush';
      return '<button type="button" class="envelope env--' + color + (opened ? ' is-opened' : '') + '" data-action="envelope" data-id="' + escAttr(env.id) + '" aria-label="' + escAttr(envAria(env, opened)) + '">' +
        '<span class="envelope__opened"><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>' + esc(t('envelopesOpened')) + '</span>' +
        '<span class="env__label">' +
          '<span class="env__when">' + esc(t('openWhen')) + '</span>' +
          '<span class="env__title">' + esc(env.when) + '</span>' +
        '</span>' +
        '<span class="env__seal" aria-hidden="true"><svg class="icon" style="width:13px;height:13px"><use href="#i-heart"></use></svg></span>' +
      '</button>';
    }).join('');
    const inner =
      '<p class="eyebrow" ' + editAttrs('fin-eyebrow') + '>' + plain('fin-eyebrow', f.eyebrow) + '</p>' +
      '<h1 class="page-title" ' + editAttrs('fin-title', true) + '>' + rich('fin-title', f.titleHtml) + '</h1>' +
      '<p class="finale-intro" ' + editAttrs('fin-intro') + '>' + plain('fin-intro', f.intro) + '</p>' +
      '<p class="env-progress" id="envProgress">' + envProgressHtml(openCount, envs.length) + '</p>' +
      '<div class="envelopes">' + envHtml + '</div>' +
      '<p class="finale-hint"><svg class="icon" aria-hidden="true"><use href="#i-mail"></use></svg><span ' + editAttrs('fin-hint') + '>' + plain('fin-hint', f.hint) + '</span></p>';
    return pageHtml('left', inner, num);
  }
  function finaleRight(num) {
    const D = cur(), f = D.finale;
    const rows = (D.details || []).map((row, i) =>
      '<li>' +
        '<span class="heart-list__num">' + pad(i + 1) + '</span>' +
        '<div class="heart-list__body">' +
          '<span class="heart-list__label">' + esc(row.label) + '</span>' +
          '<p class="heart-list__value">' + esc(detailValue(D, row.id)) + '</p>' +
        '</div>' +
      '</li>'
    ).join('');
    const inner =
      '<p class="eyebrow" ' + editAttrs('fin-list-eyebrow') + '>' + plain('fin-list-eyebrow', f.listEyebrow) + '</p>' +
      '<h2 class="page-title" ' + editAttrs('fin-list-title', true) + '>' + rich('fin-list-title', f.listTitleHtml) + '</h2>' +
      '<ul class="heart-list">' + rows + '</ul>' +
      '<div class="finale-sign">' +
        '<p class="finale-sign__line" ' + editAttrs('fin-closing') + '>' + plain('fin-closing', f.closing) + '</p>' +
        '<p class="signature">' + esc(t('authorSign')) + '<span class="hand">' + esc(hisSig()) + '</span></p>' +
      '</div>';
    return pageHtml('right', inner, num);
  }

  /* ───────────── Book renderer ───────────── */
  function renderBook(dir) {
    const book = $('#book');
    if (!book) return;
    const ur = state.lang === 'ur';
    const D = cur();
    const sp = SPREADS[state.spread] || SPREADS[0];
    const leftNo = state.spread * 2 + 1, rightNo = state.spread * 2 + 2;
    let left = '', right = '';
    let look = 'linen';
    if (sp.type === 'dedication') {
      look = D.dedication.look || look;
      left = dedicationLeft(leftNo);
      right = dedicationRight(rightNo);
    } else if (sp.type === 'week') {
      const w = getWeek(sp.week);
      look = w.look || look;
      left = weekLeft(w, leftNo);
      right = weekRight(w, rightNo);
    } else if (sp.type === 'day') {
      const d = getDay(sp.day);
      look = d.look || look;
      left = dayLeft(d, leftNo);
      right = dayRight(d, rightNo);
    } else {
      look = D.finale.look || look;
      left = finaleLeft(leftNo);
      right = finaleRight(rightNo);
    }
    look = String(look).toLowerCase().replace(/[^a-z-]/g, '') || 'linen';
    const cls = ['book-spread', 'look--' + look, ur ? 'is-ur' : '', dir === 'next' ? 'turn-next' : (dir === 'prev' ? 'turn-prev' : '')].filter(Boolean).join(' ');
    book.innerHTML = '<span class="book-ribbon" aria-hidden="true"></span>' +
      '<div class="' + cls + '"' + (ur ? ' dir="rtl"' : '') + '>' + left + right + '</div>';
    updateClocks();
  }

  /* ───────────── Controls ───────────── */
  function spreadInfo(sp) {
    const D = cur(), L = state.lang;
    if (sp.type === 'dedication') {
      return { count: t('indicatorIntro'), title: withHer(D.dedication.noteTitle) };
    }
    if (sp.type === 'week') {
      const w = getWeek(sp.week);
      const count = L === 'ur' ? w.eyebrow : t('weekEyebrow', { word: w.word });
      return { count: count, title: stripTags(withHerHtml(w.titleHtml)) };
    }
    if (sp.type === 'day') {
      const d = getDay(sp.day);
      return { count: t('indicatorDay', { n: d.day }), title: withHer(d.title) };
    }
    return { count: t('indicatorFinale'), title: stripTags(D.finale.titleHtml) };
  }
  function renderControls() {
    const el = $('#controls');
    if (!el) return;
    const ur = state.lang === 'ur';
    const sp = SPREADS[state.spread] || SPREADS[0];
    const info = spreadInfo(sp);
    const prevDis = state.spread === 0;
    const nextDis = state.spread === SPREADS.length - 1;
    const prevIcon = ur ? 'i-arrow-right' : 'i-arrow-left';
    const nextIcon = ur ? 'i-arrow-left' : 'i-arrow-right';
    el.className = 'controls' + (ur ? ' is-ur' : '');
    el.innerHTML =
      '<button type="button" class="nav-btn" data-action="prev" aria-label="' + escAttr(t('prevPage')) + '"' + (prevDis ? ' disabled' : '') + '><svg class="icon" aria-hidden="true"><use href="#' + prevIcon + '"></use></svg></button>' +
      '<div class="controls__center">' +
        '<span class="controls__count">' + esc(info.count) + '</span>' +
        '<span class="controls__title">' + esc(info.title) + '</span>' +
        '<span class="controls__hint controls__hint--keys">' + esc(t('keyboardHint')) + '</span>' +
        '<span class="controls__hint controls__hint--touch">' + esc(t('swipeHint')) + '</span>' +
      '</div>' +
      '<button type="button" class="nav-btn" data-action="next" aria-label="' + escAttr(t('nextPage')) + '"' + (nextDis ? ' disabled' : '') + '><svg class="icon" aria-hidden="true"><use href="#' + nextIcon + '"></use></svg></button>';
  }

  /* ───────────── Edit bar ───────────── */
  function renderEditBar() {
    const bar = $('#editBar');
    if (!bar) return;
    if (!state.editing) {
      bar.hidden = true;
      bar.innerHTML = '';
      return;
    }
    const ur = state.lang === 'ur';
    bar.hidden = false;
    bar.className = 'edit-bar' + (ur ? ' is-ur' : '');
    bar.setAttribute('dir', ur ? 'rtl' : 'ltr');
    bar.innerHTML =
      '<span class="edit-bar__dot" aria-hidden="true"></span>' +
      '<div class="edit-bar__text">' +
        '<span class="edit-bar__title">' + esc(t('editBarTitle')) + '</span>' +
        '<span class="edit-bar__hint">' + esc(t('editBarHint')) + '</span>' +
      '</div>' +
      '<button type="button" class="btn-primary" data-action="edit-done">' + esc(t('doneEditing')) + '</button>';
  }

  /* ══════════════════ NAVIGATION & READ MARKS ══════════════════ */
  function markRead(day) {
    if (state.read.indexOf(day) === -1) state.read.push(day);
  }
  function goToSpread(index, opts) {
    opts = opts || {};
    const i = Math.max(0, Math.min(SPREADS.length - 1, index));
    const prev = state.spread;
    state.spread = i;
    const sp = SPREADS[i];
    if (sp.type === 'day') markRead(sp.day);
    saveNow();
    closeDrawers(true);
    closeLetter(true);
    if (state.editing) commitActiveEdit();
    renderTopbar();
    renderBook(opts.dir !== undefined ? opts.dir : (i > prev ? 'next' : (i < prev ? 'prev' : null)));
    renderControls();
    renderEditBar();
    if (opts.scroll !== false) {
      try { window.scrollTo({ top: 0, behavior: reducedMotion || opts.instant ? 'auto' : 'smooth' }); }
      catch (e) { try { window.scrollTo(0, 0); } catch (e2) {} }
    }
  }
  function nextSpread() { if (state.spread < SPREADS.length - 1) goToSpread(state.spread + 1); }
  function prevSpread() { if (state.spread > 0) goToSpread(state.spread - 1); }
  function commitActiveEdit() {
    const a = document.activeElement;
    if (a && a.getAttribute && a.getAttribute('data-edit')) { try { commitEdit(a); } catch (e) {} }
  }

  let opening = false;
  function openDiary(restart) {
    if (!coverVisible || opening) return;
    const cover = $('#coverStage'), reader = $('#reader');
    if (!cover || !reader) return;
    state.started = true;
    if (restart) state.spread = 0;
    state.spread = Math.max(0, Math.min(SPREADS.length - 1, state.spread));
    saveNow();
    const reveal = function () {
      opening = false;
      coverVisible = false;
      cover.classList.remove('is-opening');
      cover.classList.add('is-hidden');
      reader.hidden = false;
      const sp = SPREADS[state.spread];
      if (sp.type === 'day') markRead(sp.day);
      saveNow();
      renderTopbar();
      renderBook(null);
      renderControls();
      renderEditBar();
      try { window.scrollTo(0, 0); } catch (e) {}
      const book = $('#book');
      if (book) {
        book.setAttribute('tabindex', '-1');
        try { book.focus({ preventScroll: true }); } catch (e) {}
      }
    };
    if (reducedMotion) { reveal(); return; }
    opening = true;
    cover.classList.add('is-opening');
    setTimeout(reveal, 560);
  }
  function backToCover() {
    if (coverVisible) return;
    if (state.editing) setEditing(false);
    closeDrawers(true);
    closeLetter(true);
    coverVisible = true;
    const reader = $('#reader'), cover = $('#coverStage');
    reader.hidden = true;
    cover.classList.remove('is-hidden', 'is-opening');
    renderCover();
    try { window.scrollTo(0, 0); } catch (e) {}
    const primary = $('.cover-scene__cta .btn-primary', cover);
    if (primary) { try { primary.focus({ preventScroll: true }); } catch (e) {} }
  }
  function setLang(lang) {
    if (lang !== 'en' && lang !== 'ur') return;
    if (state.lang === lang) return;
    if (state.editing) commitActiveEdit();
    state.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    saveNow();
    renderCover();
    if (!coverVisible) {
      renderTopbar();
      renderBook(null);
      renderControls();
    }
    renderEditBar();
    if (activeDrawer === 'contents') { renderContentsDrawer(); resetDrawerScroll('#contentsDrawer'); }
    if (activeDrawer === 'personalize') { renderPersonalizeDrawer(); resetDrawerScroll('#personalizeDrawer'); }
    updateToastLang();
  }
  function resetDrawerScroll(sel) {
    const body = $(sel + ' .drawer__body');
    if (body) body.scrollTop = 0;
  }

  /* ══════════════════ DRAWERS ══════════════════ */
  function openDrawer(name) {
    lastFocus = document.activeElement;
    if (state.editing) { commitActiveEdit(); setEditing(false); }
    if (activeModal) closeLetter(true);
    activeDrawer = name;
    $('#scrim').hidden = false;
    const c = $('#contentsDrawer'), p = $('#personalizeDrawer');
    c.classList.remove('is-open'); c.setAttribute('aria-hidden', 'true');
    p.classList.remove('is-open'); p.setAttribute('aria-hidden', 'true');
    if (name === 'contents') {
      renderContentsDrawer();
      c.classList.add('is-open'); c.setAttribute('aria-hidden', 'false');
    } else {
      renderPersonalizeDrawer();
      p.classList.add('is-open'); p.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add('has-modal');
    setTimeout(function () {
      const f = $('.drawer.is-open .drawer__close');
      if (f) { try { f.focus({ preventScroll: true }); } catch (e) {} }
    }, 80);
  }
  function closeDrawers(silent) {
    if (!activeDrawer) {
      if (!activeModal) { const sc = $('#scrim'); if (sc) sc.hidden = true; document.body.classList.remove('has-modal'); }
      return;
    }
    const d = activeDrawer === 'contents' ? $('#contentsDrawer') : $('#personalizeDrawer');
    activeDrawer = null;
    if (d) { d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true'); }
    if (!activeModal) {
      const sc = $('#scrim'); if (sc) sc.hidden = true;
      document.body.classList.remove('has-modal');
    }
    if (!silent) restoreFocus();
  }
  function restoreFocus() {
    const el = lastFocus;
    lastFocus = null;
    if (el && document.contains(el)) { try { el.focus({ preventScroll: true }); } catch (e) {} }
  }

  /* ───────────── Contents drawer ───────────── */
  function renderContentsDrawer() {
    const el = $('#contentsDrawer');
    if (!el) return;
    const ur = state.lang === 'ur', D = cur();
    const wasOpen = el.classList.contains('is-open') || activeDrawer === 'contents';
    el.className = 'drawer contents-drawer' + (ur ? ' is-ur' : '') + (wasOpen ? ' is-open' : '');
    el.setAttribute('aria-hidden', wasOpen ? 'false' : 'true');
    el.setAttribute('dir', ur ? 'rtl' : 'ltr');
    const weeksHtml = D.weeks.map(function (w) {
      const days = D.days.filter(function (d) { return d.week === w.id; });
      const rows = days.map(function (d) {
        const read = state.read.indexOf(d.day) !== -1;
        const current = state.spread === SPREAD_INDEX['day' + d.day];
        return '<li><button type="button" class="contents-day' + (read ? ' is-read' : '') + (current ? ' is-current' : '') + '" data-action="goto-day" data-day="' + d.day + '">' +
          '<span class="contents-day__num">' + pad(d.day) + '</span>' +
          '<span class="contents-day__title">' + esc(withHer(d.title)) + '</span>' +
          '<span class="contents-day__date">' + esc(fmtShort(dayDate(d.day))) + '</span>' +
          '<span class="contents-day__read" aria-hidden="true"></span>' +
        '</button></li>';
      }).join('');
      return '<div class="contents-week">' +
        '<button type="button" class="contents-week__head" data-action="goto-week" data-week="' + w.id + '">' +
          '<span class="contents-week__roman">' + esc(weekPill(w)) + '</span>' +
          '<span class="contents-week__title">' + (ur ? esc(w.title) : withHerHtml(w.titleHtml)) + '</span>' +
          '<svg class="icon" aria-hidden="true"><use href="#i-chevron"></use></svg>' +
        '</button>' +
        '<ol class="contents-days">' + rows + '</ol>' +
      '</div>';
    }).join('');
    el.innerHTML =
      '<div class="drawer__head">' +
        '<div>' +
          '<p class="drawer__eyebrow">' + esc(t('siteTopLeft')) + '</p>' +
          '<h2 class="drawer__title" id="contentsTitle">' + esc(t('contentsTitle')) + '</h2>' +
          '<p class="drawer__intro">' + esc(t('contentsIntro')) + '</p>' +
        '</div>' +
        '<button type="button" class="drawer__close" data-action="close-drawer" aria-label="' + escAttr(t('close')) + '"><svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg></button>' +
      '</div>' +
      '<div class="drawer__body">' +
        '<div class="contents-section">' +
          '<button type="button" class="contents-link" data-action="goto-spread" data-index="0"><span class="contents-link__title">' + esc(t('beforeYouBegin')) + '</span></button>' +
        '</div>' +
        weeksHtml +
        '<div class="contents-section">' +
          '<button type="button" class="contents-link" data-action="goto-spread" data-index="' + SPREAD_INDEX.finale + '"><span class="contents-link__title">' + esc(t('finaleContents')) + '</span></button>' +
        '</div>' +
      '</div>' +
      '<div class="drawer__foot">' +
        '<button type="button" class="btn-solid" data-action="print"><svg class="icon" aria-hidden="true" style="width:15px;height:15px"><use href="#i-print"></use></svg>' + esc(t('printSave')) + '</button>' +
        '<p class="field__hint" style="margin:0">' + esc(t('printHint')) + '</p>' +
        '<div class="foot-row"><span class="drawer__eyebrow" style="margin:0">' + esc(t('languageLabel')) + '</span>' + langSwitchHtml('lang-switch--ink') + '</div>' +
      '</div>';
    resetDrawerScroll('#contentsDrawer');
  }

  /* ───────────── Timezones ───────────── */
  const COMMON_TZ = [
    'Europe/London', 'Europe/Dublin', 'Europe/Paris', 'Europe/Berlin', 'Europe/Madrid', 'Europe/Rome',
    'Europe/Amsterdam', 'Europe/Stockholm', 'Europe/Warsaw', 'Europe/Istanbul', 'Europe/Moscow',
    'Asia/Karachi', 'Asia/Kolkata', 'Asia/Dhaka', 'Asia/Dubai', 'Asia/Riyadh', 'Asia/Tehran',
    'Asia/Kabul', 'Asia/Bangkok', 'Asia/Singapore', 'Asia/Hong_Kong', 'Asia/Tokyo', 'Asia/Shanghai',
    'Australia/Sydney', 'Pacific/Auckland',
    'Africa/Lagos', 'Africa/Nairobi', 'Africa/Cairo', 'Africa/Johannesburg',
    'America/New_York', 'America/Toronto', 'America/Chicago', 'America/Denver', 'America/Phoenix',
    'America/Los_Angeles', 'America/Vancouver', 'America/Mexico_City', 'America/Sao_Paulo', 'UTC'
  ];
  let tzAllCache = null;
  function allTimezones() {
    if (tzAllCache) return tzAllCache;
    let list = [];
    try {
      if (typeof Intl.supportedValuesOf === 'function') list = Intl.supportedValuesOf('timeZone') || [];
    } catch (e) { list = []; }
    if (!list.length) list = COMMON_TZ.slice();
    tzAllCache = list.slice().sort();
    return tzAllCache;
  }

  /* ───────────── Personalize drawer ───────────── */
  function renderPersonalizeDrawer() {
    const el = $('#personalizeDrawer');
    if (!el) return;
    const ur = state.lang === 'ur', D = cur(), s = state.settings;
    const wasOpen = el.classList.contains('is-open') || activeDrawer === 'personalize';
    el.className = 'drawer personalize-drawer' + (ur ? ' is-ur' : '') + (wasOpen ? ' is-open' : '');
    el.setAttribute('aria-hidden', wasOpen ? 'false' : 'true');
    el.setAttribute('dir', ur ? 'rtl' : 'ltr');

    function tzField(which) {
      const curTz = which === 'her' ? s.herTz : s.hisTz;
      const id = which === 'her' ? 'setHerTz' : 'setHisTz';
      const label = which === 'her' ? t('herTz') : t('hisTz');
      const common = COMMON_TZ.slice();
      if (common.indexOf(curTz) === -1) common.unshift(curTz);
      const all = allTimezones().filter(function (z) { return common.indexOf(z) === -1; });
      function opt(z) { return '<option value="' + escAttr(z) + '"' + (z === curTz ? ' selected' : '') + '>' + esc(z) + '</option>'; }
      return '<div class="field field--full">' +
        '<label for="' + id + '">' + esc(label) + '</label>' +
        '<select id="' + id + '" data-setting="' + (which === 'her' ? 'herTz' : 'hisTz') + '">' +
          '<optgroup label="' + escAttr(ur ? 'عام ٹائم زون' : 'Common') + '">' + common.map(opt).join('') + '</optgroup>' +
          '<optgroup label="' + escAttr(ur ? 'تمام ٹائم زون' : 'All time zones') + '">' + all.map(opt).join('') + '</optgroup>' +
        '</select>' +
      '</div>';
    }

    function field(opts) {
      return '<div class="field ' + (opts.full ? 'field--full' : '') + '">' +
        '<label for="' + opts.id + '">' + esc(opts.label) + '</label>' +
        '<input id="' + opts.id + '" type="' + (opts.type || 'text') + '" autocomplete="off" data-setting="' + opts.key + '" value="' + escAttr(s[opts.key] || '') + '" placeholder="' + escAttr(opts.placeholder || '') + '"' + (opts.attrs || '') + ' />' +
        (opts.hint ? '<p class="field__hint">' + esc(opts.hint) + '</p>' : '') +
        (opts.error ? '<p class="field__error">' + esc(opts.error) + '</p>' : '') +
      '</div>';
    }

    const detailRows = (D.details || []).map(function (row) {
      const ov = state.details[state.lang] ? state.details[state.lang][row.id] : undefined;
      return '<div class="detail-row">' +
        '<label for="detail-' + row.id + '">' + esc(row.label) + '</label>' +
        '<input id="detail-' + row.id + '" type="text" autocomplete="off" data-detail="' + escAttr(row.id) + '" value="' + escAttr(ov !== undefined ? ov : '') + '" placeholder="' + escAttr(row.value) + '" />' +
      '</div>';
    }).join('');

    el.innerHTML =
      '<div class="drawer__head">' +
        '<div>' +
          '<p class="drawer__eyebrow">' + esc(t('personalize')) + '</p>' +
          '<h2 class="drawer__title" id="personalizeTitle">' + esc(t('personalizeTitle')) + '</h2>' +
          '<p class="drawer__intro">' + esc(t('personalizeIntro')) + '</p>' +
        '</div>' +
        '<button type="button" class="drawer__close" data-action="close-drawer" aria-label="' + escAttr(t('close')) + '"><svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg></button>' +
      '</div>' +
      '<div class="drawer__body">' +
        '<div class="form-section">' +
          '<h3 class="form-section__title">' + esc(t('sectionTwo')) + '</h3>' +
          '<div class="form-grid">' +
            field({ id: 'setHerName', key: 'herName', label: t('herName'), placeholder: t('herNamePh'), hint: t('herNameHint'), full: true }) +
            field({ id: 'setHisName', key: 'hisName', label: t('hisName'), placeholder: t('hisNamePh'), hint: t('hisNameHint'), full: true }) +
            field({ id: 'setHerCity', key: 'herCity', label: t('herCity'), placeholder: t('herCityPh') }) +
            field({ id: 'setHisCity', key: 'hisCity', label: t('hisCity'), placeholder: t('hisCityPh') }) +
            field({ id: 'setStartDate', key: 'startDate', type: 'date', label: t('startDate'), hint: t('startDateHint'), full: true, error: t('startDateError') }) +
            tzField('her') +
            tzField('his') +
          '</div>' +
        '</div>' +
        '<div class="form-section">' +
          '<h3 class="form-section__title">' + esc(t('sectionDetails')) + '</h3>' +
          '<p class="form-section__hint">' + esc(t('sectionDetailsHint')) + '</p>' +
          '<div class="detail-rows">' + detailRows + '</div>' +
        '</div>' +
        '<div class="form-section">' +
          '<h3 class="form-section__title">' + esc(t('sectionWords')) + '</h3>' +
          '<div class="words-box">' +
            '<p>' + esc(t('sectionWordsText')) + '</p>' +
            '<div class="words-box__row">' +
              '<button type="button" class="btn-outline' + (state.editing ? ' is-on' : '') + '" data-action="edit-toggle"><svg class="icon" style="width:14px;height:14px" aria-hidden="true"><use href="#i-pen"></use></svg>' + esc(state.editing ? t('doneEditing') : t('editPages')) + '</button>' +
              '<button type="button" class="btn-outline btn-outline--danger" data-action="restore-words"><svg class="icon" style="width:14px;height:14px" aria-hidden="true"><use href="#i-reset"></use></svg>' + esc(t('restoreWords')) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="form-section">' +
          '<h3 class="form-section__title">' + esc(t('languageLabel')) + '</h3>' +
          '<div class="lang-choice" role="group" aria-label="' + escAttr(t('languageLabel')) + '">' +
            '<button type="button" data-set-lang="en" class="' + (ur ? '' : 'is-active') + '" aria-pressed="' + (!ur) + '">English</button>' +
            '<button type="button" data-set-lang="ur" lang="ur" class="' + (ur ? 'is-active' : '') + '" aria-pressed="' + ur + '">اردو</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="drawer__foot">' +
        '<div class="foot-row">' +
          '<span class="foot-note"><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>' + esc(t('autoSave')) + '</span>' +
          '<button type="button" class="btn-solid" data-action="close-drawer">' + esc(t('done')) + '</button>' +
        '</div>' +
        '<button type="button" class="btn-outline btn-outline--danger" data-action="reset-all" style="width:100%">' + esc(t('resetAll')) + '</button>' +
      '</div>';
    resetDrawerScroll('#personalizeDrawer');
  }

  /* ══════════════════ SEALED ENVELOPES · LETTER MODAL ══════════════════ */
  function openLetter(id) {
    const D = cur();
    const env = (D.envelopes || []).filter(function (e) { return e.id === id; })[0];
    if (!env) return;
    if (state.editing) { commitActiveEdit(); setEditing(false); }
    closeDrawers(false);
    lastFocus = document.activeElement;
    if (state.opened.indexOf(id) === -1) {
      state.opened.push(id);
      saveNow();
      const btn = $('#book [data-action="envelope"][data-id="' + id + '"]');
      if (btn) {
        btn.classList.add('is-opened');
        btn.setAttribute('aria-label', envAria(env, true));
      }
      const prog = $('#envProgress');
      const openedCount = (D.envelopes || []).filter(function (e) { return state.opened.indexOf(e.id) !== -1; }).length;
      if (prog) prog.innerHTML = envProgressHtml(openedCount, (D.envelopes || []).length);
    }
    const ur = state.lang === 'ur';
    const paras = (ur ? [] : [salutation()]).concat(env.body || []);
    const html =
      '<div class="letter-sheet' + (ur ? ' is-ur' : '') + '"' + (ur ? ' dir="rtl"' : '') + '>' +
        '<div class="letter-sheet__band">' +
          '<span class="letter-sheet__when"><svg class="icon" aria-hidden="true"><use href="#i-mail"></use></svg>' + esc(t('letterForYou')) + '</span>' +
          '<button type="button" class="letter-sheet__close" data-action="close-letter" aria-label="' + escAttr(t('close')) + '"><svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg></button>' +
        '</div>' +
        '<div class="letter-sheet__body">' +
          '<h2 class="letter-sheet__title" id="letterTitle">' + esc(env.title) + '</h2>' +
          '<div class="letter">' + paras.map(function (p) { return '<p>' + esc(withHer(p)) + '</p>'; }).join('') + '</div>' +
          signatureHtml('letter-sheet__sign') +
        '</div>' +
      '</div>';
    const modal = $('#letterModal');
    modal.innerHTML = html;
    modal.hidden = false;
    activeModal = id;
    document.body.classList.add('has-modal');
    setTimeout(function () {
      const c = $('.letter-sheet__close', modal);
      if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
    }, 80);
  }
  function closeLetter(silent) {
    if (!activeModal) return;
    activeModal = null;
    const modal = $('#letterModal');
    modal.hidden = true;
    modal.innerHTML = '';
    if (!activeDrawer) {
      const sc = $('#scrim'); if (sc) sc.hidden = true;
      document.body.classList.remove('has-modal');
    }
    if (!silent) restoreFocus();
  }

  /* ══════════════════ TOAST ══════════════════ */
  function showToast(msg, dur) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast is-visible' + (state.lang === 'ur' ? ' is-ur' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, dur || 2600);
  }
  function updateToastLang() {
    const el = $('#toast');
    if (el) el.classList.toggle('is-ur', state.lang === 'ur');
  }

  /* ══════════════════ INLINE EDITING ══════════════════ */
  function setEditing(on) {
    const next = !!on;
    if (state.editing === next) return;
    if (state.editing) commitActiveEdit();
    state.editing = next;
    document.body.classList.toggle('is-editing', state.editing);
    renderBook(null);
    renderEditBar();
  }
  function restoreWords() {
    if (!window.confirm(t('restoreConfirm'))) return;
    commitActiveEdit();
    state.edits = { en: {}, ur: {} };
    saveNow();
    renderBook(null);
    renderEditBar();
    if (activeDrawer === 'personalize') renderPersonalizeDrawer();
    showToast(t('restoredWords'));
  }
  function resetAll() {
    if (!window.confirm(t('resetConfirm'))) return;
    const keepLang = state.lang;
    clearSaved();
    if (SoundEngine.active) SoundEngine.stop();
    state = freshState();
    state.lang = keepLang;
    state.editing = false;
    document.body.classList.remove('is-editing');
    closeDrawers(true);
    closeLetter(true);
    document.documentElement.lang = keepLang;
    document.documentElement.setAttribute('data-lang', keepLang);
    renderCover();
    if (!coverVisible) {
      state.spread = 0;
      state.started = true;
      saveNow();
      renderTopbar();
      renderBook(null);
      renderControls();
      renderEditBar();
    } else {
      renderEditBar();
    }
    try { window.scrollTo(0, 0); } catch (e) {}
    showToast(t('resetDone'));
  }

  /* ══════════════════ GENERATIVE LULLABY (Web Audio) ══════════════════ */
  const SoundEngine = {
    active: false, ctx: null, master: null, input: null, timer: null, step: 0,
    start: function () {
      if (this.active) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        if (!this.ctx) this.ctx = new AC();
        const ctx = this.ctx;
        if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
        const master = ctx.createGain();
        master.gain.value = 0.0001;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass'; lp.frequency.value = 2300; lp.Q.value = 0.35;
        const delay = ctx.createDelay(2.2); delay.delayTime.value = 0.47;
        const fb = ctx.createGain(); fb.gain.value = 0.34;
        const wet = ctx.createGain(); wet.gain.value = 0.32;
        lp.connect(master);
        lp.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master);
        master.connect(ctx.destination);
        this.master = master;
        this.input = lp;
        master.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 3.0);
        this.active = true;
        this.step = 0;
        this.bar();
        const self = this;
        this.timer = setInterval(function () { self.bar(); }, 7400);
      } catch (e) {
        this.active = false;
      }
    },
    stop: function () {
      if (!this.active) return;
      this.active = false;
      clearInterval(this.timer);
      this.timer = null;
      try {
        const ctx = this.ctx, m = this.master, now = ctx.currentTime;
        if (m.gain.cancelAndHoldAtTime) m.gain.cancelAndHoldAtTime(now);
        else m.gain.cancelScheduledValues(now);
        m.gain.linearRampToValueAtTime(0.0001, now + 1.0);
        setTimeout(function () { try { m.disconnect(); } catch (e) {} }, 1400);
      } catch (e) {}
    },
    pad: function (freqHz, at, dur, level) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = freqHz;
      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.value = freqHz * 1.003;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(level, at + 2.9);
      g.gain.setValueAtTime(level, at + Math.max(3.2, dur - 3.0));
      g.gain.linearRampToValueAtTime(0.0001, at + dur);
      const g2 = ctx.createGain(); g2.gain.value = 0.3;
      osc.connect(g);
      osc2.connect(g2); g2.connect(g);
      g.connect(this.input);
      osc.start(at); osc2.start(at);
      osc.stop(at + dur + 0.15); osc2.stop(at + dur + 0.15);
    },
    bell: function (freqHz, at, level) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freqHz;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(level, at + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 3.6);
      osc.connect(g); g.connect(this.input);
      osc.start(at); osc.stop(at + 3.8);
    },
    bar: function () {
      if (!this.active || !this.ctx) return;
      const ctx = this.ctx;
      const midi = function (m) { return 440 * Math.pow(2, (m - 69) / 12); };
      // Bm7 · G · D · A — warm, resolved, a little hopeful
      const chords = [
        [47, 54, 57, 62],
        [43, 50, 55, 59, 62],
        [50, 57, 62, 66],
        [45, 52, 57, 61]
      ];
      const melody = [69, 71, 74, 76, 78, 81, 83];
      const pick = function () { return melody[Math.floor(Math.random() * melody.length)]; };
      const t0 = ctx.currentTime + 0.06;
      const chord = chords[this.step % chords.length];
      this.step++;
      const self = this;
      chord.forEach(function (m, i) { self.pad(midi(m), t0 + i * 0.14, 7.4, 0.042); });
      this.bell(midi(pick()), t0 + 0.7 + Math.random() * 1.2, 0.05);
      if (Math.random() < 0.8) this.bell(midi(pick() + (Math.random() < 0.35 ? 12 : 0)), t0 + 2.7 + Math.random() * 2.0, 0.038);
      if (Math.random() < 0.55) this.bell(midi(pick()), t0 + 4.7 + Math.random() * 1.5, 0.032);
    }
  };
  function toggleSound() {
    if (SoundEngine.active) SoundEngine.stop(); else SoundEngine.start();
    renderTopbar();
    const btn = $('#topbar [data-action="sound"]');
    if (btn) { try { btn.focus({ preventScroll: true }); } catch (e) {} }
  }

  /* ══════════════════ PRINT / SAVE AS PDF ══════════════════ */
  function buildPrint() {
    const root = $('#printRoot');
    if (!root) return;
    const L = state.lang, ur = L === 'ur', D = cur();
    root.className = 'print-root' + (ur ? ' is-ur' : '');
    root.setAttribute('dir', ur ? 'rtl' : 'ltr');
    const start = startDateObj(), end = addDays(start, TOTAL_DAYS - 1);
    let html = '';
    // cover
    html += '<section class="print-cover">' +
      '<div class="print-cover__eyebrow">' + esc(t('coverEyebrow')) + '</div>' +
      '<div class="print-cover__for">' + esc(t('coverFor', { herDisplay: herDisplay() })) + '</div>' +
      '<h1 class="print-cover__title">' + esc(t('coverTitle1')) + ' ' + esc(t('coverTitle2')) + '</h1>' +
      '<div class="print-cover__sub">' + esc(t('coverSubtitle')) + '</div>' +
      '<div class="print-cover__meta">' + esc(t('dedicationMeta')) + '<br>' + esc(fmtFull(start, L) + ' – ' + fmtFull(end, L)) + '</div>' +
    '</section>';
    // dedication
    const ded = D.dedication;
    html += '<section class="print-section">' +
      '<div class="print-day__eyebrow">' + esc(ded.eyebrow) + '</div>' +
      '<h1 class="print-day__title">' + esc(t('dedicationFor', { herDisplay: herDisplay() })) + '</h1>' +
      '<p class="print-week__epi">' + esc(withHer(ded.epigraph)) + '</p>' +
      '<div class="print-day__letter" style="margin-top:7mm"><p>' + esc(salutation()) + '</p>' + (ded.note || []).slice(1).map(function (p) { return '<p>' + esc(withHer(p)) + '</p>'; }).join('') + '</div>' +
      '<div class="print-sign">' + esc(t('authorSign')) + '<span>' + esc(hisSig()) + '</span></div>' +
    '</section>';
    // weeks + days
    D.weeks.forEach(function (w) {
      html += '<section class="print-section"><div class="print-week">' +
        '<div class="print-week__roman">' + esc(weekPill(w)) + '</div>' +
        '<h2 class="print-week__title">' + stripTags(withHerHtml(w.titleHtml)) + '</h2>' +
        '<p class="print-week__epi">' + esc(withHer(w.epigraph)) + '</p>' +
        '<div class="print-week__note">' + esc(withHer(w.note)) + '</div>' +
        '<p class="print-week__epi" style="margin-top:8mm">' + esc(weekDateRange(w.id, L)) + '</p>' +
      '</div></section>';
      D.days.filter(function (d) { return d.week === w.id; }).forEach(function (d) {
        const letter = '<p>' + esc(salutation()) + '</p>' + (d.letter || []).map(function (p) { return '<p>' + esc(withHer(p)) + '</p>'; }).join('');
        html += '<section class="print-section">' +
          '<div class="print-day__head">' +
            '<div class="print-day__eyebrow">' + esc(t('dayLabel', { n: d.day })) + '</div>' +
            '<h2 class="print-day__title">' + esc(withHer(d.title)) + '</h2>' +
            '<div class="print-day__date">' + esc(fmtLong(dayDate(d.day), L)) + '</div>' +
          '</div>' +
          '<div class="print-day__remember"><div class="print-day__label">' + esc(t('rememberedLabel')) + '</div><p>' + esc(withHer(d.remembered)) + '</p></div>' +
          '<div class="print-day__letter">' + letter + '</div>' +
          '<p class="print-day__ps"><strong>' + esc(t('psLabel')) + '</strong>' + esc(withHer(d.ps)) + '</p>' +
          '<div class="print-day__sought"><strong>' + esc(t('soughtLabel')) + '</strong> ' + esc(withHer(d.sought)) + '</div>' +
          (/Yours, from here|تمہارا، یہیں سے/.test((d.letter || [])[(d.letter || []).length - 1] || '') ? '' : '<div class="print-sign">' + esc(t('authorSign')) + '<span>' + esc(hisSig()) + '</span></div>') +
        '</section>';
      });
    });
    // envelopes
    html += '<section class="print-section"><div class="print-week"><div class="print-week__roman" style="font-size:18pt; letter-spacing:.02em">' + esc(t('printEnvelopes')) + '</div></div>';
    (D.envelopes || []).forEach(function (env) {
      const body = env.body || [];
      const paras = (String(body[0] || '').indexOf('{her}') === -1 ? [salutation()] : []).concat(body);
      html += '<div style="page-break-inside: avoid; margin-bottom: 7mm">' +
        '<div class="print-env__when">' + esc(t('openWhen')) + ' · ' + esc(env.when) + '</div>' +
        '<h3 class="print-env__title">' + esc(env.title) + '</h3>' +
        '<div class="print-day__letter">' + paras.map(function (p) { return '<p>' + esc(withHer(p)) + '</p>'; }).join('') + '</div>' +
        '<div class="print-sign">' + esc(t('authorSign')) + '<span>' + esc(hisSig()) + '</span></div>' +
      '</div>';
    });
    html += '</section>';
    // things I know by heart
    const det = (D.details || []).map(function (row) {
      return '<p style="margin:0 0 3.4mm"><strong style="font-family: Jost, sans-serif; font-size:8pt; letter-spacing:.12em; text-transform:uppercase; color:#7a2e35">' + esc(row.label) + ':</strong> ' + esc(detailValue(D, row.id)) + '</p>';
    }).join('');
    html += '<section class="print-section">' +
      '<div class="print-day__eyebrow">' + esc(D.finale.listEyebrow) + '</div>' +
      '<h2 class="print-day__title">' + stripTags(D.finale.listTitleHtml) + '</h2>' +
      '<div style="margin-top:6mm">' + det + '</div>' +
      '<p class="print-week__epi" style="margin-top:9mm">' + esc(D.finale.closing) + '</p>' +
      '<div class="print-sign">' + esc(t('authorSign')) + '<span>' + esc(hisSig()) + '</span></div>' +
    '</section>';
    root.innerHTML = html;
  }
  function printDiary() {
    buildPrint();
    try { window.print(); } catch (e) {}
  }

  /* ══════════════════ LIVE SETTINGS UPDATES ══════════════════ */
  function refreshLive() {
    renderCover();
    renderTopbar();
    if (!coverVisible) renderBook(null);
  }
  function validISODate(v) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v || ''));
    if (!m) return false;
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    return d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3];
  }

  /* ══════════════════ EVENTS ══════════════════ */
  document.addEventListener('click', function (e) {
    const target = e.target && e.target.closest ? e.target : null;
    if (!target) return;
    const langBtn = target.closest('[data-set-lang]');
    if (langBtn) { setLang(langBtn.getAttribute('data-set-lang')); return; }
    const act = target.closest('[data-action]');
    if (!act) return;
    const action = act.getAttribute('data-action');
    switch (action) {
      case 'open': openDiary(false); break;
      case 'restart': openDiary(true); break;
      case 'next': nextSpread(); break;
      case 'prev': prevSpread(); break;
      case 'goto-spread': goToSpread(parseInt(act.getAttribute('data-index'), 10)); break;
      case 'goto-week': goToSpread(SPREAD_INDEX['week' + act.getAttribute('data-week')]); break;
      case 'goto-day': goToSpread(SPREAD_INDEX['day' + act.getAttribute('data-day')]); break;
      case 'cover': backToCover(); break;
      case 'contents': openDrawer('contents'); break;
      case 'personalize': openDrawer('personalize'); break;
      case 'close-drawer': closeDrawers(false); break;
      case 'close-letter': closeLetter(false); break;
      case 'sound': toggleSound(); break;
      case 'envelope': openLetter(act.getAttribute('data-id')); break;
      case 'edit-toggle': closeDrawers(false); setEditing(true); break;
      case 'edit-done': setEditing(false); break;
      case 'restore-words': restoreWords(); break;
      case 'reset-all': resetAll(); break;
      case 'print': printDiary(); break;
      default: break;
    }
  });

  // Scrim & modal backdrop
  const scrimEl = $('#scrim');
  if (scrimEl) scrimEl.addEventListener('click', function () {
    if (activeModal) closeLetter(false);
    closeDrawers(false);
  });
  const letterModalEl = $('#letterModal');
  if (letterModalEl) letterModalEl.addEventListener('click', function (e) {
    if (e.target === letterModalEl) closeLetter(false);
  });

  // Inputs: personalize fields, detail rows, inline edits
  document.addEventListener('input', function (e) {
    const tgt = e.target;
    if (!tgt || !tgt.getAttribute) return;
    if (tgt.closest && tgt.closest('#personalizeDrawer')) {
      const detId = tgt.getAttribute('data-detail');
      if (detId) {
        const L = state.lang;
        const val = tgt.value;
        if (val.trim() === '') delete state.details[L][detId];
        else state.details[L][detId] = val;
        saveSoon();
        if (!coverVisible) renderBook(null);
        renderCover();
        return;
      }
      const setting = tgt.getAttribute('data-setting');
      if (setting && setting !== 'startDate') {
        state.settings[setting] = tgt.value;
        saveSoon();
        refreshLive();
        return;
      }
      return;
    }
    const ed = tgt.closest ? tgt.closest('#book [data-edit]') : null;
    if (ed) commitEdit(ed);
  });

  // contenteditable edits also commit on blur (delegated focusout)
  document.addEventListener('focusout', function (e) {
    const tgt = e.target;
    if (tgt && tgt.closest) {
      const ed = tgt.closest('#book [data-edit]');
      if (ed) {
        commitEdit(ed);
        // If the writer cleared the field entirely, the override is dropped:
        // put the original words back right away so no page is left blank.
        const left = norm(ed.getAttribute('data-rich') === '1' ? stripTags(ed.innerHTML) : (ed.innerText || ed.textContent || ''));
        if (!left) {
          const orig = originalFor(ed.getAttribute('data-edit'));
          if (ed.getAttribute('data-rich') === '1') ed.innerHTML = orig.html || esc(orig.text);
          else ed.textContent = orig.text;
        }
      }
    }
  });

  // Selects & date
  document.addEventListener('change', function (e) {
    const tgt = e.target;
    if (!tgt || !tgt.closest || !tgt.closest('#personalizeDrawer')) return;
    const setting = tgt.getAttribute('data-setting');
    if (setting === 'startDate') {
      const field = tgt.closest('.field');
      if (validISODate(tgt.value)) {
        state.settings.startDate = tgt.value;
        if (field) field.classList.remove('has-error');
        saveNow();
        refreshLive();
      } else if (field) {
        field.classList.add('has-error');
      }
      return;
    }
    if (setting === 'herTz' || setting === 'hisTz') {
      state.settings[setting] = tgt.value;
      saveNow();
      refreshLive();
    }
  });

  // Keyboard: Esc, Tab trap, arrows
  function trapFocus(e, root) {
    if (!root) return;
    const f = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', root)
      .filter(function (el) { return !el.hasAttribute('hidden') && el.getClientRects().length > 0; });
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !root.contains(document.activeElement))) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !root.contains(document.activeElement))) {
      e.preventDefault(); first.focus();
    }
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (activeModal) { e.preventDefault(); closeLetter(false); return; }
      if (activeDrawer) { e.preventDefault(); closeDrawers(false); return; }
      if (state.editing) { e.preventDefault(); setEditing(false); return; }
      return;
    }
    if (e.key === 'Tab') {
      if (activeModal) { trapFocus(e, $('#letterModal')); return; }
      if (activeDrawer) { trapFocus(e, activeDrawer === 'contents' ? $('#contentsDrawer') : $('#personalizeDrawer')); return; }
      return;
    }
    if (activeModal || activeDrawer || coverVisible) return;
    const tgt = e.target;
    const tag = tgt && tgt.tagName ? tgt.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'select' || tag === 'textarea' || (tgt && tgt.isContentEditable)) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const rtl = state.lang === 'ur';
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (rtl) prevSpread(); else nextSpread();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (rtl) nextSpread(); else prevSpread();
    } else if (e.key === ' ' && tag === 'body') {
      e.preventDefault();
      if (e.shiftKey) prevSpread(); else nextSpread();
    }
  });

  // Enter inside single-line contenteditable titles finishes the edit (blur)
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    const el = e.target && e.target.closest ? e.target.closest('#book [data-edit]') : null;
    if (!el) return;
    if (el.getAttribute('data-rich') === '1' || /-(title|remember|ps|sought|eyebrow|note-t|epigraph|for)$/.test(el.getAttribute('data-edit') || '')) {
      e.preventDefault();
      try { el.blur(); } catch (err) {}
    }
  });

  // Touch swipe
  let touchStart = null;
  const stageEl = $('.stage');
  if (stageEl) {
    stageEl.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1 || state.editing || activeModal || activeDrawer) { touchStart = null; return; }
      const t = e.target;
      if (t && t.closest && t.closest('input, select, textarea, [contenteditable="true"]')) { touchStart = null; return; }
      touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }, { passive: true });
    stageEl.addEventListener('touchend', function (e) {
      if (!touchStart) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStart.x, dy = t.clientY - touchStart.y;
      touchStart = null;
      if (e.target && e.target.closest && e.target.closest('.week-toc__item')) return;
      if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      const rtl = state.lang === 'ur';
      const forward = rtl ? dx > 0 : dx < 0;
      if (forward) nextSpread(); else prevSpread();
    }, { passive: true });
  }

  window.addEventListener('beforeprint', buildPrint);

  /* ══════════════════ INIT ══════════════════ */
  function init() {
    document.documentElement.lang = state.lang;
    document.documentElement.setAttribute('data-lang', state.lang);
    renderCover();
    renderTopbar();
    renderBook(null);
    renderControls();
    renderEditBar();
    updateClocks();
    setInterval(updateClocks, 15000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
