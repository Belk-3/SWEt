/*
  Language switching (KK / RU / EN).

  - Loads assets/i18n/<lang>.json with fetch and keeps loaded dictionaries in memory.
  - Puts each value into the element marked data-i18n="key", always with textContent.
  - Attributes: data-i18n-attr="aria-label:key" (several pairs separated by ";").
  - Updates <html lang>, <title>, <meta name="description"> and aria-pressed on the buttons.
  - If a dictionary cannot be loaded, the current texts stay and a short notice is shown.
*/
(function () {
  'use strict';

  const SUPPORTED = ['kk', 'ru', 'en'];
  const FALLBACK = 'en';

  // Resolve the folder relative to this script, so the path also works from pages in other folders.
  const DICT_BASE = new URL('../i18n/', document.currentScript.src);

  const cache = new Map();
  let current = SUPPORTED.includes(document.documentElement.lang) ? document.documentElement.lang : FALLBACK;
  let requested = null;

  async function loadDictionary(lang) {
    if (cache.has(lang)) {
      return cache.get(lang);
    }
    const response = await fetch(new URL(lang + '.json', DICT_BASE));
    if (!response.ok) {
      throw new Error('HTTP ' + response.status + ' for ' + lang + '.json');
    }
    const dict = await response.json();
    cache.set(lang, dict);
    return dict;
  }

  function applyDictionary(dict) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (typeof dict[key] === 'string') {
        el.textContent = dict[key];
      } else {
        console.warn('i18n: missing key "' + key + '"');
      }
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        const sep = pair.indexOf(':');
        if (sep < 1) {
          return;
        }
        const attr = pair.slice(0, sep).trim();
        const key = pair.slice(sep + 1).trim();
        if (typeof dict[key] === 'string') {
          el.setAttribute(attr, dict[key]);
        } else {
          console.warn('i18n: missing key "' + key + '"');
        }
      });
    });

    if (typeof dict['meta.title'] === 'string') {
      document.title = dict['meta.title'];
    }
    const description = document.querySelector('meta[name="description"]');
    if (description && typeof dict['meta.description'] === 'string') {
      description.setAttribute('content', dict['meta.description']);
    }
  }

  function markActiveButton(lang) {
    document.querySelectorAll('button[data-lang]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-lang') === lang));
    });
  }

  function showLoadNotice(visible) {
    const notice = document.querySelector('[data-load-notice]');
    if (notice) {
      notice.hidden = !visible;
    }
  }

  /**
   * Switch the page to `lang`. Resolves to true on success, false if the dictionary could not be used.
   * options.silent: do not show the notice on failure (used for the first, automatic load).
   */
  async function setLanguage(lang, options) {
    const silent = Boolean(options && options.silent);
    if (!SUPPORTED.includes(lang)) {
      lang = FALLBACK;
    }
    requested = lang;

    try {
      const dict = await loadDictionary(lang);
      if (requested !== lang) {
        return false; // the visitor clicked another language while this one was loading
      }
      applyDictionary(dict);
      document.documentElement.lang = lang;
      current = lang;
      markActiveButton(lang);
      showLoadNotice(false);
      return true;
    } catch (error) {
      console.error('i18n: could not load "' + lang + '"', error);
      if (requested === lang) {
        markActiveButton(current);
        if (!silent) {
          showLoadNotice(true);
        }
      }
      return false;
    }
  }

  // First language from the browser settings that the site supports, otherwise English.
  // Iteration 2 (B-06) adds the ?lang= parameter and the saved choice before this step.
  function pickInitialLanguage() {
    const preferred = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ''];
    for (const tag of preferred) {
      const base = String(tag).toLowerCase().split('-')[0];
      if (SUPPORTED.includes(base)) {
        return base;
      }
    }
    return FALLBACK;
  }

  function t(key) {
    const dict = cache.get(current);
    return dict && typeof dict[key] === 'string' ? dict[key] : key;
  }

  document.querySelectorAll('button[data-lang]').forEach(function (button) {
    button.addEventListener('click', function () {
      setLanguage(button.getAttribute('data-lang'));
    });
  });

  // Small API for main.js (for example, translated form messages in iteration 2).
  window.siteI18n = {
    setLanguage: setLanguage,
    t: t,
    get lang() {
      return current;
    }
  };

  const initial = pickInitialLanguage();
  // The English text is already in the HTML, so a failed first load needs no notice.
  setLanguage(initial, { silent: initial === FALLBACK });
})();
