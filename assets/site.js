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
