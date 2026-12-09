(() => {
  const button = document.querySelector('.theme-toggle');
  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  const saved = () => { try { return localStorage.getItem('theme'); } catch (_) { return null; } };
  const apply = (theme) => {
    root.dataset.theme = theme;
    button?.setAttribute('aria-pressed', String(theme === 'dark'));
  };
  apply(saved() || (preference.matches ? 'dark' : 'light'));
  preference.addEventListener?.('change', (event) => { if (!saved()) apply(event.matches ? 'dark' : 'light'); });
  button?.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(theme);
    try { localStorage.setItem('theme', theme); } catch (_) { /* Reading stays available without storage. */ }
  });
  document.querySelectorAll('pre').forEach((pre) => {
    const code = pre.querySelector('code');
    if (!code || !navigator.clipboard) return;
    const copy = document.createElement('button');
    copy.className = 'copy-code'; copy.type = 'button'; copy.textContent = document.documentElement.lang === 'ru' ? 'Копировать' : 'Copy';
    copy.addEventListener('click', async () => {
      await navigator.clipboard.writeText(code.innerText);
      copy.textContent = document.documentElement.lang === 'ru' ? 'Скопировано' : 'Copied';
      window.setTimeout(() => { copy.textContent = document.documentElement.lang === 'ru' ? 'Копировать' : 'Copy'; }, 1600);
    });
    pre.append(copy);
  });
})();
