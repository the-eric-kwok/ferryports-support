(() => {
  const controls = document.querySelector('.protocol-help');
  const ssh = document.getElementById('help-ssh');
  const frp = document.getElementById('help-frp');

  function filterLegacyBrowsers() {
    if (CSS.supports('selector(:has(*))')) return;
    const protocol = ssh.checked ? 'ssh' : 'frp';
    document.querySelectorAll('.support [data-protocol]').forEach(item => {
      item.hidden = item.dataset.protocol !== protocol;
    });
  }

  function restore() {
    const url = new URL(location.href);
    if (url.hash === '#ssh-jump' && url.searchParams.get('protocol') !== 'ssh') {
      url.searchParams.set('protocol', 'ssh');
      history.replaceState(history.state, '', url);
    }
    const target = document.getElementById(url.hash.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
    const useSSH = url.searchParams.get('protocol') === 'ssh';
    (useSSH ? ssh : frp).checked = true;
    filterLegacyBrowsers();
  }

  controls.addEventListener('change', () => {
    filterLegacyBrowsers();
    const url = new URL(location.href);
    if (ssh.checked) {
      url.searchParams.set('protocol', 'ssh');
    } else {
      url.searchParams.delete('protocol');
      if (url.hash === '#ssh-jump') url.hash = '';
    }
    history.replaceState(history.state, '', url);
  });

  restore();
  window.addEventListener('pageshow', restore);
  window.addEventListener('hashchange', restore);
})();
