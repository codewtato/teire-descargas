// La escena de la portada: Claude Code y Grok trabajando en un Espacio. El HTML trae el final; acá se vuelve al principio y se
// cuenta de nuevo, en vuelta. Solo se mueve mientras se ve, y con «reducir movimiento» queda quieta.
(() => {
  const ag = document.getElementById('ag');
  if (!ag || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const $ = (q) => ag.querySelector(q), $$ = (q) => [...ag.querySelectorAll(q)];
  const col = (c) => $(`[data-c="${c}"]`), tar = (t) => $(`[data-t="${t}"]`);
  const pasos = $$('.ag-paso'), chat = $$('.ag-chat p'), lineas = $$('.ag-doc p'), doc = $('.ag-doc'), graf = $('.ag-graf');
  const cur = { cc: $('.ag-cur.cc'), gk: $('.ag-cur.gk') }, cara = { cc: $('.ag-caras .cc'), gk: $('.ag-caras .gk') };

  let seVe = false, seguir = null;
  // Espera contando solo el tiempo en pantalla: si bajás, queda donde estaba.
  const espera = async (ms) => {
    for (let t = 0; t < ms; t += 50) {
      if (!seVe || document.hidden) await new Promise((r) => (seguir = r));
      await new Promise((r) => setTimeout(r, 50));
    }
  };
  const despertar = () => { if (seVe && !document.hidden && seguir) { const s = seguir; seguir = null; s(); } };
  const mostrar = (el, clase = 'aparece') => { el.classList.remove('falta', clase); void el.offsetWidth; el.classList.add(clase); };
  const ir = async (k, donde, x = 0.5, y = 0.6) => {
    const a = ag.getBoundingClientRect(), r = donde.getBoundingClientRect?.() ?? donde, c = cur[k];
    const px = Math.min(r.left - a.left + r.width * x, a.width - c.offsetWidth - 6);
    c.style.transform = `translate(${Math.round(px)}px, ${Math.round(r.top - a.top + r.height * y)}px)`;
    await espera(900);
  };
  // La tarjeta viaja de una columna a la otra.
  const mover = (t, c) => {
    const el = tar(t), antes = el.getBoundingClientRect();
    col(c).appendChild(el);
    const ahora = el.getBoundingClientRect();
    el.animate([{ transform: `translate(${antes.left - ahora.left}px, ${antes.top - ahora.top}px)`, zIndex: 2 }, { transform: 'none', zIndex: 2 }], { duration: 650, easing: 'cubic-bezier(.45,.05,.2,1)' });
    return ahora;
  };
  const activa = (k) => { for (const x in cara) cara[x].classList.toggle('activa', x === k); };
  const tomar = async (k, t, n) => {
    activa(k);
    await ir(k, tar(t));
    tar(t).classList.add('tocada');
    mostrar(tar(t).querySelector('.ag-quien'));
    mostrar(pasos[n]);
    await espera(450);
    await ir(k, mover(t, 'curso'));
    tar(t).classList.remove('tocada');
  };
  const principio = () => {
    ['plan', 'plata', 'valija', 'hotel'].forEach((t) => col('hacer').appendChild(tar(t)));
    $$('.ag-paso, .ag-chat p, .ag-doc, .ag-doc p, .ag-graf, .ag-tar .ag-quien').forEach((e) => e.classList.add('falta'));
    $$('.tocada').forEach((e) => e.classList.remove('tocada'));
    ag.classList.add('bajas');
    // Los cursores arrancan en su lugar, sin venir volando desde la esquina.
    const a = ag.getBoundingClientRect();
    for (const k in cur) cur[k].style.transition = 'none';
    cur.cc.style.transform = `translate(${a.width * 0.42}px, ${a.height * 0.8}px)`;
    cur.gk.style.transform = `translate(${a.width * 0.58}px, ${a.height * 0.72}px)`;
    void ag.offsetWidth;
    for (const k in cur) cur[k].style.transition = '';
  };
  const contar = async () => {
    await espera(700);
    activa('cc');
    await ir('cc', col('hacer'), 0.5, 0.3);
    mostrar(pasos[0]);
    await espera(600);
    await tomar('cc', 'plan', 1);
    await tomar('gk', 'plata', 2);
    // El documento se escribe renglón por renglón.
    activa('cc');
    await ir('cc', doc, 0.45, 0.35);
    mostrar(doc); doc.classList.add('tocada');
    for (const l of lineas) { mostrar(l, 'escribe'); await espera(620); }
    mostrar(pasos[3]);
    doc.classList.remove('tocada');
    mover('plan', 'listo');
    await espera(500);
    mostrar(chat[0]);
    await espera(900);
    activa('gk');
    await ir('gk', graf, 0.66, 0.1);
    mostrar(graf); graf.classList.add('tocada');
    await espera(250);
    ag.classList.remove('bajas');
    mostrar(pasos[4]);
    await espera(1100);
    graf.classList.remove('tocada');
    mover('plata', 'listo');
    mostrar(chat[1]);
    await espera(900);
    await tomar('cc', 'valija', 5);
    activa('');
    await espera(4200);
  };
  // Las columnas reservan el alto de su momento más lleno, así la página no salta mientras pasan las tarjetas.
  const cols = $('.ag-cols');
  const medir = () => {
    const orden = $$('.ag-tar').map((t) => [t, t.parentElement]);
    cols.style.minHeight = '';
    const ahora = cols.offsetHeight;
    const duenos = $$('.ag-tar .ag-quien:not(.falta)').slice(1);
    duenos.forEach((d) => d.classList.add('falta'));
    orden.forEach(([t]) => col('hacer').appendChild(t));
    const llena = Math.max(ahora, cols.offsetHeight);
    duenos.forEach((d) => d.classList.remove('falta'));
    orden.forEach(([t, c]) => c.appendChild(t));
    cols.style.minHeight = llena + 'px';
  };
  const vuelta = async () => {
    medir();
    principio();
    ag.classList.add('anda');
    for (;;) {
      await contar();
      ag.classList.add('cambia');
      await espera(500);
      principio();
      ag.classList.remove('cambia');
      await espera(700);
    }
  };
  let empezo = false;
  new IntersectionObserver(([e]) => {
    seVe = e.isIntersecting;
    if (seVe && !empezo) { empezo = true; void vuelta(); }
    despertar();
  }, { threshold: 0.25 }).observe(ag);
  document.addEventListener('visibilitychange', despertar);
  let ancho = innerWidth;
  addEventListener('resize', () => { if (empezo && innerWidth !== ancho) { ancho = innerWidth; medir(); } });
})();
