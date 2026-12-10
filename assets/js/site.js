(() => {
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
