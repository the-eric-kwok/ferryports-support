(() => {
  if (location.hostname === 'the-eric-kwok.github.io' && location.pathname.startsWith('/ferryports-support/')) {
    const target = document.querySelector('link[rel="canonical"]').href;
    location.replace(target + location.search + location.hash);
    return;
  }

  const remember = language => {
    try {
      document.cookie = `fp_lang=${language}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`;
    } catch { /* Storage may be disabled. */ }
  };

  const official = location.hostname === 'ferryports.erickk.app';
  const url = new URL(location.href);
  // Local previews don't have the production server's extensionless routes.
  if (location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
    for (const link of document.querySelectorAll('a[href]')) {
      const href = link.getAttribute('href');
      if (!/^(?:\.\.\/[a-zA-Z-]+\/[a-z-]*|[a-z-]+)(?:[?#]|$)/.test(href)) continue;
      link.pathname += link.pathname.endsWith('/') ? 'index.html' : '.html';
    }
  }

  const fromApp = official && (url.searchParams.get('source') === 'app' || history.state?.fromApp);
  if (fromApp) {
    url.searchParams.delete('source', 'app');
    history.replaceState({ ...history.state, fromApp: true }, '', url);

    // Keep copied links clean. Only a normal in-page navigation carries the App context.
    document.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey) return;
      const link = event.target.closest('a[href]');
      if (!link || link.target || link.hasAttribute('download') || link.getAttribute('href').startsWith('#')) return;
      const target = new URL(link.href);
      if (target.origin !== location.origin || !/^\/(en|zh|zh-Hant|ja|ko)\//.test(target.pathname)) return;
      event.preventDefault();
      target.searchParams.set('source', 'app');
      location.assign(target);
    });
  } else if (official) {
    let saved;
    try {
      saved = localStorage.getItem('fp_lang');
    } catch { /* The server can still use the preference cookie. */ }
    if (['en', 'zh', 'zh-Hant', 'ja', 'ko'].includes(saved)) {
      remember(saved);
      const path = location.pathname.replace(/^\/(en|zh|zh-Hant|ja|ko)\//, '/' + saved + '/');
      if (path !== location.pathname) {
        location.replace(path + location.search + location.hash);
        return;
      }
    }
  }

  const hover = window.matchMedia('(hover: hover) and (pointer: fine)');

  document.querySelectorAll('.language-switcher').forEach(switcher => {
    const trigger = switcher.querySelector('.language-trigger');
    const options = switcher.querySelector('.language-options');
    let pinned = false;

    options.addEventListener('click', event => {
      const link = event.target.closest('a[hreflang]');
      if (!link || !official) return;
      const language = link.hreflang === 'zh-Hans' ? 'zh' : link.hreflang;
      link.search = location.search;
      link.hash = location.hash;
      if (fromApp) return;
      try {
        localStorage.setItem('fp_lang', language);
      } catch { /* Keep the link usable in restricted browsers. */ }
      remember(language);
    });

    const setOpen = open => {
      options.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
      if (!open) pinned = false;
    };

    switcher.addEventListener('pointerenter', event => {
      if (hover.matches && event.pointerType === 'mouse') setOpen(true);
    });
    switcher.addEventListener('pointerleave', () => {
      if (!pinned && !switcher.contains(document.activeElement)) setOpen(false);
    });
    trigger.addEventListener('click', () => {
      // A click after hover pins the open list instead of immediately closing it.
      const open = !pinned;
      setOpen(open);
      pinned = open;
    });
    switcher.addEventListener('focusout', event => {
      if (!switcher.contains(event.relatedTarget)) setOpen(false);
    });
    document.addEventListener('click', event => {
      if (!switcher.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !options.hidden) {
        event.preventDefault();
        setOpen(false);
        trigger.focus();
      }
    });

    setOpen(false);
    switcher.classList.add('is-enhanced');
    trigger.hidden = false;
  });
})();
