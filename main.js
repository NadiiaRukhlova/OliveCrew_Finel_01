/* Olive Crew — prototype behaviour.
   Only the language switcher is functional. Everything else is visual:
   links and buttons keep their look but do nothing. */
(function () {
  'use strict';

  var STORAGE_KEY = 'olivecrew-lang';
  var DEFAULT_LANG = 'ua';
  var dict = window.OC_TRANSLATIONS || {};

  function getStoredLang() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      return dict[stored] ? stored : null;
    } catch (e) {
      return null; // storage may be blocked (private mode, file://)
    }
  }

  function storeLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* ignore */ }
  }

  function applyLang(lang) {
    var t = dict[lang];
    if (!t) return;

    document.documentElement.lang = lang === 'ua' ? 'uk' : 'en';

    // Text content
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) el.textContent = t[key];
    });

    // ARIA labels
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (t[key] !== undefined) el.setAttribute('aria-label', t[key]);
    });

    // Language buttons state
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function setLang(lang) {
    if (!dict[lang]) return;
    applyLang(lang);
    storeLang(lang);
  }

  function init() {
    // Language switcher — the only functional control.
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.getAttribute('data-lang'));
      });
    });

    // Prototype links and buttons: no navigation, no scrolling.
    document.querySelectorAll('[data-noop]').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); });
    });

    // Visual-only forms: never submit.
    document.querySelectorAll('form').forEach(function (form) {
      form.addEventListener('submit', function (e) { e.preventDefault(); });
    });

    setLang(getStoredLang() || DEFAULT_LANG);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
