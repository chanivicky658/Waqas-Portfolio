/* ===== script.js (shared for all pages) ===== */

/* ----- AOS initialization ----- */
if (typeof AOS !== 'undefined') {
  AOS.init({ duration: 900, once: true, offset: 50 });
}

/* ----- Preloader: hide on window load ----- */
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  if (pre) {
    pre.classList.add('hidden');
    // fully remove from DOM after transition to free up z-index
    setTimeout(() => { if(pre && pre.parentNode) pre.parentNode.removeChild(pre); }, 600);
  }
});

/* ----- Theme toggle (supports multiple toggle buttons across pages) ----- */
(function themeHandler() {
  // apply stored preference
  try {
    const stored = localStorage.getItem('theme-dark');
    if (stored === '1') document.body.classList.add('dark-mode');
  } catch (e) { /* ignore storage errors */ }

  // attach to all theme-toggle buttons (many pages have same id; use querySelectorAll)
  const toggles = document.querySelectorAll('#theme-toggle');
  toggles.forEach(btn => {
    btn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');

      // update icon(s)
      toggles.forEach(t => {
        const icon = t.querySelector('i');
        if (!icon) return;
        if (document.body.classList.contains('dark-mode')) {
          icon.classList.remove('fa-moon'); icon.classList.add('fa-sun');
        } else {
          icon.classList.remove('fa-sun'); icon.classList.add('fa-moon');
        }
      });

      // save preference
      try {
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme-dark', isDark ? '1' : '0');
      } catch (e) {}
    });
  });

  // Sync icons state on load
  document.addEventListener('DOMContentLoaded', () => {
    const dark = document.body.classList.contains('dark-mode');
    toggles.forEach(t => {
      const icon = t.querySelector('i');
      if (!icon) return;
      icon.classList.remove('fa-moon','fa-sun');
      icon.classList.add(dark ? 'fa-sun' : 'fa-moon');
    });
  });
})();

/* ----- Optional: smooth focus for in-page links ----- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
