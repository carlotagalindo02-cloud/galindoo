// Any del peu de pàgina
const any = document.getElementById('any');
if (any) any.textContent = new Date().getFullYear();

const track = document.getElementById('track');

// La roda del ratolí (vertical) mou la pàgina en horitzontal
if (track) {
  track.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      track.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });
}

let bloqueig = false;
let tBloqueig;

// Els botons del menú desplacen en horitzontal fins a la secció
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    bloqueig = true;
    marca(a.getAttribute('href').slice(1));
    clearTimeout(tBloqueig);
    tBloqueig = setTimeout(() => { bloqueig = false; actualitzaZona(); }, 900);
    target.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  });
});

// Detecta en quina secció som i canvia els colors de la capçalera i de la barra
const zones = [
  ['inici', document.getElementById('inici')],
  ['sobre', document.getElementById('sobre')],
  ['galeria', document.getElementById('galeria')],
  ['serveis', document.getElementById('serveis')],
  ['botiga', document.getElementById('botiga')],
  ['contacte', document.getElementById('contacte')],
];
let ticking = false;

function marca(nom) {
  document.body.dataset.zona = nom;
  document.querySelectorAll('header a.btn[href^="#"]').forEach((b) => {
    const actiu = b.getAttribute('href') === '#' + nom;
    b.classList.toggle('actiu', actiu);
    if (actiu) b.setAttribute('aria-current', 'true');
    else b.removeAttribute('aria-current');
  });
}

function actualitzaZona() {
  ticking = false;
  if (bloqueig || !track) return;
  const mig = track.getBoundingClientRect().left + track.clientWidth / 2;
  for (const [nom, el] of zones) {
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.left <= mig && r.right > mig) {
      marca(nom);
      return;
    }
  }
}

if (track) {
  track.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(actualitzaZona); }
  }, { passive: true });
}
window.addEventListener('resize', actualitzaZona);
actualitzaZona();

/* MENÚ HAMBURGUESA */
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');

if (menuToggle && menu) {
  menuToggle.addEventListener('click', () => {
    const open = menu.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const tancaMenu = () => {
    menu.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  document.addEventListener('click', (e) => {
    if (!menu.classList.contains('active')) return;
    if (menu.contains(e.target) || menuToggle.contains(e.target)) return;
    tancaMenu();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') tancaMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) tancaMenu();
  });
}