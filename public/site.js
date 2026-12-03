(() => {
  // 1. Copy buttons for terminal commands and SaaS code blocks
  document.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-copy]');
    if (!button) return;

    const selector = button.getAttribute('data-copy');
    let text = '';
    if (selector && selector.startsWith('#')) {
      const target = document.querySelector(selector);
      if (target) text = target.textContent || '';
    } else {
      const wrapper = button.closest('.code-frame, .cmd-bar');
      const code = wrapper ? wrapper.querySelector('pre code, .cmd-text') : null;
      if (code) text = code.textContent || '';
    }

    text = text.replace(/^\$\s+/gm, '').trim();
    if (!text) return;

    const original = button.getAttribute('data-label') || button.textContent;
    if (!button.hasAttribute('data-label')) {
      button.setAttribute('data-label', original);
    }

    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'Copied ✓';
      button.classList.add('is-copied');
      window.setTimeout(() => {
        button.textContent = original;
        button.classList.remove('is-copied');
      }, 1800);
    } catch {
      button.textContent = 'Press Ctrl+C';
      window.setTimeout(() => {
        button.textContent = original;
      }, 1800);
    }
  });

  // 2. Accessible tab groups (product showcase & multi-surface code blocks)
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
    const panels = Array.from(group.querySelectorAll('[role="tabpanel"]'));
    if (!tabs.length || !panels.length) return;

    const activate = (nextTab, moveFocus = false) => {
      const targetId = nextTab.getAttribute('aria-controls');
      tabs.forEach((tab) => {
        const active = tab === nextTab;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.tabIndex = active ? 0 : -1;
        tab.classList.toggle('is-active', active);
      });
      panels.forEach((panel) => {
        const active = panel.id === targetId;
        panel.hidden = !active;
        panel.classList.toggle('is-active', active);
      });
      const urlLabel = nextTab.getAttribute('data-browser-url');
      const urlNode = group.querySelector('[data-url-display]');
      if (urlLabel && urlNode) {
        urlNode.textContent = urlLabel;
      }
      if (moveFocus) nextTab.focus();
    };

    // Initialize panels so progressive enhancement hides inactive panels cleanly
    const initial = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
    activate(initial, false);

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'Home' && event.key !== 'End') {
          return;
        }
        event.preventDefault();
        let nextIndex = index;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabs.length - 1;
        activate(tabs[nextIndex], true);
      });
    });
  });

  // 3. Docs "On this page" table-of-contents active heading spy
  const tocLinks = Array.from(document.querySelectorAll('.docs-toc a[href^="#"]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const sections = tocLinks
      .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
      .filter(Boolean);

    const setActive = (id) => {
      tocLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -68% 0px', threshold: [0, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    if (sections[0]) setActive(sections[0].id);
  }

  // 4. Close mobile <details> menus when clicking outside or selecting an anchor link
  document.addEventListener('click', (event) => {
    document.querySelectorAll('details.mobile-menu[open], details.docs-mobile-nav[open]').forEach((menu) => {
      if (!menu.contains(event.target) || event.target.closest('a')) {
        menu.removeAttribute('open');
      }
    });
  });
})();
