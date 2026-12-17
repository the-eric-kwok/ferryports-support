(() => {
  const remember = language => {
    try {
      document.cookie = `fp_lang=${language}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`;
    } catch { /* Storage may be disabled. */ }
  };

  if (location.hostname === 'ferryports.app') {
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
      if (!link || location.hostname !== 'ferryports.app') return;
      const language = link.hreflang === 'zh-Hans' ? 'zh' : link.hreflang;
      link.search = location.search;
      link.hash = location.hash;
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
