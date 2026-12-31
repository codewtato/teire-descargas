// Arma las páginas de abajo del sitio, en español y en inglés, con el diseño de la portada:
//   privacidad, términos, arrepentimiento, iPhone, la extensión, notas compartidas y alternativa a Keep.
// También arma el mapa del sitio (docs/sitemap.xml) con todas las páginas y su par en el otro idioma.
// Uso, desde la raíz del repo:  node scripts/sitio/armar-paginas.mjs
//
// Los textos están en paginas-datos.mjs ([español, inglés] lado a lado). La portada se arma aparte (armar-sitio.mjs).
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PAGINAS, FECHA, FECHA_ISO } from "./paginas-datos.mjs";

const docs = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "docs");
const SITIO = "https://useteire.app";
// INTERRUPTOR DE LA EXTENSIÓN (tato, 19/12): mientras no esté en las tiendas, su página se arma pero no se enlaza (ni el pie
// ni el mapa del sitio) y no se indexa. Va junto con EXTENSION_PUBLICADA de la app (src/ui/extensionNavegador.ts).
const EXTENSION_PUBLICADA = false;
const escondida = (p) => p.id === "extension" && !EXTENSION_PUBLICADA;
const LANGS = ["es", "en"];
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const sinEtiquetas = (t) => t.replace(/<[^>]+>/g, "");

const ruta = (p, i) => (i === 0 ? `/${p.slug[0]}/` : `/en/${p.slug[1]}/`);
const home = (i) => (i === 0 ? "/" : "/en/");
const repo = ["teire-descargas", "teire-downloads"];

const T = [
    {
        locale: "es_AR", otro: "en_US", saltar: "Saltar al contenido", ultima: "Última actualización", enEstaPagina: "En esta página", lo: "Lo importante, en corto",
        descargar: "Descargar", principal: "Páginas", inicio: "Inicio",
        abrirNavegador: "Abrir en el navegador", anteriores: "Versiones anteriores", reportar: "Reportar un problema",
        aviso: "",
    },
    {
        locale: "en_US", otro: "es_AR", saltar: "Skip to content", ultima: "Last updated", enEstaPagina: "On this page", lo: "The short version",
        descargar: "Download", principal: "Pages", inicio: "Home",
        abrirNavegador: "Open in your browser", anteriores: "Previous versions", reportar: "Report a problem",
        aviso: "Courtesy translation. Teire is run from Argentina and these texts are governed by Argentine law: if the English and the Spanish versions differ, the Spanish version prevails.",
    },
];

const LOGO = `<svg viewBox="5 4.5 90 90" aria-hidden="true"><path fill="currentColor" d="M48.44 7.79Q50 6.89 51.56 7.79L83.28 26.1Q84.84 27 83.28 27.9L51.56 46.21Q50 47.11 48.44 46.21L16.72 27.9Q15.16 27 16.72 26.1ZM85.78 32.23Q87.34 31.33 87.34 33.13L87.34 69.76Q87.34 71.56 85.78 72.46L54.06 90.77Q52.5 91.67 52.5 89.87L52.5 53.24Q52.5 51.44 54.06 50.54ZM12.66 33.13Q12.66 31.33 14.22 32.23L26.42 39.27Q27.98 40.17 27.98 41.97L27.98 78.6Q27.98 80.4 26.42 79.5L14.22 72.46Q12.66 71.56 12.66 69.76ZM32.98 44.86Q32.98 43.06 34.54 43.96L45.94 50.54Q47.5 51.44 47.5 53.24L47.5 68.25Q47.5 70.05 45.94 69.15L34.54 62.57Q32.98 61.67 32.98 59.87Z"/></svg>`;

const enlaces = (html, i) =>
    html
        .replace(/\{\{pagina:([a-z-]+)\}\}/g, (_, id) => {
            const p = PAGINAS.find((x) => x.id === id);
            if (!p) throw new Error(`Link a una página que no existe: ${id}`);
            return ruta(p, i);
        })
        .replaceAll("{{home}}", home(i));

// La barra y el pie son los de la portada (scripts/sitio/plantilla.html): si cambia uno, cambian los dos.
const SECCIONES = [["#cosas", "Lo tuyo", "Your things"], ["#agentes", "Agentes", "Agents"], ["#video", "Video", "Video"], ["#preguntas", "Preguntas", "Questions"]];
const barra = (i, par) => `<header class="barra"><a class="logo" href="${home(i)}" aria-label="Teire, ${T[i].inicio.toLowerCase()}">${LOGO}teire</a>
<nav aria-label="${T[i].principal}">${SECCIONES.map(([a, ...n]) => `<a href="${home(i)}${a}">${n[i]}</a>`).join("")}</nav>
<a id="idi" href="${par}" hreflang="${LANGS[1 - i]}" lang="${LANGS[1 - i]}" aria-label="${i === 0 ? "Read in English" : "Leer en español"}">${LANGS[1 - i].toUpperCase()}</a><a class="btn p" href="${home(i)}#descargar">${T[i].descargar}</a></header>`;
const EN_EL_PIE = ["iphone", "alternativa-google-keep", "notas-compartidas", "privacidad", "terminos", "arrepentimiento", ...(EXTENSION_PUBLICADA ? ["extension"] : [])];
const pieDe = (i, id) => `<footer><span>© 2026 Teire</span><a href="/app/">${T[i].abrirNavegador}</a><a href="https://discord.gg/hpYhxMbStM">Discord</a>${EN_EL_PIE.map((x) => PAGINAS.find((q) => q.id === x)).map((q) => `<a href="${ruta(q, i)}"${q.id === id ? ' aria-current="page"' : ""}>${q.nav[i]}</a>`).join("")}<a href="https://github.com/codewtato/${repo[i]}/releases">${T[i].anteriores}</a><a href="https://github.com/codewtato/${repo[i]}/issues">${T[i].reportar}</a></footer>`;

const armar = (p, i) => {
    const t = T[i];
    const url = SITIO + ruta(p, i);
    const par = SITIO + ruta(p, 1 - i);
    const titulo = p.titulo[i], descripcion = p.descripcion[i], h1 = p.h1[i];
    const secciones = p.secciones.map(([id, tit, cuerpo]) => ({ id, titulo: tit[i], html: enlaces(cuerpo[i], i) }));
    const indice = secciones.map((s) => `<li><a href="#${s.id}">${esc(sinEtiquetas(s.titulo))}</a></li>`).join("");
    const cuerpo = secciones.map((s) => `<section id="${s.id}" aria-labelledby="t-${s.id}"><h2 id="t-${s.id}">${s.titulo}</h2>${s.html}</section>`).join("\n");
    const resumen = p.resumen.map((r) => `<li>${r[i]}</li>`).join("");
    const migas = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Teire", item: SITIO + home(i) },
        { "@type": "ListItem", position: 2, name: h1, item: url },
    ] };
    return `<!doctype html>
<html lang="${LANGS[i]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="${LANGS[i]}" href="${url}">
<link rel="alternate" hreflang="${LANGS[1 - i]}" href="${par}">
<link rel="alternate" hreflang="x-default" href="${SITIO + ruta(p, 0)}">
<meta name="robots" content="${escondida(p) ? "noindex, nofollow" : "index, follow"}">
<meta name="theme-color" content="#0B0B0C">
<meta property="og:type" content="article">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${t.otro}">
<meta property="og:site_name" content="Teire">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITIO}/img/${i === 0 ? "compartir-caja" : "compartir-caja-en"}.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icono.svg?v=2" type="image/svg+xml">
<link rel="icon" href="/img/icono-96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/img/icono-180.png?v=2">
<link rel="preload" href="/assets/fuentes/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/paginas.css?v=4">
<script type="application/ld+json">${JSON.stringify(migas).replace(/</g, "\\u003c")}</script>
</head>
<body>
<a class="saltar" href="#contenido">${t.saltar}</a>
${barra(i, ruta(p, 1 - i))}
<main id="contenido" class="legal">
  <h1>${h1}</h1>
  <p class="fecha">${t.ultima}: ${(p.fecha ?? FECHA)[i]}</p>${p.legal && t.aviso ? `\n  <p class="aviso-idioma"><span>${t.aviso} <a href="${ruta(p, 0)}" hreflang="es" lang="es">Read the Spanish version</a>.</span></p>` : ""}
  <div class="cuerpo">
    <nav class="indice" aria-label="${t.enEstaPagina}"><p>${t.enEstaPagina}</p><ol>${indice}</ol></nav>
    <article class="texto">
      <div class="resumen"><h2>${t.lo}</h2><ul>${resumen}</ul></div>
${cuerpo}
    </article>
  </div>
</main>
${pieDe(i, p.id)}
<script>document.getElementById('idi').addEventListener('click',function(){try{localStorage.setItem('idioma-sitio',this.lang)}catch(e){}})</script>
<script src="/assets/contar.js" defer></script>
</body>
</html>
`;
};

for (const p of PAGINAS) {
    for (const i of [0, 1]) {
        const carpeta = join(docs, ...ruta(p, i).split("/").filter(Boolean));
        mkdirSync(carpeta, { recursive: true });
        writeFileSync(join(carpeta, "index.html"), armar(p, i));
    }
}

// Las dos páginas de una sola pantalla: no se indexan y van solo en español.
const CAJA = `<svg class="caja" viewBox="0 0 100 100" fill="#151517" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" stroke-linejoin="round" aria-hidden="true"><path d="M50 48 14 28v42l36 21z"/><path d="M50 48l36-20v42L50 91z"/><path d="M14 28 50 8l36 20-36 20z" fill="#0B0B0C"/></svg>`;
const sola = (titulo, descripcion, cuerpo) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titulo}</title>
${descripcion ? `<meta name="description" content="${descripcion}">\n` : ""}<meta name="robots" content="noindex">
<meta name="theme-color" content="#0B0B0C">
<link rel="icon" href="/icono.svg?v=2" type="image/svg+xml">
<link rel="preload" href="/assets/fuentes/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/paginas.css?v=4">
</head>
<body>
${barra(0, "/en/")}
<main class="sola">${CAJA}${cuerpo}</main>
${pieDe(0)}
</body>
</html>
`;
writeFileSync(join(docs, "404.html"), sola("No encontramos esta página · Teire", "", `<h1>Esta página no está.</h1><p>Capaz el link quedó viejo, o la isla se lo guardó en otro lado.</p><a class="btn p" href="/">Ir a Teire</a>`));
writeFileSync(join(docs, "unirse", "index.html"), sola("Las Mesas ahora son Espacios · Teire", "Las Mesas de Teire ahora son Espacios.", `<h1>Las Mesas ahora son Espacios</h1><p>Este link ya no sirve. Pedile a quien te invitó un link nuevo. Los links de un Espacio se abren directo, sin cuenta.</p><a class="btn p" href="/">Conocer Teire</a>`));

// Mapa del sitio: cada página con su par en el otro idioma.
const prioridad = { privacidad: "0.4", terminos: "0.4", arrepentimiento: "0.3", iphone: "0.7", extension: "0.6", "notas-compartidas": "0.8", "alternativa-google-keep": "0.7" };
const entrada = (es, en, prio) => [es, en].map((u, k) => `  <url><loc>${SITIO}${u}</loc><lastmod>${es === "/" ? "2026-12-27" : FECHA_ISO}</lastmod><priority>${prio}</priority>
    <xhtml:link rel="alternate" hreflang="es" href="${SITIO}${es}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${SITIO}${en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITIO}${es}"/>
  </url>`).join("\n");
writeFileSync(join(docs, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entrada("/", "/en/", "1.0")}
${PAGINAS.filter((p) => !escondida(p)).map((p) => entrada(ruta(p, 0), ruta(p, 1), prioridad[p.id] ?? "0.5")).join("\n")}
</urlset>
`);
console.log(`Listo: ${PAGINAS.length * 2} páginas y docs/sitemap.xml.${EXTENSION_PUBLICADA ? "" : " La de la extensión, sin enlazar (EXTENSION_PUBLICADA = false)."}`);
