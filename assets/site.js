document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (button && nav) {
    const set = open => { button.setAttribute('aria-expanded', String(open)); nav.dataset.open = String(open); };
    button.addEventListener('click', () => set(button.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.dataset.open === 'true') { set(false); button.focus(); } });
  }
  const figure = document.querySelector('[data-illustration]');
  if (!figure) return;
  const update = () => {
    const value = Number(figure.querySelector('input:checked').value);
    figure.querySelector('.asset').style.width = value + '%';
    figure.querySelector('[data-value]').textContent = 'RM' + value + 'm';
    figure.querySelector('.rows').setAttribute('aria-label', 'Principal owed RM100 million; business investment worth RM' + value + ' million.');
  };
  figure.querySelectorAll('input').forEach(e => e.addEventListener('change', update));
  update();
});

// Visit and download counts (GoatCounter: no cookies, no stored IP addresses).
// SITE_CODE is the name chosen at goatcounter.com. While it is empty, nothing loads.
// SHOW_FROM is the number of visits a publication needs before its counts are shown to readers.
const SITE_CODE = 'durojaiye-research';
const SHOW_FROM = 50;
const COUNTER = SITE_CODE && 'https://' + SITE_CODE + '.goatcounter.com';
const COUNT_SCRIPT = new URL('count.js', document.currentScript.src).href;

document.addEventListener('DOMContentLoaded', () => {
  if (!COUNTER) return;
  // Any link to a PDF on the site is counted as a download under its file name.
  const downloads = [...document.querySelectorAll('a[href$=".pdf"]')].filter(a => a.hostname === location.hostname);
  downloads.forEach(a => {
    const file = a.pathname.split('/').pop();
    a.dataset.goatcounterClick = 'download-' + file;
    a.dataset.goatcounterTitle = 'Download: ' + file;
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = COUNT_SCRIPT;
  script.dataset.goatcounter = COUNTER + '/count';
  document.head.append(script);

  const line = document.querySelector('[data-counts]');
  if (!line) return;
  const total = path => fetch(COUNTER + '/counter/' + encodeURIComponent(path) + '.json')
    .then(r => r.ok ? r.json() : { count: '0' })
    .then(d => Number(String(d.count).replace(/\D/g, '')));
  const names = [...new Set(downloads.map(a => a.dataset.goatcounterClick))];
  const page = new URL(document.querySelector('link[rel="canonical"]').href).pathname;
  Promise.all([total(page), ...names.map(total)]).then(([visits, ...files]) => {
    if (visits < SHOW_FROM) return;
    const saved = files.reduce((a, b) => a + b, 0);
    line.textContent = visits.toLocaleString('en') + ' visits' + (saved ? ' | ' + saved.toLocaleString('en') + (saved === 1 ? ' download' : ' downloads') : '');
    line.hidden = false;
  }).catch(() => {});
});
