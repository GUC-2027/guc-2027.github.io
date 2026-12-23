const menu = document.querySelector('.nav-toggle');
const nav = document.querySelector('#nav');
const compact = window.matchMedia('(max-width: 780px)');

function menuState(open) {
  menu.hidden = !compact.matches;
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = compact.matches && !open;
}

menuState(false);
compact.addEventListener('change', () => menuState(false));
menu.addEventListener('click', () => menuState(nav.hidden));
document.addEventListener('click', event => {
  if (compact.matches && !menu.contains(event.target)) menuState(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !nav.hidden) {
    menuState(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (compact.matches && !event.target.closest('.mast')) menuState(false);
});

const clock = document.querySelector('#clock');
const times = document.querySelectorAll('#program time');
let twelve = false;
clock.addEventListener('click', () => {
  twelve = !twelve;
  for (const time of times) {
    const [hour, minutes] = time.dateTime.split(':');
    time.textContent = twelve
      ? (Number(hour) % 12 || 12) + ':' + minutes + (hour < 12 ? ' am' : ' pm')
      : time.dateTime;
  }
  clock.textContent = twelve ? 'Use 24-hour time' : 'Use 12-hour time';
});
document.querySelector('.controls').hidden = false;
document.querySelector('#print').addEventListener('click', () => {
  document.body.classList.add('print-program');
  window.print();
});
window.addEventListener('afterprint', () => document.body.classList.remove('print-program'));
