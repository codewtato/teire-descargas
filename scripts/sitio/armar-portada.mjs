// Arma la portada de useteire.app en español (docs/index.html) y en inglés (docs/en/index.html).
// Uso, desde la raíz del repo:  node scripts/sitio/armar-portada.mjs
//
// Qué se edita y dónde:
//   - portada/fuente.html    : el diseño, los guiones y los textos. El inglés va al lado de cada texto, en data-en.
//   - portada/cabeza-*.html  : el <head> de cada idioma: título, descripción, compartir y datos para buscadores.
//   - docs/assets/portada    : las fotos y Pepi en 3D. El video y la letra son los que ya usa el resto del sitio.
// Las preguntas están en fuente.html y también en la cabeza (para Google): si cambia una, cambian las dos. El script lo revisa.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const aca = dirname(fileURLToPath(import.meta.url));
const docs = join(aca, "..", "..", "docs");
const fuente = readFileSync(join(aca, "portada", "fuente.html"), "utf8");
const LETRA = "/assets/fuentes/geist-latin-wght-normal.woff2";

// Quien entra por primera vez y no tiene el navegador en español va a la versión en inglés. Los buscadores no se redirigen.
const IDIOMA = `<script>try{if(!localStorage.getItem('idioma-sitio')&&!/bot|crawl|spider|lighthouse|preview/i.test(navigator.userAgent)&&!/^es/i.test(navigator.language||'es')){var r=document.referrer,s=location.search;location.replace('/en/'+s+(s?'&':'?')+'viene='+encodeURIComponent(r?new URL(r).hostname:'')+location.hash)}}catch(e){}</script>\n`;
const RECUERDA = `<script>document.getElementById('idi').addEventListener('click',function(){try{localStorage.setItem('idioma-sitio',this.lang)}catch(e){}})</script>\n`;

// Cuántas visitas y descargas hay por día, sin cookies ni datos de nadie (docs/assets/contar.js).
const CUENTA = `<script src="/assets/contar.js" defer></script>\n`;

// Los botones de descarga bajan el instalador directo: nadie pasa por GitHub (lo pidió tato el 31/12/2026).
// Acá queda puesta la versión de hoy; cuando se abre la página, BAJA la cambia por la última. Si no puede, baja la de acá, que se actualiza sola.
const INSTALADORES = { windows: "-setup.exe", linux: ".AppImage", rpm: ".rpm" };
const ultima = await (await fetch("https://api.github.com/repos/codewtato/teire-descargas/releases/latest")).json();
const instalador = (que) => {
    const a = ultima.assets?.find((x) => x.name.endsWith(INSTALADORES[que]));
    if (!a) throw new Error("la última versión no tiene el instalador de " + que);
    return a.browser_download_url;
};
const BAJA = `<script>addEventListener('load',function(){fetch('https://api.github.com/repos/codewtato/teire-descargas/releases/latest').then(function(r){return r.ok?r.json():0}).then(function(v){var f=${JSON.stringify(INSTALADORES).replace(/"/g, "'")};v&&document.querySelectorAll('[data-baja]').forEach(function(b){(v.assets||[]).forEach(function(a){if(a.name.endsWith(f[b.dataset.baja]))b.href=a.browser_download_url})})}).catch(function(){})})</script>\n`;

const limpio = (s) => s.replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

for (const l of ["es", "en"]) {
    const en = l === "en";
    let t = fuente;
    if (en) t = t
        .replace('<html lang="es"', '<html lang="en"')
        .replace(/ data-en="([^"]*)"([^>]*)>[^<]*</g, (_, x, r) => `${r}>${x.replace(/&quot;/g, '"')}<`)
        .replace(/ href="[^"]*" data-href="([^"]*)"/g, ' href="$1"')
        .replace(/alt="[^"]*" data-alt-en="([^"]*)"/g, 'alt="$1"')
        .replace(/media\/(espacio|tapa|demo)-es/g, "media/$1-en");
    else t = t.replace(/ data-(alt-en|en|href)="[^"]*"/g, "");
    if (/data-(en|href)=/.test(t)) throw new Error("quedó texto sin pasar: " + l);

    // «Premium» va siempre en verde y morado, en todo lo que se lee
    t = t.replace(/<main>[\s\S]*<\/main>/, (m) => m
        .replace(/<summary>([^<]*Premium[^<]*)</g, "<summary><span>$1</span><")
        .replace(/>([^<]*Premium[^<]*)</g, (_, x) => ">" + x.replace(/Premium/g, '<span class="pm">Premium</span>') + "<"));

    const cabeza = readFileSync(join(aca, "portada", `cabeza-${l}.html`), "utf8");
    t = t
        .replace("<!--CABEZA-->", () => cabeza + (en ? "" : IDIOMA))
        .replace(/href="BAJA-(\w+)"/g, (_, que) => `href="${instalador(que)}"`)
        .replace('href="IDIOMA"', `href="${en ? "/" : "/en/"}"`)
        .replace(/hreflang="OTRO" lang="OTRO">OTROTXT/, en ? 'hreflang="es" lang="es" aria-label="Leer en español">ES' : 'hreflang="en" lang="en" aria-label="Read in English">EN')
        .replace(/https:\/\/useteire\.app\/app\/"/g, '/app/"')
        .replace(/media\/geist\.woff2/g, LETRA)
        .replace(/media\/(espacio-e[sn](?:-chica)?\.mp4)/g, "/assets/web/video/$1")
        .replace(/(["(\s,])media\//g, "$1/assets/portada/")
        .replace("</body>", () => RECUERDA + BAJA + CUENTA + "</body>");

    // ---------------------------------------------------------------- lo que no puede salir mal
    const falla = (x) => { throw new Error(`${l}: ${x}`); };
    if (/media\/|IDIOMA|OTRO|CABEZA|192\.168|localhost/.test(t)) falla("quedó algo del boceto");
    if (!/<meta name="robots" content="index, follow/.test(t) || /noindex/.test(t)) falla("robots");
    if (!t.includes(RECUERDA)) falla("falta recordar el idioma");
    if (!t.includes(CUENTA)) falla("falta el contador de visitas");
    if (/releases\/latest"|BAJA-/.test(t)) falla("un botón de descarga lleva a la página de GitHub");
    const datos = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(t)[1]);
    const faq = datos["@graph"].find((x) => x["@type"] === "FAQPage").mainEntity.map((q) => [q.name, q.acceptedAnswer.text].map(limpio).join(" | "));
    const vista = [...t.matchAll(/<summary>([\s\S]*?)<\/summary>\s*<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => [m[1], m[2]].map(limpio).join(" | "));
    faq.forEach((q, i) => { if (q !== vista[i]) falla(`la pregunta ${i + 1} no es igual en la página y en los datos para Google:\n  ${vista[i]}\n  ${q}`); });
    for (const [, r] of t.matchAll(/["(\s,](\/(?:assets|img|icono)[\w./-]*\.\w+)/g)) if (!existsSync(join(docs, r))) falla("no existe " + r);
    for (const [, r] of t.matchAll(/href="(\/[\w/-]*)"/g)) if (!existsSync(join(docs, r, "index.html"))) falla("link roto " + r);
    for (const [, r] of t.matchAll(/href="#([\w-]+)"/g)) if (!t.includes(`id="${r}"`)) falla("ancla rota #" + r);

    writeFileSync(join(docs, en ? "en/index.html" : "index.html"), t);
    console.log(l, Math.round(t.length / 1024) + " KB ·", faq.length, "preguntas");
}
