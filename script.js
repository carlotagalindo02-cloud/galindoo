// Any del peu de pàgina
const any = document.getElementById('any');
if (any) any.textContent = new Date().getFullYear();

const track = document.getElementById('track');

// La roda del ratolí (vertical) mou la pàgina en horitzontal
track.addEventListener('wheel', (e) => {
  if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
    track.scrollLeft += e.deltaY;
    e.preventDefault();
  }
}, { passive: false });

let bloqueig = false;
let tBloqueig;

// Els botons del menú desplacen en horitzontal fins a la secció
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    // marca el botó al moment i espera que acabi el desplaçament
    botiga.classList.remove('actiu');
    bloqueig = true;
    marca(a.getAttribute('href').slice(1));
    clearTimeout(tBloqueig);
    tBloqueig = setTimeout(() => { bloqueig = false; actualitzaZona(); }, 900);
    target.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  });
});

// Botons "Comprar ara": obren l'enllaç de pagament en una pestanya nova
document.querySelectorAll('.buy-btn').forEach((b) => {
  b.addEventListener('click', () => {
    window.open(b.dataset.href, '_blank', 'noopener');
  });
});

// Finestra "Comprar ara"
const compra = document.getElementById('compra');
const botiga = document.getElementById('obre-compra');
botiga.addEventListener('click', () => {
  document.querySelectorAll('header a.btn').forEach((b) => b.classList.remove('actiu'));
  botiga.classList.add('actiu');
  compra.showModal();
  botiga.blur();
});
document.getElementById('tanca-compra').addEventListener('click', () => compra.close());
compra.addEventListener('click', (e) => { if (e.target === compra) compra.close(); });
// En tancar la finestra (creu, clic fora o Esc), el botó torna a la normalitat
compra.addEventListener('close', () => botiga.classList.remove('actiu'));

// Detecta en quina secció som i canvia els colors de la capçalera i de la barra
const zones = [
  ['inici', document.getElementById('inici')],
  ['sobre', document.getElementById('sobre')],
  ['serveis', document.getElementById('serveis')],
  ['contacte', document.getElementById('contacte')],
];
let ticking = false;

// Posa la zona activa i marca el botó de la capçalera que hi correspon
function marca(nom) {
  document.body.dataset.zona = nom;
  botiga.classList.remove('actiu');
  document.querySelectorAll('header a.btn[href^="#"]').forEach((b) => {
    const actiu = b.getAttribute('href') === '#' + nom;
    b.classList.toggle('actiu', actiu);
    if (actiu) b.setAttribute('aria-current', 'true');
    else b.removeAttribute('aria-current');
  });
}

function actualitzaZona() {
  ticking = false;
  if (bloqueig) return;
  const mig = track.getBoundingClientRect().left + track.clientWidth / 2;
  for (const [nom, el] of zones) {
    const r = el.getBoundingClientRect();
    if (r.left <= mig && r.right > mig) {
      marca(nom);
      return;
    }
  }
}
track.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(actualitzaZona); }
}, { passive: true });
window.addEventListener('resize', actualitzaZona);
actualitzaZona();