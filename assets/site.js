'use strict';
const setYear = () => document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = String(new Date().getFullYear());
});
setYear();
if (location.protocol !== 'file:') {
  for (const [id, file] of [['site-header', 'header.html'], ['site-footer', 'footer.html']]) {
    fetch(file, { cache: "no-cache" }).then(response => {
      if (!response.ok) throw new Error('Unable to load fragment');
      return response.text();
    }).then(html => {
      const element = document.getElementById(id);
      if (element) element.innerHTML = html;
      setYear();
    }).catch(() => { /* Retain accessible static fallback. */ });
  }
}
