'use strict';

document.addEventListener('DOMContentLoaded', function () {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    const close = function () {
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', function () {
      const open = !document.body.classList.contains('nav-open');
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', close);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') close();
    });
  }

  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    const buttons = group.querySelectorAll('[data-tab]');
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        buttons.forEach(function (other) {
          const selected = other === button;
          other.setAttribute('aria-selected', String(selected));
          const panel = document.getElementById(other.getAttribute('data-tab'));
          if (panel) panel.hidden = !selected;
        });
      });
    });
  });

  document.querySelectorAll('[data-wa-form]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const number = form.getAttribute('data-wa-number') || '';
      const lines = [];
      form.querySelectorAll('input, select, textarea').forEach(function (field) {
        const label = field.name || 'Detail';
        const value = (field.value || '').trim();
        if (value) lines.push(label + ': ' + value);
      });
      if (!lines.length) return;
      const message = 'Hello Arcbridge School,\n\n' + lines.join('\n');
      const status = form.querySelector('.form-status');
      if (status) status.textContent = 'Opening WhatsApp with your message ready to send…';
      window.open('https://wa.me/' + number + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
    });
  });
});
