/*
  Mobile menu: on screens narrower than 768px the section links sit behind the menu button.
  - The button toggles aria-expanded and the open state of the header.
  - Choosing a link, pressing Escape or clicking outside the header closes the menu.
*/
(function () {
  'use strict';

  // JavaScript works, so the CSS fallback for visitors without it is no longer needed.
  document.documentElement.classList.remove('no-js');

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

  wideScreen.addEventListener('change', function (event) {
    if (event.matches) {
      setOpen(false);
    }
  });
})();
