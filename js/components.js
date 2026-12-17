(() => {
  // Isolated Shadow DOM component showing custom properties crossing boundaries
  class DsCallout extends HTMLElement {
    constructor() {
      super();
      const shadow = this.attachShadow({ mode: 'open' });
      shadow.innerHTML = `
        <style>
          :host {
            display: block;
          }
          .box {
            padding: var(--space-4, 1rem);
            border: 1px solid var(--color-border, #cbd5e1);
            border-radius: var(--radius-md, 0.375rem);
            background: var(--color-surface-alt, #f1f5f9);
            color: var(--color-text, #0f172a);
            font-family: var(--font-sans, sans-serif);
          }
          .title {
            font-weight: 600;
            margin: 0 0 0.25rem;
            font-size: var(--text-base, 1rem);
          }
          .text {
            margin: 0;
            font-size: var(--text-sm, 0.875rem);
            color: var(--color-text-muted, #475569);
          }
        </style>
        <div class="box">
          <p class="title"><slot name="title">Shadow DOM Component</slot></p>
          <p class="text"><slot>Scoped styles stay inside, while CSS custom properties pass through.</slot></p>
        </div>
      `;
    }
  }

  if (!customElements.get('ds-callout')) {
    customElements.define('ds-callout', DsCallout);
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Modal open/close controls
    const modal = document.getElementById('demo-modal');
    const openBtn = document.getElementById('open-modal-btn');
    const closeBtns = document.querySelectorAll('[data-close-modal]');

    if (modal && openBtn) {
      openBtn.addEventListener('click', () => modal.showModal());
      closeBtns.forEach((btn) => {
        btn.addEventListener('click', () => modal.close());
      });
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.close();
        }
      });
    }

    // Loading button demo
    const loadBtn = document.getElementById('loading-demo-btn');
    if (loadBtn) {
      loadBtn.addEventListener('click', () => {
        loadBtn.classList.add('is-loading');
        loadBtn.setAttribute('aria-busy', 'true');
        const original = loadBtn.textContent;
        loadBtn.textContent = 'Saving...';

        window.setTimeout(() => {
          loadBtn.classList.remove('is-loading');
          loadBtn.removeAttribute('aria-busy');
          loadBtn.textContent = original;
        }, 1400);
      });
    }

    // Container query width toggle demo
    const resizeWrapper = document.getElementById('container-demo-box');
    const resizeBtn = document.getElementById('toggle-container-width');
    if (resizeWrapper && resizeBtn) {
      resizeBtn.addEventListener('click', () => {
        const isNarrow = resizeWrapper.style.maxWidth === '290px';
        resizeWrapper.style.maxWidth = isNarrow ? '100%' : '290px';
        resizeBtn.textContent = isNarrow ? 'Test Narrow Container (290px)' : 'Test Wide Container (100%)';
      });
    }

    // Responsive sidebar drawer controls (mobile & tablet)
    const sidebar = document.getElementById('docs-sidebar');
    const backdrop = document.getElementById('docs-backdrop');
    const sidebarOpenBtn = document.getElementById('sidebar-toggle');
    const sidebarCloseBtn = document.getElementById('sidebar-close');

    function setSidebarOpen(open) {
      if (!sidebar || !backdrop || !sidebarOpenBtn) return;
      sidebar.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      sidebarOpenBtn.setAttribute('aria-expanded', String(open));
    }

    if (sidebar && backdrop && sidebarOpenBtn) {
      sidebarOpenBtn.addEventListener('click', () => setSidebarOpen(true));
      if (sidebarCloseBtn) {
        sidebarCloseBtn.addEventListener('click', () => setSidebarOpen(false));
      }
      backdrop.addEventListener('click', () => setSidebarOpen(false));
      const navLinks = Array.from(sidebar.querySelectorAll('.docs-nav__link[href^="#"]'));
      const sections = Array.from(document.querySelectorAll('.docs-section[id]'));

      function setActiveLink(id) {
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      }

      function updateActiveOnScroll() {
        if (!sections.length) return;
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
        if (atBottom) {
          setActiveLink(sections[sections.length - 1].id);
          return;
        }
        let currentId = sections[0].id;
        sections.forEach((sec) => {
          if (sec.getBoundingClientRect().top <= 120) {
            currentId = sec.id;
          }
        });
        setActiveLink(currentId);
      }

      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          const targetId = link.getAttribute('href').slice(1);
          setActiveLink(targetId);
          setSidebarOpen(false);
        });
      });

      window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
      window.addEventListener('hashchange', () => {
        const hashId = window.location.hash.slice(1);
        if (hashId) setActiveLink(hashId);
      });
      updateActiveOnScroll();
    }
  });
})();
