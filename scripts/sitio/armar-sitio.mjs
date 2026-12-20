// Arma la portada de useteire.app en español (docs/index.html) y en inglés (docs/en/index.html).
// Uso, desde la raíz del repo:  node scripts/sitio/armar-sitio.mjs
//
// Qué se edita y dónde:
//   - plantilla.html : el diseño y los textos en español.
//   - en.json        : cada texto en español de la plantilla → su versión en inglés.
//   - este archivo   : las preguntas frecuentes (en los dos idiomas), el <head>, los datos para buscadores y el script.
// Lo que se cambia en un idioma se cambia en el otro: si falta una traducción, el script avisa al terminar.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const aca = dirname(fileURLToPath(import.meta.url));
const docs = join(aca, "..", "..", "docs");
const plantilla = readFileSync(join(aca, "plantilla.html"), "utf8");
const EN = JSON.parse(readFileSync(join(aca, "en.json"), "utf8"));
const SITIO = "https://useteire.app";

// ---------------------------------------------------------------- textos que cambian por idioma
const TEXTOS = {
    es: {
        titulo: "Teire: tu Espacio en vivo con tu gente y tus agentes, más tu día en una isla",
        descripcion: "Una lona sin bordes con notas, tableros kanban, bocetos HTML, documentos, gráficos, flechas y agentes de IA trabajando en vivo, más una isla arriba de tu pantalla. Gratis para Windows, Linux, Android e iPhone.",
        corta: "Tu Espacio para crear con tu gente y tus agentes de IA, más una isla arriba de tu pantalla que cuida el resto de tu día. Gratis.",
        imagenAlt: "Teire: tu Espacio en vivo con tu gente y tus agentes, y la isla arriba de tu pantalla",
        locale: "es_AR",
        imagen: `${SITIO}/img/compartir.png`,
        descargar: "Descargar para ",
        iphone: "Instalar en iPhone",
        iphoneUrl: "/iphone/",
        soNota: "",
        issues: "https://github.com/codewtato/teire-descargas/issues",
        saludo: "Hola, preguntá lo que quieras de Teire: cómo funciona el Espacio, cómo conectar agentes de IA, la isla o cómo instalarla. Las respuestas salen de este sitio.",
        nada: 'No encontré eso en el sitio. Escribinos desde Ayuda dentro de la app, o en <a href="https://github.com/codewtato/teire-descargas/issues" target="_blank" rel="noopener">GitHub</a>, y te respondemos.',
        campo: "Hacé una pregunta…", boton: "Preguntá", tituloPanel: "Preguntale a Teire", cerrar: "Cerrar", enviar: "Enviar",
        pie: "Las respuestas salen de useteire.app: lo que escribís queda en esta página.",
        appDesc: "Espacio colaborativo en vivo con notas, listas, tableros kanban con fotos, bocetos HTML, documentos Markdown, gráficos, archivos, flechas con texto y agentes de IA (MCP) coordinados por roles, más una isla arriba de tu pantalla en Windows y Linux con tu día, música con letra, foco, hábitos, escenas y amigos. Gratis para Windows, Linux, Android e iPhone.",
        faqAbierta: true,
    },
    en: {
        titulo: "Teire: your live Space with your people and AI agents, plus your day on an island",
        descripcion: "A borderless canvas with notes, kanban boards, HTML sketches, docs, charts, arrows and AI agents working live, plus an island at the top of your screen. Free for Windows, Linux, Android and iPhone.",
        corta: "Your Space to build with your people and your AI agents, plus an island at the top of your screen that looks after the rest of your day. Free.",
        imagenAlt: "Teire: your live Space with your people and your agents, plus the island at the top of your screen",
        locale: "en_US",
        imagen: `${SITIO}/img/compartir-en.png`,
        descargar: "Download for ",
        iphone: "Open on iPhone",
        iphoneUrl: "/app/",
        issues: "https://github.com/codewtato/teire-downloads/issues",
        saludo: "Hi, ask anything about Teire: how Spaces work, how to connect AI agents, the island, or how to install it. Answers come straight from this site.",
        nada: 'I couldn\'t find that on the site. Write to us from Help inside the app, or on <a href="https://github.com/codewtato/teire-downloads/issues" target="_blank" rel="noopener">GitHub</a>, and we\'ll reply.',
        campo: "Ask a question…", boton: "Ask", tituloPanel: "Ask Teire", cerrar: "Close", enviar: "Send",
        pie: "Answers come from useteire.app: what you type stays on this page.",
        appDesc: "Live collaborative Space with notes, lists, kanban boards with photos, HTML sketches, Markdown docs, charts, files, labeled arrows and AI agents (MCP) coordinated by roles, plus an island at the top of your screen on Windows and Linux with your day, music with lyrics, focus, habits, scenes and friends. Free for Windows, Linux, Android and iPhone.",
    },
};

// ---------------------------------------------------------------- preguntas frecuentes (página, buscadores y botón Preguntá)
// k = palabras que el botón Preguntá busca en lo que escribe la persona (en los dos idiomas).
const FAQ = [
    { k: ["espacio", "lona", "cuantos", "tres", "cinco", "kanban", "flecha", "space", "canvas", "how many", "board", "arrow"],
      q: { es: "¿Qué es un Espacio y cuántos puedo crear gratis?", en: "What is a Space, and how many can I create for free?" },
      a: { es: "Un Espacio es una lona sin bordes para organizar proyectos, estudios o viajes con notas, tableros kanban, bocetos HTML, documentos, gráficos, archivos y flechas con texto, junto con personas y agentes de IA en vivo. Con tu cuenta gratis podés crear hasta 3 Espacios propios (5 con Premium) y entrar sin límite a todos los que te compartan.", en: "A Space is a borderless canvas to organize projects, study work or trips with notes, kanban boards, HTML sketches, docs, charts, files and labeled arrows, live with people and AI agents. With a free account you can create up to 3 Spaces of your own (5 with Premium) and join as many shared Spaces as people invite you to." } },
    { k: ["invitar", "link", "24", "whatsapp", "sin cuenta", "invitado", "invite", "guest", "without account"],
      q: { es: "¿Cómo invito a alguien que no usa Teire?", en: "How do I invite someone who doesn't use Teire?" },
      a: { es: "Adentro del Espacio tocás Compartir y creás un link de 24 horas (para mirar o para editar). Quien lo abra entra directo desde el navegador, sin crearse cuenta ni instalar nada, y podés cerrar el link cuando quieras.", en: "Inside your Space tap Share and create a 24-hour link (view-only or can edit). Anyone who opens it joins straight from their browser without creating an account or installing anything, and you can close the link whenever you want." } },
    { k: ["agente", "ia", "mcp", "claude", "codex", "antigravity", "grok", "cursor", "gemini", "jefe", "rol", "repartir", "permiso", "te necesitan", "agent", "ai", "chief", "role", "split", "permission", "needs you"],
      q: { es: "¿Cómo trabajan los agentes de IA dentro de un Espacio?", en: "How do AI agents work inside a Space?" },
      a: { es: "Desde Perfil → Agentes de IA activás el puente local MCP y copiás el comando listo para Claude Code, Codex, Antigravity, Gemini, Grok o Cursor. Entran con el logo de su empresa, leen la Guía del Espacio, reciben roles (como Jefe, Diseño o Revisión), proponen cómo repartirse las tarjetas según el plan que les queda, hacen preguntas con botones en «Te necesitan» y hasta podés aprobar permisos de Claude Code desde Teire.", en: "From Profile → AI agents you turn on the local MCP bridge and copy the ready-made command for Claude Code, Codex, Antigravity, Gemini, Grok or Cursor. They join with their company logo, read the Space Guide, take roles (like Chief, Design or Review), propose how to split kanban cards based on remaining plan quota, ask button questions in “Needs you”, and even let you approve Claude Code permissions right from Teire." } },
    { k: ["gratis", "cuesta", "precio", "pagar", "premium", "free", "cost", "price", "pay"],
      q: { es: "¿Teire es gratis? ¿Qué suma Premium?", en: "Is Teire free? What does Premium add?" },
      a: { es: "Sí, todo lo esencial viene gratis: 3 Espacios propios, agentes de IA, la isla, tareas, calendario, hábitos y listas compartidas. Teire Premium es opcional y suma 5 Espacios propios en vez de 3, temas pastel para la app (o armás el tuyo con tus colores), colores con vidrio para la isla y 60 pedidos por día a Teire IA en vez de 20.", en: "Yes, everything essential is free: 3 Spaces of your own, AI agents, the island, tasks, calendar, habits and shared lists. Teire Premium is optional and adds 5 Spaces of your own instead of 3, pastel app themes (or build your own from your colors), color and glass styles for the island, and 60 daily Teire AI requests instead of 20." } },
    { k: ["isla", "linux", "fedora", "gnome", "celular", "android", "pantalla completa", "island", "phone", "fullscreen"],
      q: { es: "¿La isla anda en Linux y cómo se ve el Espacio en el celular?", en: "Does the island work on Linux, and how do Spaces look on phones?" },
      a: { es: "La isla funciona en Windows y en Linux (probada en Fedora con GNOME), con cuenta. En Android e iPhone tenés toda la app y el Espacio abre a pantalla completa para moverte con un dedo, hacer zoom con dos y contestar a tus agentes al paso.", en: "The island works on Windows and Linux (tested on Fedora with GNOME), with an account. On Android and iPhone you get the full app and Spaces open full-screen so you can pan with one finger, pinch to zoom, and reply to your agents on the go." } },
    { k: ["escena", "pestaña", "personalizar", "elegir", "comando", "scene", "tabs", "customize", "choose", "command"],
      q: { es: "¿Puedo elegir qué pestañas muestra la isla y armar Escenas?", en: "Can I choose which tabs the island shows and build Scenes?" },
      a: { es: "Sí. Con el botón de ajustes de la isla prendés y apagás las pestañas que quieras («Te necesitan», Agentes, Hoy, Música con letra, Foco, Amigos, Notas, Guardados o Apps). En Apps armás tus Escenas para abrir varias aplicaciones con un toque, y el campo de notas funciona como barra de comandos.", en: "Yes. With the island's settings button you turn tabs on and off (“Needs you”, Agents, Today, Music with lyrics, Focus, Friends, Notes, Saved or Apps). In Apps you build Scenes to launch several apps in one tap, and the notes field works as a command bar." } },
    { k: ["cuenta", "registr", "login", "entrar", "sin internet", "offline", "account", "sign", "register"],
      q: { es: "¿Necesito una cuenta o internet para usar Teire?", en: "Do I need an account or internet to use Teire?" },
      a: { es: "No. Sin cuenta tus notas y tareas quedan solo en tu equipo y funcionan sin internet. Con cuenta (correo, Google, Discord o GitHub) sincronizás entre tus dispositivos, usás la isla y compartís Espacios y listas.", en: "No. Without an account your notes and tasks stay on your device only and work offline. With an account (email, Google, Discord or GitHub) you sync across devices, use the island, and share Spaces and lists." } },
    { k: ["hábito", "habito", "racha", "habit", "streak"],
      q: { es: "¿Teire tiene hábitos y rachas?", en: "Does Teire have habits and streaks?" },
      a: { es: "Sí. Sumás hasta 8 hábitos (agua, caminar, leer o los tuyos), los tildás una vez por día y Teire cuenta tu racha de días seguidos. Si le ponés una hora, te avisa en la isla con «Hecho» o «En 30 min»; sin isla, con un aviso de la app.", en: "Yes. You add up to 8 habits (water, walking, reading or your own), check each one once a day and Teire counts your streak of days in a row. If you set a time, it nudges you on the island with “Done” or “In 30 min”; without the island, with an in-app alert." } },
    { k: ["datos", "privacidad", "publicidad", "analitic", "pin", "historial", "borr", "deshacer", "ctrl z", "data", "privacy", "ads", "track", "history", "delete", "undo"],
      q: { es: "¿Qué hacen con mis datos y qué pasa si se borra algo en un Espacio?", en: "What do you do with my data, and what if something gets deleted in a Space?" },
      a: { es: "No mostramos publicidad, no usamos analíticas ni vendemos datos, y las notas con PIN se cifran en tu equipo antes de subirse. Adentro de un Espacio, Ctrl + Z deshace solo lo tuyo, clic derecho muestra quién hizo cada cosa y el historial guarda 14 días para recuperar elementos borrados o volver el Espacio atrás.", en: "We don't show ads, use analytics or sell data, and PIN notes are encrypted on your device before upload. Inside a Space, Ctrl + Z only undoes your own actions, right-click shows who made each item, and 14-day history lets you restore deleted items or roll the Space back." } },
    { k: ["iphone", "ios", "apple", "ipad", "sin instalar", "navegador", "safari", "browser"],
      q: { es: "¿Puedo usarla en el iPhone o sin instalar nada?", en: "Can I use it on iPhone, or without installing anything?" },
      a: { es: "Sí. Abrí useteire.app/app en Safari y agregala a la pantalla de inicio: queda con su ícono como cualquier app y el Espacio funciona a pantalla completa. También anda en cualquier navegador de escritorio.", en: "Yes. Open useteire.app/app in Safari and add it to your home screen: it gets its own icon like any app and Spaces work full-screen. It also works in any desktop browser." } },
    { k: ["advertencia", "aviso", "windows protegi", "smartscreen", "virus", "firma", "warning", "protected your pc", "signature"],
      q: { es: "¿Por qué Windows muestra un aviso al instalar?", en: "Why does Windows show a warning when installing?" },
      a: { es: "Porque el instalador todavía no tiene una firma de código paga y Windows advierte en apps nuevas. No significa que tenga un virus: tocá «Más información» y después «Ejecutar de todas formas».", en: "Because the installer doesn't have a paid code signature yet and Windows warns on newer apps. It doesn't mean it has a virus: click “More info” and then “Run anyway”." } },
    { k: ["ingles", "english", "idioma", "language", "voz", "voice", "oye teire", "teire ia", "teire ai", "pepi", "pip"],
      q: { es: "¿Teire está en inglés? ¿Y Teire IA?", en: "Is Teire available in English? What about Teire AI?" },
      a: { es: "Toda la app, los Espacios y la isla están en español y en inglés (Pepi se llama Pip en inglés). Teire IA, la asistente por voz y órdenes «Oye Teire», por ahora funciona solo en español.", en: "The whole app, Spaces and the island are in Spanish and English (Pepi is called Pip in English). Teire AI, the “Oye Teire” voice and command assistant, works in Spanish only for now." } },
];
const SUGERIDAS = [0, 2, 3, 4];

// ---------------------------------------------------------------- utilidades
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const jsonEnHtml = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const faltan = new Set();

// Deja solo el bloque del idioma pedido: <!--solo:es--> ... <!--/solo-->
const soloIdioma = (html, L) =>
    html.replace(/<!--solo:(es|en)-->\n?([\s\S]*?)<!--\/solo-->\n?/g, (_, l, cuerpo) => (l === L ? cuerpo : ""));

// Pasa al inglés cada texto de la plantilla (y sus atributos) con el diccionario.
const traducir = (html) => {
    const partes = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>)/g);
    let enIcono = false;
    let enBloqueEn = false;
    // Nombres propios, fragmentos de código, letras de canciones y marcadores: no se traducen.
    const igual = new Set([
        "teire", "Teire", "Windows", "Linux", "Android", "Premium",
        "Claude Code", "Claude Code 3", "Antigravity", "Codex", "Grok",
        "Ana", "Sofi", "@tato", "Idioma / Language",
        "De Música Ligera", "· Soda Stereo", "Soda Stereo · Spotify",
        "Ni pienso evitar un roce secreto", "De aquel amor", "De música ligera",
        "arquitectura-web.md", "notas-sprint.md", "boceto-web.html",
        "npm test", "useteire.app/app/?espacio=7F9K…", ".md",
        "PR #45", "PR #42 ✓", "14/14 ok", "v0.36", "v0.37", "v0.38",
        "− if (!conectado || bloqueado) return;", "+ if (!conectado) return reconectarCanal();",
    ]);
    for (let i = 0; i < partes.length; i++) {
        const p = partes[i];
        if (p.startsWith("<!--solo:en")) { enBloqueEn = true; continue; }
        if (p.startsWith("<!--/solo")) { enBloqueEn = false; continue; }
        if (p.startsWith("<script") || p.startsWith("<style") || p.startsWith("<!--")) continue;
        if (enBloqueEn) continue;
        if (p.startsWith("<")) {
            enIcono = /^<i class="mi[ "]/.test(p);
            partes[i] = p.replace(/\b(title|aria-label|placeholder|alt)="([^"]*)"/g, (m, a, v) => {
                if (EN[v] !== undefined) return `${a}="${EN[v]}"`;
                if (!igual.has(v) && /[A-Za-zÁÉÍÓÚáéíóúñÑ]{3,}/.test(v)) faltan.add(`[${a}] ${v}`);
                return m;
            });
            continue;
        }
        const t = p.replace(/\s+/g, " ").trim();
        if (!t || enIcono || igual.has(t) || t.startsWith("{{")) continue;
        if (EN[t] !== undefined) partes[i] = p.replace(t, () => EN[t]);
        else if (/[A-Za-zÁÉÍÓÚáéíóúñÑ]{3,}/.test(t) && !/^[A-Z]{1,3}$/.test(t)) faltan.add(t);
    }
    return partes.join("");
};

// ---------------------------------------------------------------- <head>
const head = (L) => {
    const T = TEXTOS[L];
    const url = L === "es" ? `${SITIO}/` : `${SITIO}/en/`;
    const faq = FAQ.map((f) => ({ "@type": "Question", name: f.q[L], acceptedAnswer: { "@type": "Answer", text: f.a[L] } }));
    const datos = {
        "@context": "https://schema.org",
        "@graph": [
            { "@type": "WebSite", "@id": `${SITIO}/#sitio`, url: `${SITIO}/`, name: "Teire", alternateName: ["useteire.app"], inLanguage: ["es", "en"] },
            {
                "@type": "SoftwareApplication", "@id": `${url}#app`, name: "Teire", description: T.appDesc,
                applicationCategory: "ProductivityApplication", operatingSystem: "Windows 10, Windows 11, Android, iOS, Linux",
                url, downloadUrl: "https://github.com/codewtato/teire-descargas/releases/latest", image: `${SITIO}/img/icono-512.png`, screenshot: T.imagen,
                inLanguage: L, isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: L === "es" ? "ARS" : "USD" },
                author: { "@type": "Organization", name: "Teire", url: SITIO },
            },
            { "@type": "FAQPage", "@id": `${url}#preguntas`, inLanguage: L, mainEntity: faq },
        ],
    };
    // Primera visita desde un navegador que no está en español: va a /en/. Una elección hecha con ES · EN manda siempre.
    const ir = L === "es"
        ? `<script>try{if(!localStorage.getItem('idioma-sitio')&&!/bot|crawl|spider|lighthouse|preview/i.test(navigator.userAgent)&&!/^es/i.test(navigator.language||'es'))location.replace('/en/'+location.search+location.hash)}catch(e){}</script>`
        : "";
    return [
        `<title>${esc(T.titulo)}</title>`,
        `<meta name="description" content="${esc(T.descripcion)}">`,
        `<link rel="canonical" href="${url}">`,
        `<link rel="alternate" hreflang="es" href="${SITIO}/">`,
        `<link rel="alternate" hreflang="en" href="${SITIO}/en/">`,
        `<link rel="alternate" hreflang="x-default" href="${SITIO}/">`,
        `<meta name="robots" content="index, follow, max-image-preview:large">`,
        `<meta name="theme-color" content="#0B0B0C">`,
        `<meta name="author" content="Teire">`,
        `<meta property="og:type" content="website">`,
        `<meta property="og:locale" content="${T.locale}">`,
        `<meta property="og:locale:alternate" content="${L === "es" ? "en_US" : "es_AR"}">`,
        `<meta property="og:site_name" content="Teire">`,
        `<meta property="og:title" content="${esc(T.titulo)}">`,
        `<meta property="og:description" content="${esc(T.corta)}">`,
        `<meta property="og:url" content="${url}">`,
        `<meta property="og:image" content="${T.imagen}">`,
        `<meta property="og:image:width" content="1200">`,
        `<meta property="og:image:height" content="630">`,
        `<meta property="og:image:alt" content="${esc(T.imagenAlt)}">`,
        `<meta name="twitter:card" content="summary_large_image">`,
        `<meta name="twitter:title" content="${esc(T.titulo)}">`,
        `<meta name="twitter:description" content="${esc(T.corta)}">`,
        `<meta name="twitter:image" content="${T.imagen}">`,
        `<link rel="icon" href="/icono.svg" type="image/svg+xml">`,
        `<link rel="icon" href="/img/icono-32.png" type="image/png" sizes="32x32">`,
        `<link rel="apple-touch-icon" href="/img/icono-180.png">`,
        `<link rel="preload" href="/assets/fuentes/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`,
        `<link rel="preload" href="/assets/fuentes/playfair-display-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>`,
        `<link rel="preload" href="/assets/fuentes/material-symbols-rounded.woff2" as="font" type="font/woff2" crossorigin>`,
        `<script>try{if(localStorage.getItem('tema-sitio')==='oscuro')document.documentElement.dataset.tema='oscuro'}catch(e){}</script>`,
        ir,
        `<script type="application/ld+json">\n${JSON.stringify(datos, null, 2).replace(/</g, "\\u003c")}\n</script>`,
    ].filter(Boolean).join("\n");
};

// ---------------------------------------------------------------- script de la página
const script = (L) => {
    const T = TEXTOS[L];
    const qa = FAQ.map((f) => ({ k: f.k, q: f.q[L], a: f.a[L] }));
    const msg = { saludo: T.saludo, nada: T.nada, campo: T.campo, boton: T.boton, titulo: T.tituloPanel, cerrar: T.cerrar, enviar: T.enviar, pie: T.pie };
    return `<script>
(() => {
  const QA = ${jsonEnHtml(qa)};
  const SUGERIDAS = ${JSON.stringify(SUGERIDAS)};
  const MSG = ${jsonEnHtml(msg)};
  const DESCARGAR = ${JSON.stringify({ para: T.descargar, iphone: T.iphone, iphoneUrl: T.iphoneUrl })};
  const REPO = 'https://github.com/codewtato/teire-descargas/releases';

  // Tema claro / oscuro (se recuerda)
  const raiz = document.documentElement;
  const botonTema = document.getElementById('tema');
  const pintarTema = () => { if (botonTema && botonTema.firstElementChild) botonTema.firstElementChild.textContent = raiz.dataset.tema === 'oscuro' ? 'light_mode' : 'dark_mode'; };
  if (botonTema) {
    botonTema.addEventListener('click', () => {
      raiz.dataset.tema = raiz.dataset.tema === 'oscuro' ? '' : 'oscuro';
      try { localStorage.setItem('tema-sitio', raiz.dataset.tema === 'oscuro' ? 'oscuro' : 'claro'); } catch (e) {}
      pintarTema();
    });
    pintarTema();
  }

  // Idioma: quien elige con ES · EN no vuelve a ser redirigida
  document.querySelectorAll('.idioma a').forEach((a) => a.addEventListener('click', () => { try { localStorage.setItem('idioma-sitio', a.dataset.lang); } catch (e) {} }));

  // Pestañas con teclado (Enter o Espacio sobre cada pastilla)
  document.querySelectorAll('.pills label[for]').forEach((lbl) => {
    lbl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const inp = document.getElementById(lbl.getAttribute('for'));
        if (inp) { inp.checked = true; inp.dispatchEvent(new Event('change')); }
      }
    });
  });

  // Flechas conectadas exactamente desde el centro de cada puntito conector hasta el borde del destino
  function trazarCurva(cont, desdeEl, hastaEl, ladoDestino, pathEl, headEl, lblEl) {
    if (!cont || !desdeEl || !hastaEl || !pathEl) return;
    const rc = cont.getBoundingClientRect();
    const r1 = desdeEl.getBoundingClientRect();
    const r2 = hastaEl.getBoundingClientRect();
    if (!rc.width || !r1.width || !r2.width) {
      pathEl.style.display = 'none';
      if (headEl) headEl.style.display = 'none';
      if (lblEl) lblEl.style.display = 'none';
      return;
    }
    pathEl.style.display = '';
    if (headEl) headEl.style.display = '';
    if (lblEl) lblEl.style.display = '';

    const x1 = r1.left - rc.left + r1.width / 2;
    const y1 = r1.top - rc.top + r1.height / 2;
    let x2, y2, cx1, cy1, cx2, cy2, head;

    if (ladoDestino === 'left') {
      x2 = r2.left - rc.left;
      y2 = r2.top - rc.top + r2.height / 2;
      const dx = Math.max(36, Math.abs(x2 - x1) * 0.5);
      cx1 = x1 + dx; cy1 = y1;
      cx2 = x2 - dx; cy2 = y2;
      head = 'M ' + (x2 - 8).toFixed(1) + ' ' + (y2 - 5.5).toFixed(1) + ' L ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' L ' + (x2 - 8).toFixed(1) + ' ' + (y2 + 5.5).toFixed(1);
    } else {
      x2 = r2.left - rc.left + r2.width * 0.52;
      y2 = r2.top - rc.top;
      cx1 = x1 + 44; cy1 = y1;
      cx2 = x2;      cy2 = y2 - 54;
      head = 'M ' + (x2 - 5.5).toFixed(1) + ' ' + (y2 - 8).toFixed(1) + ' L ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' L ' + (x2 + 5.5).toFixed(1) + ' ' + (y2 - 8).toFixed(1);
    }

    const d = 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' C ' + cx1.toFixed(1) + ' ' + cy1.toFixed(1) + ', ' + cx2.toFixed(1) + ' ' + cy2.toFixed(1) + ', ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
    pathEl.setAttribute('d', d);
    if (headEl) headEl.setAttribute('d', head);

    if (lblEl) {
      const mx = 0.125 * x1 + 0.375 * cx1 + 0.375 * cx2 + 0.125 * x2;
      const my = 0.125 * y1 + 0.375 * cy1 + 0.375 * cy2 + 0.125 * y2;
      lblEl.style.left = mx.toFixed(1) + 'px';
      lblEl.style.top = my.toFixed(1) + 'px';
    }
    return d;
  }

  function actualizarFlechas() {
    const hero = document.getElementById('heroLona');
    const svgHero = document.getElementById('svgHero');
    if (hero && svgHero) {
      const r = hero.getBoundingClientRect();
      if (r.width && r.height) {
        svgHero.setAttribute('viewBox', '0 0 ' + r.width.toFixed(1) + ' ' + r.height.toFixed(1));
        trazarCurva(hero, document.getElementById('dotTarjetaHero'), document.getElementById('grafCargaHero'), 'top', document.getElementById('pathHero1'), document.getElementById('headHero1'), document.getElementById('lblHero1'));
        trazarCurva(hero, document.getElementById('dotNotaHero'), document.getElementById('docDeployHero'), 'top', document.getElementById('pathHero2'), document.getElementById('headHero2'), document.getElementById('lblHero2'));
      }
    }
    const s3 = document.getElementById('stageS3');
    const svgS3 = document.getElementById('svgS3');
    if (s3 && svgS3) {
      const r3 = s3.getBoundingClientRect();
      if (r3.width && r3.height) {
        svgS3.setAttribute('viewBox', '0 0 ' + r3.width.toFixed(1) + ' ' + r3.height.toFixed(1));
        const d3 = trazarCurva(s3, document.getElementById('dotS3'), document.getElementById('s3Dest'), 'left', document.getElementById('pathS3Base'), document.getElementById('headS3'), document.getElementById('lblS3'));
        const pulso = document.getElementById('pathS3Pulso');
        if (d3 && pulso) pulso.setAttribute('d', d3);
      }
    }
  }

  actualizarFlechas();
  window.addEventListener('load', actualizarFlechas);
  window.addEventListener('resize', actualizarFlechas);
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(actualizarFlechas);
    const h = document.getElementById('heroLona');
    const s = document.getElementById('stageS3');
    if (h) ro.observe(h);
    if (s) ro.observe(s);
  }

  // Descargas: el botón grande reconoce tu sistema y baja directo el instalador de la última versión
  const ua = navigator.userAgent;
  const esIphone = /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  const so = esIphone ? 'iphone' : /android/i.test(ua) ? 'android' : /windows/i.test(ua) ? 'windows' : /linux|x11|cros/i.test(ua) ? 'linux' : 'otro';
  const NOMBRES = { windows: 'Windows', android: 'Android', linux: 'Linux' };
  document.querySelectorAll('[data-descargar]').forEach((b) => {
    const texto = b.querySelector('[data-texto]') || b;
    if (so === 'iphone') { texto.textContent = DESCARGAR.iphone; b.href = DESCARGAR.iphoneUrl; }
    else if (NOMBRES[so]) { texto.textContent = DESCARGAR.para + NOMBRES[so]; b.href = so === 'android' ? REPO + '/download/android/Teire.apk' : REPO + '/latest'; }
  });
  fetch('https://api.github.com/repos/codewtato/teire-descargas/releases/latest')
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((v) => {
      const archivos = v.assets || [];
      const buscar = (fin) => archivos.find((a) => a.name.toLowerCase().endsWith(fin));
      const clave = { windows: 'setup.exe', linux: '.appimage' }[so];
      const propio = clave && buscar(clave);
      if (propio) document.querySelectorAll('[data-descargar]').forEach((b) => (b.href = propio.browser_download_url));
      document.querySelectorAll('[data-buscar]:not([data-buscar=".apk"])').forEach((a) => { const f = buscar(a.dataset.buscar.toLowerCase()); if (f) a.href = f.browser_download_url; });
    })
    .catch(() => {});

  // Preguntá: responde con lo que dice el sitio (sin servidor, sin IA)
  const sacarAcentos = (t) => t.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '');
  const mensajes = document.getElementById('preg-msgs');
  const poner = (html, yo) => { const d = document.createElement('div'); d.className = 'preg-m' + (yo ? ' yo' : ''); d.innerHTML = html; mensajes.appendChild(d); mensajes.scrollTop = mensajes.scrollHeight; return d; };
  const escapar = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const responder = (texto) => {
    const limpio = sacarAcentos(texto);
    let mejor = null, puntaje = 0;
    for (const x of QA) { const p = x.k.reduce((a, k) => a + (limpio.includes(sacarAcentos(k)) ? 1 : 0), 0); if (p > puntaje) { puntaje = p; mejor = x; } }
    poner(mejor ? escapar(mejor.a) : MSG.nada);
  };
  const caja = document.createElement('div'); caja.className = 'preg-sug';
  SUGERIDAS.forEach((i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = QA[i].q; b.addEventListener('click', () => { poner(escapar(QA[i].q), true); poner(escapar(QA[i].a)); }); caja.appendChild(b); });
  const panel = document.getElementById('preg-panel');
  const btnPreg = document.getElementById('preg-abrir');
  const campo = document.getElementById('preg-campo');
  document.getElementById('preg-btn-txt').textContent = MSG.boton;
  document.getElementById('preg-tit').textContent = MSG.titulo;
  panel.setAttribute('aria-label', MSG.titulo);
  document.getElementById('preg-cerrar').setAttribute('aria-label', MSG.cerrar);
  campo.placeholder = MSG.campo;
  document.querySelector('#preg-form button').setAttribute('aria-label', MSG.enviar);
  document.getElementById('preg-pie').textContent = MSG.pie;
  poner(MSG.saludo); mensajes.appendChild(caja);
  const abrir = () => { panel.classList.add('abierto'); btnPreg.style.display = 'none'; campo.focus(); };
  btnPreg.addEventListener('click', abrir);
  document.getElementById('preg-cerrar').addEventListener('click', () => { panel.classList.remove('abierto'); btnPreg.style.display = ''; });
  document.getElementById('preg-form').addEventListener('submit', (e) => { e.preventDefault(); const t = campo.value.trim(); if (!t) return; poner(escapar(t), true); campo.value = ''; responder(t); });
  if (location.hash === '#preguntar') abrir();
})();
</script>`;
};

// ---------------------------------------------------------------- armado
const armar = (L) => {
    // En inglés: se saca el bloque en español, se traduce lo demás (sin tocar el bloque que ya está en inglés) y se quitan las marcas.
    let html = plantilla;
    if (L === "en") {
        html = html.replace(/<!--solo:es-->\n?[\s\S]*?<!--\/solo-->\n?/g, "");
        html = traducir(html).replace(/<!--\/?solo(:en)?-->\n?/g, "");
    } else {
        html = soloIdioma(html, L);
    }
    const faqHtml = FAQ.map((f, i) => `    <details${i === 0 ? " open" : ""}><summary>${esc(f.q[L])}</summary><p>${esc(f.a[L])}</p></details>`).join("\n");
    return html
        .replace("{{HEAD}}", () => head(L))
        .replace("{{LANG}}", L)
        .replaceAll("{{HOME}}", L === "es" ? "/" : "/en/")
        .replace("{{ES_ACTUAL}}", L === "es" ? 'aria-current="true"' : "")
        .replace("{{EN_ACTUAL}}", L === "en" ? 'aria-current="true"' : "")
        .replace("{{FAQ}}", () => faqHtml)
        .replace("{{SCRIPT}}", () => script(L));
};

writeFileSync(join(docs, "index.html"), armar("es"));
mkdirSync(join(docs, "en"), { recursive: true });
writeFileSync(join(docs, "en", "index.html"), armar("en"));

if (faltan.size) {
    console.log(`\nFalta traducir al inglés (agregalo a scripts/sitio/en.json):\n- ${[...faltan].join("\n- ")}`);
} else {
    console.log("Listo: docs/index.html y docs/en/index.html, sin textos sin traducir.");
}
