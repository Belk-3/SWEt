/*
  Language switching (KK / RU / EN).

  - Loads assets/i18n/<lang>.json with fetch and keeps loaded dictionaries in memory.
  - Puts each value into the element marked data-i18n="key", always with textContent
    (this includes <title>).
  - Attributes: data-i18n-attr="attr:key" (several pairs separated by ";"),
    for example the meta description, aria-label or a data-* attribute.
  - Sets <html lang> and aria-pressed on the language buttons.
  - Starting language: ?lang= in the URL, then the saved choice (localStorage "lang"),
    then the browser language, otherwise English.
  - A language the visitor selects is saved in localStorage under the key "lang". Nothing else is stored.
  - If a dictionary cannot be loaded, the current texts stay and a short notice is shown.
*/
(function () {
  'use strict';

  const SUPPORTED = ['kk', 'ru', 'en'];
  const FALLBACK = 'en';
  const STORAGE_KEY = 'lang';
  const URL_PARAM = 'lang';

  // Resolve the folder relative to this script, so the path also works from 404.html at any URL.
  const DICT_BASE = new URL('../i18n/', document.currentScript.src);

  const cache = new Map();
  let current = normalize(document.documentElement.lang) || FALLBACK;
  let requested = null;

  function normalize(value) {
    const lang = String(value || '').trim().toLowerCase();
    return SUPPORTED.includes(lang) ? lang : null;
  }

  // localStorage can be blocked (privacy settings, some embedded views); the site then simply forgets.
  function readSavedLanguage() {
    try {
      return normalize(window.localStorage.getItem(STORAGE_KEY));
    } catch (error) {
      return null;
    }
  }

  function saveLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      // Storage is not available: the choice is not remembered, everything else still works.
    }
  }

  function readUrlLanguage() {
    return normalize(new URLSearchParams(window.location.search).get(URL_PARAM));
  }

  // If the page was opened with ?lang=, keep that parameter in step with the visitor's choice,
  // so a reload or a copied link does not switch back to the old language.
  function syncUrlLanguage(lang) {
    const url = new URL(window.location.href);
    if (url.searchParams.has(URL_PARAM) && url.searchParams.get(URL_PARAM) !== lang) {
      url.searchParams.set(URL_PARAM, lang);
      window.history.replaceState(window.history.state, '', url);
    }
  }

  function readBrowserLanguage() {
    const preferred = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ''];
    for (const tag of preferred) {
      const lang = normalize(String(tag).split('-')[0]);
      if (lang) {
        return lang;
      }
    }
    return null;
  }

  function pickInitialLanguage() {
    return readUrlLanguage() || readSavedLanguage() || readBrowserLanguage() || FALLBACK;
  }

  async function loadDictionary(lang) {
    if (cache.has(lang)) {
      return cache.get(lang);
    }
    const response = await fetch(new URL(lang + '.json', DICT_BASE));
    if (!response.ok) {
      throw new Error('HTTP ' + response.status + ' for ' + lang + '.json');
    }
    const text = await response.text();
    let dict;
    try {
      dict = JSON.parse(text);
    } catch (parseError) {
      // InfinityFree answers a request without a valid __test cookie with its security check page
      // (HTML, status 200, loads /aes.js). fetch() cannot run that page's script, so the cookie is
      // not renewed. Only that case is marked notJson, which allows the recovery reload below;
      // a broken dictionary file is reported as a normal error without a reload.
      const type = response.headers.get('content-type') || '';
      if (type.includes('text/html') || text.includes('/aes.js')) {
        const error = new Error(lang + '.json is the hosting security check page, not JSON');
        error.notJson = true;
        throw error;
      }
      throw new Error(lang + '.json is not valid JSON: ' + parseError.message);
    }
    cache.set(lang, dict);
    return dict;
  }

  /*
    Recovery from the hosting security check: reload the page once, so the check runs in the
    browser and sets a fresh cookie. The loop guard is the address itself, not storage:
    - the reload adds ?i18n-retry=1;
    - InfinityFree's check redirects back with ?i=1.
    If either parameter is already in the address, this page load has already been through
    a reload or the check, so the site does not reload again and shows the notice instead.
    Both parameters are removed from the address after a successful load.
  */
  const RETRY_PARAM = 'i18n-retry';
  const CHECK_PARAM = 'i';

  function alreadyRetried() {
    const params = new URLSearchParams(window.location.search);
    return params.has(RETRY_PARAM) || params.has(CHECK_PARAM);
  }

  function reloadForSecurityCheck(lang, remember) {
    if (alreadyRetried()) {
      return false;
    }
    if (remember) {
      saveLanguage(lang); // the visitor's choice, so the reloaded page opens in it
    }
    const url = new URL(window.location.href);
    if (url.searchParams.has(URL_PARAM)) {
      url.searchParams.set(URL_PARAM, lang);
    }
    url.searchParams.set(RETRY_PARAM, '1');
    window.location.replace(url);
    return true;
  }

  function clearRetryParams() {
    const url = new URL(window.location.href);
    if (url.searchParams.has(RETRY_PARAM) || url.searchParams.has(CHECK_PARAM)) {
      url.searchParams.delete(RETRY_PARAM);
      url.searchParams.delete(CHECK_PARAM);
      window.history.replaceState(window.history.state, '', url);
    }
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
   * options.remember: save the choice and update ?lang= (used when the visitor clicks a button).
   */
  async function setLanguage(lang, options) {
    const silent = Boolean(options && options.silent);
    const remember = Boolean(options && options.remember);
    lang = normalize(lang) || FALLBACK;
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
      clearRetryParams();
      if (remember) {
        saveLanguage(lang);
        syncUrlLanguage(lang);
      }
      return true;
    } catch (error) {
      console.error('i18n: could not load "' + lang + '"', error);
      if (requested === lang && error.notJson && reloadForSecurityCheck(lang, remember)) {
        return false; // the page is reloading; no notice
      }
      if (requested === lang) {
        markActiveButton(current);
        if (!silent) {
          showLoadNotice(true);
        }
      }
      return false;
    }
  }

  document.querySelectorAll('button[data-lang]').forEach(function (button) {
    button.addEventListener('click', function () {
      setLanguage(button.getAttribute('data-lang'), { remember: true });
    });
  });

  const initial = pickInitialLanguage();
  // The English text is already in the HTML, so a failed first load of English needs no notice.
  setLanguage(initial, { silent: initial === FALLBACK });
})();
