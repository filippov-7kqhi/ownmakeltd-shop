(function () {
  'use strict';

  // Mobile menu
  var toggle = document.getElementById('menu-toggle');
  var menu = document.getElementById('mobile-menu');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('[data-label]').textContent = open ? 'Close' : 'Menu';
    menu.classList.toggle('hidden', !open);
  }

  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });

  // Privacy and terms dialogs (Esc is handled by the browser)
  document.querySelectorAll('[data-dialog]').forEach(function (button) {
    button.addEventListener('click', function () {
      var dialog = document.getElementById(button.getAttribute('data-dialog'));
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  });

  document.querySelectorAll('dialog').forEach(function (dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
    });
  });

  // Copy the postal address. The button only appears where the browser supports it.
  var copyButton = document.getElementById('copy-address');
  var copyStatus = document.getElementById('copy-status');

  if (navigator.clipboard && window.isSecureContext) {
    copyButton.hidden = false;
    copyButton.addEventListener('click', function () {
      var address = 'OWN MAKE LTD\n922a Uxbridge Road\nHayes\nMiddlesex\nUB4 0RW';
      navigator.clipboard.writeText(address).then(function () {
        copyStatus.textContent = 'Address copied.';
      }, function () {
        copyStatus.textContent = 'The address could not be copied. Please select it and copy it by hand.';
      });
    });
  }

  document.getElementById('year').textContent = String(new Date().getFullYear());
})();
