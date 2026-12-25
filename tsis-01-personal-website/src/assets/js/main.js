/*
  main.js
  1. Mobile menu: below 768px the section links sit behind the menu button.
  2. Contact form: validates on submit, shows errors in the current language next to each field,
     and turns valid input into a mailto: link for the visitor's own email app. Nothing is stored or sent.
  3. Sections fade in when they scroll into view. Off with prefers-reduced-motion and without JavaScript.
*/
(function () {
  'use strict';

  // JavaScript works, so the CSS fallbacks for visitors without it are no longer needed.
  document.documentElement.classList.remove('no-js');

  trackHeaderHeight();
  initMenu();
  initContactForm();
  initReveal();

  /* ---------- Sticky header height ---------- */
  // Long link names (for example in Russian) can wrap the header onto more lines. Anchor jumps and
  // keyboard focus use --header-offset to stop below the header, so keep it equal to the real height.
  function trackHeaderHeight() {
    const header = document.querySelector('.site-header');
    if (!header || !('ResizeObserver' in window)) {
      return;
    }
    new ResizeObserver(function () {
      document.documentElement.style.setProperty('--header-offset', header.offsetHeight + 'px');
    }).observe(header);
  }

  /* ---------- 1. Mobile menu ---------- */
  function initMenu() {
    const header = document.querySelector('.site-header');
    const button = document.querySelector('[data-testid="menu"]');
    const nav = button ? document.getElementById(button.getAttribute('aria-controls')) : null;
    if (!header || !button || !nav) {
      return;
    }

    // Same breakpoint as in style.css (48em = 768px).
    const wideScreen = window.matchMedia('(min-width: 48em)');

    function isOpen() {
      return button.getAttribute('aria-expanded') === 'true';
    }

    function setOpen(open) {
      button.setAttribute('aria-expanded', String(open));
      header.classList.toggle('is-menu-open', open);
    }

    button.addEventListener('click', function () {
      setOpen(!isOpen());
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        button.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (isOpen() && !header.contains(event.target)) {
        setOpen(false);
      }
    });

    // Tabbing out of the header closes the menu, so it never covers the content that has focus.
    header.addEventListener('focusout', function (event) {
      if (isOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) {
        setOpen(false);
      }
    });

    wideScreen.addEventListener('change', function (event) {
      if (event.matches) {
        setOpen(false);
      }
    });
  }

  /* ---------- 2. Contact form ---------- */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) {
      return;
    }

    // Something@something.something, without spaces. The email app does the final check.
    const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

    const fields = [
      { input: document.getElementById('cf-name'), check: requiredOnly },
      { input: document.getElementById('cf-email'), check: checkEmail },
      { input: document.getElementById('cf-message'), check: requiredOnly }
    ].filter(function (field) {
      return field.input;
    });

    const openedNotice = form.querySelector('[data-form-opened]');

    function requiredOnly(value) {
      return value ? null : 'required';
    }

    function checkEmail(value) {
      if (!value) {
        return 'required';
      }
      return EMAIL_PATTERN.test(value) ? null : 'invalid';
    }

    // Shows the message for `code` ("required", "invalid") or clears the field when code is null.
    // The messages are in the HTML with data-i18n, so they also change when the language changes.
    function setFieldError(input, code) {
      const box = document.getElementById(input.id + '-error');
      if (!box) {
        return;
      }
      if (code) {
        box.querySelectorAll('[data-error]').forEach(function (message) {
          message.hidden = message.getAttribute('data-error') !== code;
        });
        box.hidden = false;
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', box.id);
      } else {
        box.hidden = true;
        input.removeAttribute('aria-invalid');
        input.removeAttribute('aria-describedby');
      }
    }

    function validate(field) {
      const code = field.check(field.input.value.trim());
      setFieldError(field.input, code);
      return code === null;
    }

    // After a failed submit, update a field's message while the visitor corrects it.
    fields.forEach(function (field) {
      field.input.addEventListener('input', function () {
        if (field.input.getAttribute('aria-invalid') === 'true') {
          validate(field);
        }
      });
    });

    function openEmailApp() {
      const name = document.getElementById('cf-name').value.trim();
      const email = document.getElementById('cf-email').value.trim();
      const message = document.getElementById('cf-message').value.trim();
      const subject = (form.getAttribute('data-subject') || 'Message from the website') + ': ' + name;
      // RFC 6068: line breaks in a mailto body are written as CRLF.
      const body = (message + '\n\n— ' + name + '\n' + email).replace(/\r?\n/g, '\r\n');

      const href = 'mailto:' + form.getAttribute('data-mailto') +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      // A temporary link, so the browser hands the address to the email app like a normal mailto link.
      const link = document.createElement('a');
      link.href = href;
      link.hidden = true;
      form.appendChild(link);
      link.click();
      link.remove();
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (openedNotice) {
        openedNotice.hidden = true;
      }

      let firstInvalid = null;
      fields.forEach(function (field) {
        if (!validate(field) && !firstInvalid) {
          firstInvalid = field.input;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      openEmailApp();
      if (openedNotice) {
        openedNotice.hidden = false;
      }
    });

    // The submit handler is in place, so the form can be shown (see .contact-form in style.css).
    form.classList.add('is-ready');
  }

  /* ---------- 3. Fade-in on scroll ---------- */
  function initReveal() {
    if (!('IntersectionObserver' in window)) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    // The first section is already on screen, so it is shown at once.
    const sections = document.querySelectorAll('.section:not(.intro)');
    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    // The CSS hides sections only while this class is set, so nothing is hidden if this code never runs.
    document.documentElement.classList.add('reveal');
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
