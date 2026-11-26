(() => {
  const labels = JSON.parse(document.getElementById('labels').textContent);
  const params = new URLSearchParams(location.search);
  const hash = location.hash.slice(1);
  const language = [params.get('lang'), hash].find(l => Object.hasOwn(labels, l)) || 'fr';
  document.documentElement.lang = language;
  document.querySelectorAll('.locale').forEach(a => { a.hidden = a.id !== language; });
  document.querySelectorAll('[data-lang]').forEach(a => {
    if (a.dataset.lang === language) a.setAttribute('aria-current','true');
  });
  document.querySelectorAll('[data-page]').forEach(a => {
    a.textContent = labels[language][Number(a.dataset.page)];
    const url = new URL(a.getAttribute('href'), location.href);
    url.searchParams.set('lang', language);
    a.href = url.href;
  });
  const brand = document.querySelector('.brand');
  brand.href = 'index.html?lang=' + encodeURIComponent(language);
  const current = document.querySelector('header [aria-current="page"]');
  if (current) document.title = 'Mochi Notes — ' + current.textContent;
})();
