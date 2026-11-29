// Fundadores: la entrada por la B y las tarjetas que se voltean.
import { $, $$, reduced } from './util.js';

const equipo = $('#equipo');
const fundadores = $('.fundadores', equipo);
const conMouse = matchMedia('(hover: hover) and (pointer: fine)');
const tactil = matchMedia('(hover: none), (pointer: coarse)');

/* Tarjetas: en PC las voltea el cursor; en celular, tocar la tarjeta o su botón */
$$('.tarjeta', equipo).forEach(tarjeta => {
  const btn = $('.voltear', tarjeta);
  const voltear = on => {
    tarjeta.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', on);
    btn.textContent = on ? 'Ver la foto' : `Conocer a ${btn.dataset.corto}`;
  };
  btn.addEventListener('click', e => { e.stopPropagation(); voltear(!tarjeta.classList.contains('on')); });
  tarjeta.addEventListener('click', () => { if (tactil.matches) voltear(!tarjeta.classList.contains('on')); });
});

/* Toques de programador en la tarjeta de Leandro */
// Líneas de código abstractas (como el minimapa de un editor): sangrías y largos variados, sin texto.
const codigo = (() => {
  let seed = 7;
  const azar = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const tonos = ['#e2b448', '#f3d27a', '#dfe3e8', '#b9842a'];
  let y = 0, sangria = 0, barras = '';
  for (let i = 0; i < 30; i++, y += 7) {
    if (azar() < .18) continue;
    sangria = Math.max(0, Math.min(3, sangria + (azar() < .3 ? 1 : azar() < .3 ? -1 : 0)));
    for (let k = 0, x = sangria * 9, partes = 1 + Math.floor(azar() * 3); k < partes; k++) {
      const w = 8 + Math.floor(azar() * 26);
      barras += `<rect x="${x}" y="${y}" width="${w}" height="3.2" rx="1.6" fill="${tonos[Math.floor(azar() * tonos.length)]}"/>`;
      x += w + 3;
    }
  }
  // Dos copias seguidas para que el desplazamiento no tenga cortes.
  return `<svg class="codigo" viewBox="0 0 110 ${y}" preserveAspectRatio="xMinYMin meet" aria-hidden="true"><g>${barras}<g transform="translate(0 ${y})">${barras}</g></g></svg>`;
})();
$('.oro .cara .silueta', equipo).insertAdjacentHTML('afterend', codigo);

// Al voltear, el nombre aparece como símbolos de código y se descifra letra por letra.
const GLIFOS = '01{}[]<>/=;:$#*+_';
const descifra = $('.descifra', equipo);
const nombreReal = descifra.textContent;
const descifrar = () => {
  if (reduced || descifra.dataset.corriendo) return;
  descifra.dataset.corriendo = '1';
  let inicio;
  const paso = ahora => {
    inicio ??= ahora;
    const k = Math.min(1, (ahora - inicio) / 750);
    const fijas = Math.floor(k * nombreReal.length);
    descifra.textContent = [...nombreReal].map((c, i) => i < fijas || c === ' ' ? c : GLIFOS[Math.floor(Math.random() * GLIFOS.length)]).join('');
    if (k < 1) requestAnimationFrame(paso);
    else { descifra.textContent = nombreReal; delete descifra.dataset.corriendo; }
  };
  setTimeout(() => requestAnimationFrame(paso), 420);   // empieza cuando el reverso ya mira de frente
};
const oro = $('.tarjeta.oro', equipo);
oro.addEventListener('pointerenter', () => { if (conMouse.matches && !equipo.classList.contains('quieto')) descifrar(); });
new MutationObserver(() => { if (oro.classList.contains('on')) descifrar(); }).observe(oro, { attributeFilter: ['class'] });

/* La entrada por la B */
// Línea de tiempo (ms): texto se va 0–220 · B se despliega 0–440 · zoom 360–1510 · tarjetas 600–1100 · nombres 1300–1700.
const FIN = reduced ? 260 : 1510, VUELTA = reduced ? 260 : 950;
let espera, tarjetaQuieta;
equipo.classList.add('armado');
fundadores.inert = true;

$('.entrar', equipo).addEventListener('click', () => {
  clearTimeout(espera);
  equipo.classList.add('abierto', 'quieto');
  fundadores.inert = false;
  tarjetaQuieta = undefined;
  espera = setTimeout(() => { equipo.classList.add('listo'); $('h3', fundadores).focus({ preventScroll: true }); }, FIN);
});
$('.de-nuevo', equipo).addEventListener('click', () => {
  clearTimeout(espera);
  $$('.tarjeta.on .voltear', equipo).forEach(b => b.click());
  equipo.classList.remove('listo');
  equipo.classList.add('volviendo');
  fundadores.inert = true;
  // Dos cuadros de espera para que la cerradura vuelva a mostrarse antes de deshacer el zoom.
  requestAnimationFrame(() => requestAnimationFrame(() => equipo.classList.remove('abierto')));
  espera = setTimeout(() => { equipo.classList.remove('volviendo'); $('.entrar', equipo).focus({ preventScroll: true }); }, VUELTA);
});

// Recién llegados se ven las caras. El cursor que apretó el botón queda sobre una tarjeta;
// solo cuando se mueve de verdad a otra parte se permite voltear con el cursor.
// (Durante el zoom la B pasa bajo el cursor y el navegador cree que salió: eso no cuenta.)
document.addEventListener('pointermove', e => {
  if (!equipo.classList.contains('quieto') || !equipo.classList.contains('listo')) return;
  if (tarjetaQuieta === undefined) tarjetaQuieta = $('.tarjeta:hover', equipo);
  if (e.target.closest?.('.tarjeta') === tarjetaQuieta) return;
  equipo.classList.remove('quieto');
  if (oro.matches(':hover')) descifrar();
});

// La lámpara de Nosotros también enciende las piezas de la B cuando pasa cerca (solo PC).
const piezas = $('.piezas', equipo);
const about = equipo.closest('.about');
about.addEventListener('pointermove', e => {
  if (!conMouse.matches || reduced || equipo.classList.contains('abierto')) return;
  const r = $('.cerradura-b', equipo).getBoundingClientRect();
  const k = Math.max(0, 1 - Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) / 520);
  piezas.style.filter = k ? `brightness(${1 + k * 0.28})` : '';
});
about.addEventListener('pointerleave', () => { piezas.style.filter = ''; });
