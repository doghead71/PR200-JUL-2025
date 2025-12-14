console.log("✅ main.js loaded");

document.addEventListener('DOMContentLoaded', function () {
  
  const year = new Date().getFullYear();
  document.querySelectorAll('#year, #year-2, #year-3, #year-4, #year-5, #year-6').forEach(el => {
    if (el) el.textContent = year;
  });

  const btn = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', (!expanded).toString());
      nav.classList.toggle('open');
    });
  }

  function simpleValidate(form) {
    form.addEventListener('submit', function (e) {
      const required = form.querySelectorAll('[required]');
      let ok = true;
      required.forEach(function (input) {
        if (!input.value.trim()) ok = false;
      });
      if (!ok) {
        e.preventDefault();
        alert('Please fill in all required fields.');
      }
    });
  }

  const contactForm = document.getElementById('contact-form');
  const quoteForm = document.getElementById('quote-form');
  if (contactForm) simpleValidate(contactForm);
  if (quoteForm) simpleValidate(quoteForm);
});

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("navtoggle");
  const nav = document.getElementById("main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });
  }
});