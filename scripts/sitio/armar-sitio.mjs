// Arma la portada de useteire.app en español (docs/index.html) y en inglés (docs/en/index.html).
// Uso, desde la raíz del repo:  node scripts/sitio/armar-sitio.mjs
//
// Qué se edita y dónde:
//   - plantilla.html : el diseño y los textos en español.
//   - en.json        : cada texto en español de la plantilla → su versión en inglés.
//   - logos.svg      : los logos de los agentes.
//   - docs/assets/web: los guiones de la portada (Pepi 3D, la gota que se transforma, los sonidos y las escenas).
//   - este archivo   : las preguntas frecuentes (en los dos idiomas), el <head> y los datos para buscadores.
// Lo que se cambia en un idioma se cambia en el otro: si falta una traducción, el script avisa al terminar.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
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
        imagenAlt: "Pepi, la mascota de Teire, con los cursores de una persona y de agentes de IA alrededor. Creá con tu gente y tus agentes.",
        locale: "es_AR",
        imagen: `${SITIO}/img/compartir-pepi.jpg`,
        issues: "https://github.com/codewtato/teire-descargas/issues",
        appDesc: "Espacio colaborativo en vivo con notas, listas, tableros kanban con fotos, bocetos HTML, documentos Markdown, gráficos, archivos, flechas con texto y agentes de IA (MCP) coordinados por roles, más una isla arriba de tu pantalla en Windows y Linux con tu día, música con letra, foco, hábitos, escenas y amigos. Gratis para Windows, Linux, Android e iPhone.",
        faqAbierta: true,
    },
    en: {
        titulo: "Teire: your live Space with your people and AI agents, plus your day on an island",
        descripcion: "A borderless canvas with notes, kanban boards, HTML sketches, docs, charts, arrows and AI agents working live, plus an island at the top of your screen. Free for Windows, Linux, Android and iPhone.",
        corta: "Your Space to build with your people and your AI agents, plus an island at the top of your screen that looks after the rest of your day. Free.",
        imagenAlt: "Pip, the Teire mascot, surrounded by the cursors of a person and AI agents. Build with your people and your agents.",
        locale: "en_US",
        imagen: `${SITIO}/img/compartir-pepi-en.jpg`,
        issues: "https://github.com/codewtato/teire-downloads/issues",
        appDesc: "Live collaborative Space with notes, lists, kanban boards with photos, HTML sketches, Markdown docs, charts, files, labeled arrows and AI agents (MCP) coordinated by roles, plus an island at the top of your screen on Windows and Linux with your day, music with lyrics, focus, habits, scenes and friends. Free for Windows, Linux, Android and iPhone.",
    },
};

// ---------------------------------------------------------------- preguntas frecuentes (página, buscadores y botón Preguntá)
// k = palabras que el botón Preguntá busca en lo que escribe la persona (en los dos idiomas).
const FAQ = [
    { k: ["espacio", "lona", "cuantos", "tres", "cinco", "kanban", "flecha", "space", "canvas", "how many", "board", "arrow"],
      q: { es: "¿Qué es un Espacio y cuántos puedo crear gratis?", en: "What is a Space, and how many can I create for free?" },
      a: { es: "Un Espacio es una lona sin bordes para organizar proyectos, estudios o viajes con notas, tableros kanban, bocetos HTML, documentos, gráficos, archivos y flechas con texto, junto con personas y agentes de IA en vivo. Con tu cuenta gratis podés crear hasta 3 Espacios propios (5 con Premium) y entrar sin límite a todos los que te compartan. En la compu podés tener dos abiertos a la vez, cada uno con su chat.", en: "A Space is a borderless canvas to organize projects, study work or trips with notes, kanban boards, HTML sketches, docs, charts, files and labeled arrows, live with people and AI agents. With a free account you can create up to 3 Spaces of your own (5 with Premium) and join as many shared Spaces as people invite you to. On your computer you can keep two open at once, each with its own chat." } },
    { k: ["invitar", "link", "24", "whatsapp", "sin cuenta", "invitado", "invite", "guest", "without account"],
      q: { es: "¿Cómo invito a alguien que no usa Teire?", en: "How do I invite someone who doesn't use Teire?" },
      a: { es: "Adentro del Espacio tocás Compartir y creás un link de 24 horas (para mirar o para editar). Quien lo abra entra directo desde el navegador, sin crearse cuenta ni instalar nada, y podés cerrar el link cuando quieras.", en: "Inside your Space tap Share and create a 24-hour link (view-only or can edit). Anyone who opens it joins straight from their browser without creating an account or installing anything, and you can close the link whenever you want." } },
    { k: ["agente", "ia", "mcp", "claude", "codex", "antigravity", "grok", "cursor", "gemini", "jefe", "rol", "repartir", "permiso", "te necesitan", "agent", "ai", "chief", "role", "split", "permission", "needs you"],
      q: { es: "¿Cómo trabajan los agentes de IA dentro de un Espacio?", en: "How do AI agents work inside a Space?" },
      a: { es: "Desde Ajustes → Agentes de IA activás el puente local MCP y copiás el comando listo para Claude Code, Codex, Antigravity, Gemini, Grok o Cursor. Entran con el logo de su empresa, leen la Guía del Espacio, reciben roles (como Jefe, Diseño o Revisión), proponen cómo repartirse las tarjetas según el plan que les queda, hacen preguntas con botones en «Te necesitan» y hasta podés aprobar permisos de Claude Code desde Teire.", en: "From Settings → AI agents you turn on the local MCP bridge and copy the ready-made command for Claude Code, Codex, Antigravity, Gemini, Grok or Cursor. They join with their company logo, read the Space Guide, take roles (like Chief, Design or Review), propose how to split kanban cards based on remaining plan quota, ask button questions in “Needs you”, and even let you approve Claude Code permissions right from Teire." } },
    { k: ["turno", "noche", "dormir", "mientras duermo", "night", "shift", "sleep", "overnight"],
      q: { es: "¿Mis agentes pueden trabajar mientras duermo?", en: "Can my agents work while I sleep?" },
      a: { es: "Sí, con el Turno noche. Elegís las tarjetas, qué agentes trabajan, hasta qué hora y cuánto de su plan pueden usar. Las hacen de a una y a la mañana aprobás o devolvés cada una. Se arma en la compu, que tiene que quedar prendida con Teire y las charlas de tus agentes abiertas. Tenés una noche de prueba gratis y después va con Premium.", en: "Yes, with Night shift. You pick the cards, which agents work, until what time and how much of their plan they can use. They work through them one by one, and in the morning you approve each one or send it back. You set it up on your computer, which has to stay on with Teire and your agents' chats open. You get one free trial night, and after that it comes with Premium." } },
    { k: ["gratis", "cuesta", "precio", "pagar", "premium", "free", "cost", "price", "pay"],
      q: { es: "¿Teire es gratis? ¿Qué suma Premium?", en: "Is Teire free? What does Premium add?" },
      a: { es: "Sí, todo lo esencial viene gratis: 3 Espacios propios, agentes de IA, la isla, tareas, calendario, hábitos y listas compartidas. Teire Premium es opcional y suma el Turno noche (tus agentes hacen las tarjetas que dejás en fila mientras dormís), el Guardarropa de Pepi, con 11 prendas y 12 outfits en 3D, 5 Espacios propios en vez de 3, temas para toda la app (o armás el tuyo con tus colores), colores con vidrio para la isla y 60 pedidos por día a Pepi IA en vez de 20.", en: "Yes, everything essential is free: 3 Spaces of your own, AI agents, the island, tasks, calendar, habits and shared lists. Teire Premium is optional and adds Night shift (your agents work through the cards you line up while you sleep), Pip's wardrobe, with 11 pieces and 12 outfits in 3D, 5 Spaces of your own instead of 3, themes for the whole app (or build your own from your colors), color and glass styles for the island, and 60 daily Pip AI requests instead of 20." } },
    { k: ["isla", "linux", "fedora", "gnome", "celular", "android", "pantalla completa", "island", "phone", "fullscreen"],
      q: { es: "¿La isla anda en Linux y cómo se ve el Espacio en el celular?", en: "Does the island work on Linux, and how do Spaces look on phones?" },
      a: { es: "La isla funciona en Windows y en Linux (probada en Fedora con GNOME), con cuenta. En Android e iPhone tenés toda la app y el Espacio abre a pantalla completa para moverte con un dedo, hacer zoom con dos y contestar a tus agentes al paso.", en: "The island works on Windows and Linux (tested on Fedora with GNOME), with an account. On Android and iPhone you get the full app and Spaces open full-screen so you can pan with one finger, pinch to zoom, and reply to your agents on the go." } },
    { k: ["escena", "pestaña", "personalizar", "elegir", "comando", "scene", "tabs", "customize", "choose", "command"],
      q: { es: "¿Puedo elegir qué pestañas muestra la isla y armar Escenas?", en: "Can I choose which tabs the island shows and build Scenes?" },
      a: { es: "Sí. Con el botón de ajustes de la isla prendés y apagás las pestañas que quieras («Te necesitan», Agentes, Hoy, Música con letra, Foco, Amigos, Notas, Guardados o Apps). En Apps armás tus Escenas para abrir varias aplicaciones con un toque, y el campo de notas funciona como barra de comandos.", en: "Yes. With the island's settings button you turn tabs on and off (“Needs you”, Agents, Today, Music with lyrics, Focus, Friends, Notes, Saved or Apps). In Apps you build Scenes to launch several apps in one tap, and the notes field works as a command bar." } },
    { k: ["cuenta", "registr", "login", "entrar", "sin internet", "offline", "account", "sign", "register"],
      q: { es: "¿Necesito una cuenta o internet para usar Teire?", en: "Do I need an account or internet to use Teire?" },
      a: { es: "No. Sin cuenta tus notas y tareas quedan solo en tu equipo y funcionan sin internet. Con cuenta (correo, Google, Discord o GitHub) sincronizás entre tus dispositivos, usás la isla y compartís Espacios y listas. Si se te corta internet en un Espacio, lo que hacés queda en tu equipo y se sube solo cuando vuelve.", en: "No. Without an account your notes and tasks stay on your device only and work offline. With an account (email, Google, Discord or GitHub) you sync across devices, use the island, and share Spaces and lists. If you lose your connection in a Space, what you do stays on your device and syncs on its own once you're back online." } },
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
    { k: ["ingles", "english", "idioma", "language", "voz", "voice", "oye teire", "teire ia", "teire ai", "pepi ia", "pip ai", "pepi", "pip"],
      q: { es: "¿Teire está en inglés? ¿Y Pepi IA?", en: "Is Teire available in English? What about Pip AI?" },
      a: { es: "Toda la app, los Espacios y la isla están en español y en inglés (Pepi se llama Pip en inglés). Pepi IA, la asistente por voz y órdenes «Oye Teire», por ahora funciona solo en español.", en: "The whole app, Spaces and the island are in Spanish and English (Pepi is called Pip in English). Pip AI, the “Oye Teire” voice and command assistant, works in Spanish only for now." } },
];

// ---------------------------------------------------------------- utilidades
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const faltan = new Set();

// Pasa al inglés cada texto de la plantilla (y sus atributos) con el diccionario.
const traducir = (html) => {
    const partes = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>)/g);
    let enIcono = false;
    let enBloqueEn = false;
    // Nombres propios, fragmentos de código, letras de canciones y marcadores: no se traducen.
    const igual = new Set([
        "teire", "Teire", "Windows", "Linux", "Android", "Premium", "plantilla.html", ".pdf", "Leo", "Juli", "Claude", "Spotify", "Soda Stereo", "© 2026 Teire · useteire.app ·", "Tus", "cosas", "son", "tuyas,", "importante",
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
        `<meta name="theme-color" content="#080C0A">`,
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
        `<link rel="icon" href="/icono.svg?v=2" type="image/svg+xml">`,
        `<link rel="icon" href="/img/icono-32.png?v=2" type="image/png" sizes="32x32">`,
        `<link rel="apple-touch-icon" href="/img/icono-180.png?v=2">`,
        `<link rel="preload" href="/assets/fuentes/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`,
        `<link rel="preload" href="/assets/fuentes/playfair-display-latin-600-italic.woff2" as="font" type="font/woff2" crossorigin>`,
        ir,
        `<script type="application/ld+json">\n${JSON.stringify(datos, null, 2).replace(/</g, "\\u003c")}\n</script>`,
    ].filter(Boolean).join("\n");
};

// ---------------------------------------------------------------- piezas de la portada
const assets = join(docs, "assets");
const leer = (ruta) => readFileSync(join(assets, ruta), "utf8").replace(/\r\n/g, "\n");
// Los archivos llevan una marca de su contenido: si cambian, el navegador no usa el viejo guardado.
const conMarca = (ruta) => `/assets/${ruta}?v=${createHash("sha256").update(readFileSync(join(assets, ruta))).digest("hex").slice(0, 8)}`;
const letra = (familia, estilo, peso, archivo, muestra = "swap") =>
    `@font-face{font-family:'${familia}';font-style:${estilo};font-weight:${peso};font-display:${muestra};src:url(/assets/fuentes/${archivo}.woff2) format('woff2')}`;
const FUENTES = [
    letra("Playfair Display", "normal", "600", "playfair-display-latin-600-normal"),
    letra("Playfair Display", "italic", "600 700", "playfair-display-latin-600-italic"),
    letra("Playfair Display", "normal", "700", "playfair-display-latin-700-normal"),
    letra("Inter", "normal", "100 900", "inter-latin-wght-normal"),
    letra("Caveat", "normal", "600", "caveat-latin-600-normal"),
].join("\n");
const LOGO = `<svg viewBox="5 4.5 90 90" aria-hidden="true"><path fill="currentColor" d="M48.44 7.79Q50 6.89 51.56 7.79L83.28 26.1Q84.84 27 83.28 27.9L51.56 46.21Q50 47.11 48.44 46.21L16.72 27.9Q15.16 27 16.72 26.1ZM85.78 32.23Q87.34 31.33 87.34 33.13L87.34 69.76Q87.34 71.56 85.78 72.46L54.06 90.77Q52.5 91.67 52.5 89.87L52.5 53.24Q52.5 51.44 54.06 50.54ZM12.66 33.13Q12.66 31.33 14.22 32.23L26.42 39.27Q27.98 40.17 27.98 41.97L27.98 78.6Q27.98 80.4 26.42 79.5L14.22 72.46Q12.66 71.56 12.66 69.76ZM32.98 44.86Q32.98 43.06 34.54 43.96L45.94 50.54Q47.5 51.44 47.5 53.24L47.5 68.25Q47.5 70.05 45.94 69.15L34.54 62.57Q32.98 61.67 32.98 59.87Z"/></svg>`;
const cara = (k) => `<i class="ia ia-${k}" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#ico-${k === "gemini" ? "google" : k}"/></svg></i>`;
const CARAS_CSS = ".ia{display:inline-grid;place-items:center;flex:none;width:1.7em;height:1.7em;border-radius:32%;font-style:normal;vertical-align:-.45em}.ia svg{width:72%;height:72%;display:block}.ia-claude{background:#D97757}.ia-google{background:#fff;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}.ia-gemini{background:#0E1530;box-shadow:inset 0 0 0 1px rgba(140,170,255,.35)}.ia-openai,.ia-grok,.ia-cursor{background:#0D0D0F;box-shadow:inset 0 0 0 1px #3A3A42}";
const GUIONES = ["pepi-web.js", "web/pepi3d.js", "web/gota.js", "web/sonidos.js", "web/portada.js"];
// Cada página en español tiene su par en inglés.
const PARES = {
    "/iphone/": "/en/iphone/", "/extension/": "/en/extension/", "/alternativa-google-keep/": "/en/google-keep-alternative/", "/notas-compartidas/": "/en/shared-notes/",
    "/privacidad/": "/en/privacy/", "/terminos/": "/en/terms/", "/arrepentimiento/": "/en/withdrawal/",
    "https://github.com/codewtato/teire-descargas/issues": "https://github.com/codewtato/teire-downloads/issues",
};
// En las letras gigantes la «r» se pega con la que sigue si es recta: se le da un poco de aire.
const conAire = (html) => {
    const r = (t) => t.replace(/(<em>.*?<\/em>|<[^>]*>)|r(?=[bhiklmnpru])/g, (m, x) => x || '<i class="kr">r</i>');
    return html.replace(/<h[12]\b[^>]*>.*?<\/h[12]>|<div class="pal-p".*?<\/div>/g, r).replace(/(<article class="uso.*?)(<h3>.*?<\/h3>)/gs, (_, a, b) => a + r(b));
};

// ---------------------------------------------------------------- armado
const armar = (L) => {
    let html = plantilla.replace(/\{\{ia:(\w+)\}\}/g, (_, k) => cara(k));
    if (L === "en") {
        html = traducir(html);
        // Esta frase se prende palabra por palabra: va entera.
        html = html.replace(/(<h2 id="frase">).*?(<\/h2>)/s, (_, a, b) => a + ["Your", "stuff", "is", "<em>yours,</em>", "and", "what", "matters", "is", "<em>free.</em>"].map((x) => `<span>${x}</span>`).join(" ") + b);
        for (const [es, en] of Object.entries(PARES)) html = html.replaceAll(`href="${es}"`, `href="${en}"`);
    }
    const faqHtml = FAQ.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(f.q[L])}</summary><p>${esc(f.a[L])}</p></details>`).join("\n");
    return conAire(html)
        .replaceAll("{{T}}", LOGO)
        .replace("{{HEAD}}", () => head(L))
        .replace("{{LANG}}", L)
        .replace("{{FUENTES}}", FUENTES)
        .replace("{{SIMBOLOS}}", letra("Material Symbols Rounded", "normal", "100 700", "iconos-teire", "block"))
        .replace("{{IA_CSS}}", CARAS_CSS)
        .replace("{{PEPI_CSS}}", () => leer("pepi-web.css"))
        .replace("{{DEFS}}", () => readFileSync(join(aca, "logos.svg"), "utf8").trim())
        .replace("{{OTRO_IDIOMA}}", L === "es" ? '<a class="ch" href="/en/" hreflang="en" lang="en" data-lang="en">English</a>' : '<a class="ch" href="/" hreflang="es" lang="es" data-lang="es">Español</a>')
        .replace("{{FAQ}}", () => faqHtml)
        .replace("{{ROPA3D}}", conMarca("web/ropa3d.js"))
        .replace("{{GUIONES}}", GUIONES.map((g) => `<script defer src="${conMarca(g)}"></script>`).join("\n"));
};

writeFileSync(join(docs, "index.html"), armar("es"));
mkdirSync(join(docs, "en"), { recursive: true });
writeFileSync(join(docs, "en", "index.html"), armar("en"));

if (faltan.size) {
    console.log(`\nFalta traducir al inglés (agregalo a scripts/sitio/en.json):\n- ${[...faltan].join("\n- ")}`);
} else {
    console.log("Listo: docs/index.html y docs/en/index.html, sin textos sin traducir.");
}
