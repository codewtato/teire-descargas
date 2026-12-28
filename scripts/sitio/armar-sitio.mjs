// PORTADA ANTERIOR (hasta diciembre de 2026). La de ahora se arma con armar-portada.mjs, desde la carpeta portada/.
// Este script queda de archivo y no corre, para que no pise la nueva.
if (!process.argv.includes("--anterior")) {
    console.error("Esta es la portada anterior. La de ahora se arma con: node scripts/sitio/armar-portada.mjs");
    process.exit(1);
}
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
    {
        q: { es: "¿Qué es un Espacio?", en: "What is a Space?" },
        a: { es: "Una lona sin bordes para organizar proyectos, estudios o viajes con notas, tableros kanban, documentos, bocetos HTML, gráficos y flechas, junto con tu gente y tus agentes de IA en vivo. Gratis podés crear hasta 3 Espacios propios (5 con Premium) y entrar sin límite a los que te compartan.", en: "A borderless canvas to organize projects, study work or trips with notes, kanban boards, docs, HTML sketches, charts and arrows, live with your people and your AI agents. For free you can create up to 3 Spaces of your own (5 with Premium) and join as many shared Spaces as you like." },
    },
    {
        q: { es: "¿Cómo invito a alguien que no usa Teire?", en: "How do I invite someone who doesn't use Teire?" },
        a: { es: "Adentro del Espacio tocás Compartir y creás un link de 24 horas, para mirar o para editar. Quien lo abra entra directo desde el navegador, sin crearse cuenta ni instalar nada, y podés cerrar el link cuando quieras.", en: "Inside your Space tap Share and create a 24-hour link, to view or to edit. Anyone who opens it joins straight from their browser without creating an account or installing anything, and you can close the link whenever you want." },
    },
    {
        q: { es: "¿Cómo trabajan los agentes de IA en un Espacio?", en: "How do AI agents work in a Space?" },
        a: { es: "Desde Ajustes → Agentes de IA activás el puente local MCP y copiás el comando listo para Claude Code, Codex, Antigravity, Gemini, Grok o Cursor. Entran al Espacio, leen su Guía, se reparten las tarjetas y te preguntan con botones cuando necesitan una decisión tuya.", en: "From Settings → AI agents you turn on the local MCP bridge and copy the ready-made command for Claude Code, Codex, Antigravity, Gemini, Grok or Cursor. They join the Space, read its Guide, split the cards and ask you with buttons when they need a decision from you." },
    },
    {
        q: { es: "¿Teire gasta tokens?", en: "Does Teire use tokens?" },
        a: { es: "Teire no: las notas, los tableros, la isla y el chat con tu gente funcionan sin gastar tokens. Los que usan tokens son tus agentes, del plan que ya tenés, cuando leen o escriben. Por eso Teire les hace leer lo menos posible: un Espacio grande les llega en resumen (en uno nuestro, 93 % menos texto), los cambios en un tablero vuelven en una línea y cada mensaje despierta solo al agente que corresponde.", en: "Teire doesn't: notes, boards, the island and the chat with your people work without spending tokens. The ones that use tokens are your agents, from the plan you already have, when they read or write. That's why Teire makes them read as little as possible: a big Space reaches them as a summary (93% less text in one of ours), board changes come back as one line, and each message wakes only the right agent." },
    },
    {
        q: { es: "¿Teire es gratis? ¿Qué suma Premium?", en: "Is Teire free? What does Premium add?" },
        a: { es: "Sí, todo lo esencial es gratis: 3 Espacios propios, agentes de IA, la isla, tareas, calendario, hábitos y listas compartidas. Premium es opcional y suma el Turno noche (tus agentes hacen las tarjetas que dejás en fila mientras dormís), el Guardarropa de Pepi, 5 Espacios propios, temas para toda la app y 60 pedidos por día a Pepi IA en vez de 20.", en: "Yes, everything essential is free: 3 Spaces of your own, AI agents, the island, tasks, calendar, habits and shared lists. Premium is optional and adds Night shift (your agents work through the cards you line up while you sleep), Pip's wardrobe, 5 Spaces of your own, themes for the whole app and 60 daily Pip AI requests instead of 20." },
    },
    {
        q: { es: "¿En qué dispositivos anda?", en: "Which devices does it work on?" },
        a: { es: "En Windows y Linux, con la isla arriba de la pantalla. En Android, por ahora se instala como web: abrís useteire.app/app en Chrome y tocás «Agregar a la pantalla principal». En iPhone, abrís useteire.app/app en Safari y la agregás a la pantalla de inicio. También anda en cualquier navegador, sin instalar nada. Está en español y en inglés; Pepi IA, por ahora, solo en español.", en: "Windows and Linux, with the island at the top of your screen. On Android, for now it installs as a web app: open useteire.app/app in Chrome and tap “Add to Home screen”. On iPhone, open useteire.app/app in Safari and add it to your Home Screen. It also works in any browser, with nothing to install. It's in English and Spanish; Pip AI is Spanish only for now." },
    },
    {
        q: { es: "¿Necesito una cuenta o internet?", en: "Do I need an account or internet?" },
        a: { es: "No. Sin cuenta, tus notas y tareas quedan solo en tu equipo y funcionan sin internet. Con cuenta (correo, Google, Discord o GitHub) sincronizás entre tus dispositivos, usás la isla y compartís Espacios y listas. Si se corta internet, lo que hacés se sube solo cuando vuelve.", en: "No. Without an account your notes and tasks stay on your device only and work offline. With an account (email, Google, Discord or GitHub) you sync across devices, use the island, and share Spaces and lists. If you lose your connection, what you do syncs on its own once you're back online." },
    },
    {
        q: { es: "¿Qué hacen con mis datos?", en: "What do you do with my data?" },
        a: { es: "No mostramos publicidad, no usamos analíticas ni vendemos datos, y las notas con PIN se cifran en tu equipo antes de subirse. En un Espacio podés deshacer lo tuyo con Ctrl + Z, y el historial guarda 14 días para recuperar lo borrado.", en: "We show no ads, use no analytics and sell no data, and PIN notes are encrypted on your device before they sync. In a Space you can undo your own changes with Ctrl + Z, and history keeps 14 days so you can recover what was deleted." },
    },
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
        `<link rel="preload" href="/assets/fuentes/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`,
        `<link rel="preload" href="/assets/fuentes/geist-latin-wght-italic.woff2" as="font" type="font/woff2" crossorigin>`,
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
    letra("Geist", "normal", "100 900", "geist-latin-wght-normal"),
    letra("Geist", "italic", "100 900", "geist-latin-wght-italic"),
    letra("Playfair Display", "normal", "600", "playfair-display-latin-600-normal"),
    letra("Playfair Display", "italic", "600 700", "playfair-display-latin-600-italic"),
    letra("Playfair Display", "normal", "700", "playfair-display-latin-700-normal"),
    letra("Inter", "normal", "100 900", "inter-latin-wght-normal"),
    letra("Caveat", "normal", "600", "caveat-latin-600-normal"),
].join("\n");
const LOGO = `<svg viewBox="5 4.5 90 90" aria-hidden="true"><path fill="currentColor" d="M48.44 7.79Q50 6.89 51.56 7.79L83.28 26.1Q84.84 27 83.28 27.9L51.56 46.21Q50 47.11 48.44 46.21L16.72 27.9Q15.16 27 16.72 26.1ZM85.78 32.23Q87.34 31.33 87.34 33.13L87.34 69.76Q87.34 71.56 85.78 72.46L54.06 90.77Q52.5 91.67 52.5 89.87L52.5 53.24Q52.5 51.44 54.06 50.54ZM12.66 33.13Q12.66 31.33 14.22 32.23L26.42 39.27Q27.98 40.17 27.98 41.97L27.98 78.6Q27.98 80.4 26.42 79.5L14.22 72.46Q12.66 71.56 12.66 69.76ZM32.98 44.86Q32.98 43.06 34.54 43.96L45.94 50.54Q47.5 51.44 47.5 53.24L47.5 68.25Q47.5 70.05 45.94 69.15L34.54 62.57Q32.98 61.67 32.98 59.87Z"/></svg>`;
const cara = (k) => `<i class="ia ia-${k}" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#ico-${k === "gemini" ? "google" : k}"/></svg></i>`;
const CARAS_CSS = ".ia{display:inline-grid;place-items:center;flex:none;width:1.7em;height:1.7em;border-radius:32%;font-style:normal;vertical-align:-.45em}.ia svg{width:72%;height:72%;display:block}.ia-claude{background:#D97757}.ia-google{background:#fff;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}.ia-gemini{background:#0E1530;box-shadow:inset 0 0 0 1px rgba(140,170,255,.35)}.ia-openai,.ia-grok,.ia-cursor{background:#0D0D0F;box-shadow:inset 0 0 0 1px #3A3A42}";
const GUIONES = ["pepi-web.js", "web/pepi3d.js", "web/gota.js", "web/sonidos.js", "web/portada.js", "web/video.js"];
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

// Cada «Premium» suelto en un texto lleva el degradé del sello (los que ya están dentro del sello quedan como están).
const conDegrade = (html) => {
    const partes = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>)/g);
    return partes.map((p, i) => (p.startsWith("<") || partes[i - 1] === "<b>" ? p : p.replace(/\bPremium\b/g, '<span class="pm">Premium</span>'))).join("");
};

// ---------------------------------------------------------------- armado
const armar = (L) => {
    let html = plantilla.replace(/\{\{ia:(\w+)\}\}/g, (_, k) => cara(k));
    if (L === "en") {
        html = traducir(html);
        // Esta frase se prende palabra por palabra: va entera.
        html = html.replace(/(<h2 id="frase">).*?(<\/h2>)/s, (_, a, b) => a + ["Your", "stuff", "is", "<em>yours,</em>", "and", "what", "matters", "is", "<em>free.</em>"].map((x) => `<span>${x}</span>`).join(" ") + b);
        // El video y su foto tienen una versión por idioma.
        html = html.replaceAll("/video/espacio-es.mp4", "/video/espacio-en.mp4").replaceAll("/video/tapa-es.webp", "/video/tapa-en.webp");
        for (const [es, en] of Object.entries(PARES)) html = html.replaceAll(`href="${es}"`, `href="${en}"`);
    }
    const faqHtml = FAQ.map((f, i) => `<details${i === 0 ? " open" : ""}><summary><span>${conDegrade(esc(f.q[L]))}</span></summary><p>${conDegrade(esc(f.a[L]))}</p></details>`).join("\n");
    return conDegrade(conAire(html))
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
