(() => {
  const STORAGE_KEY = 'ds-theme';
  const root = document.documentElement;
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function getActiveTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    return mediaQuery.matches ? 'dark' : 'light';
  }

  function applyTheme(theme, persist = false) {
    if (persist) {
      root.dataset.theme = theme;
      localStorage.setItem(STORAGE_KEY, theme);
    } else {
      delete root.dataset.theme;
    }
    syncUI(theme);
  }

  function syncUI(theme) {
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      const isDark = theme === 'dark';
      toggleBtn.textContent = isDark ? '☀️' : '🌙';
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  // Apply saved theme immediately if present
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.dataset.theme = savedTheme;
  }

  document.addEventListener('DOMContentLoaded', () => {
    syncUI(getActiveTheme());

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const next = getActiveTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(next, true);
      });
    }

    const resetBtn = document.getElementById('theme-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEY);
        applyTheme(getActiveTheme(), false);
      });
    }

    // Runtime CSS custom property demo (accent/primary switch)
    document.querySelectorAll('[data-primary-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const color = btn.getAttribute('data-primary-color');
        const hover = btn.getAttribute('data-primary-hover');
        if (color && hover) {
          root.style.setProperty('--color-primary', color);
          root.style.setProperty('--color-primary-hover', hover);
        }
      });
    });

    mediaQuery.addEventListener('change', () => {
      if (!localStorage.getItem(STORAGE_KEY)) {
        syncUI(getActiveTheme());
      }
    });
  });
})();
