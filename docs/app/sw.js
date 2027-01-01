// Service worker de la version web de Teire (la que se instala en el iPhone). Hace dos cosas:
//   1. Guarda la app en el equipo para que abra rapido y sin internet.
//   2. Recibe las notificaciones con la app cerrada y abre el chat o la nota al tocarlas.
// vite.config.ts lo arma al compilar: completa la version y la lista de archivos. Cada compilacion que cambia
// algo da una version nueva, asi que iOS instala este archivo de nuevo y se borra el cache anterior.

const CACHE = "teire-b4e27f71ea8c";
// Lo que hace falta siempre. Se guarda entero al instalar: con esto Teire abre sin internet.
const ARCHIVOS = ["./","icono.svg","icono-premium.svg","icono-192.png","assets/index-DYE_69IP.js","assets/archivosEspacio-BTczitIC.js","assets/archivosEspacio-CFyOWIAx.js","assets/archivosEspacio-J1osDxTD.js","assets/archivosLocales-D566IqkR.js","assets/archivosLocales-DMK4BNjH.js","assets/argon2-Yol14VIN.js","assets/avisos-C_yXlj0o.js","assets/avisos-d3Dov3N1.js","assets/brilloDictado-CYjY00w9.js","assets/cartelAfuera-BCnJZrf5.js","assets/cartelAfuera-sBxzmAUA.js","assets/chatAfuera-15m5gYyn.js","assets/chatAfuera-DXaJ2jM7.js","assets/chats-DCyF0xz-.js","assets/clientesEspacio-pmwfq_7I.js","assets/coloresIsla-CjgHjgNn.js","assets/combinar-Ca4Auo0i.js","assets/core-BL3NQqEA.js","assets/core-CSf8FaVs.js","assets/cuentas-DUQyH765.js","assets/dictado-WhhnJL02.js","assets/dictadoEnCampo-DSf5cBWq.js","assets/disenoNuevo-B2RtwIKG.js","assets/dist-js-9M7YmYP6.js","assets/dist-js-BkDWjALS.js","assets/dist-js-BnXKZNJg.js","assets/dist-js-DIVijt6M.js","assets/dist-js-DJhlAsTO.js","assets/dist-js-Dl7TdYjh.js","assets/dist-js-ScSDbPQr.js","assets/dist-js-XSOojDqH.js","assets/dpi-CSZH-dhY.js","assets/dpi-DNJ1TUPk.js","assets/editor-DtBsX3Qm.js","assets/emojis-Goxpt0I1.js","assets/entradaCliente-BFQw-f3J.js","assets/entradaInvitado-D2wkoFmQ.js","assets/errores-BSlC-_SE.js","assets/escritorio-CS8eDgx6.js","assets/escritorio-MLW1T9U9.js","assets/espacioAfuera-B9jFX8BW.js","assets/espacioAfuera-C7NRqOjt.js","assets/espaciosALaVista-BNCdGqKI.js","assets/event-0c7xq_i5.js","assets/event-ZZ0Sj0S2.js","assets/fotosGuardadas-DmQNaN4F.js","assets/globito-BIdu7xz7.js","assets/globito-Ub5mU2e4.js","assets/guardadoRapido-4m2xLvEv.js","assets/guardadoRapido-BEm2f8Bz.js","assets/guardados-Du-KCJz8.js","assets/guardadosHoy-B8pwqUzg.js","assets/habitos-CGezMjbf.js","assets/image-Di-9YsYT.js","assets/image-_lZlRKD0.js","assets/interruptores-Bum82Wqq.js","assets/isla-CrDD1XAS.js","assets/islaComun-BlIGEeE0.js","assets/islaTipos-CLGWWE0S.js","assets/lienzo-arVz_LEX.js","assets/limpiarFotosChat-C4xwnMHN.js","assets/limpiarFotosChat-CKUn9oev.js","assets/liquido-CwENYW9t.js","assets/liquido-DbKO6O4d.js","assets/marked.esm-7hdFlSlU.js","assets/menuMicrofono-DJEmqE4c.js","assets/movimiento-Be82f5aB.js","assets/notaRapida-Bqn-Ml0B.js","assets/notaRapida-MAfBGgKj.js","assets/notas-DVrEG0o6.js","assets/ordenes-gIc2n2GT.js","assets/pantallaError-B0CAnkt1.js","assets/pantallasSolas-CSKmrviq.js","assets/patron-DtSCVvZN.js","assets/patronPin-_Z-JHCJ7.js","assets/pedidoArchivo-ewk_ccEV.js","assets/pepi3dMotor-D_2bcxy1.js","assets/pinApp-DKyfTBDZ.js","assets/postit-BvLfFgxe.js","assets/premium-B8tKTKoG.js","assets/principal-CL5j5QhC.js","assets/purify.es-B_dfWLHp.js","assets/regalos-BrQFFgpV.js","assets/reglasFotosChat-CYltAGMq.js","assets/repintadoLinux-DPpw8n78.js","assets/rolesEspacio-Z6c1FW4S.js","assets/rolldown-runtime-pP25SEvz.js","assets/sonidos-BijvCAS4.js","assets/sonidosPepi-9CWyBelk.js","assets/soporte-C5Y9DfjW.js","assets/trabajoIa-DVggoYDa.js","assets/trabajoIaDatos-BloE9xwj.js","assets/util-BwF4SYvr.js","assets/vistaCliente-CzYuRX_A.js","assets/vistaComunidad-CQF-mT7g.js","assets/vistaEspacio-CfsQBjWE.js","assets/vistaEspacio-CogiscAq.js","assets/vistaExperimental-DLVXHtnf.js","assets/vistaMesa-osLSx3FG.js","assets/vistaPlanes-C2VTZN8Z.js","assets/voz-DONR__It.js","assets/vozPepi-B6FRl1GS.js","assets/webview-CMGkDko2.js","assets/webview-COvQEiYW.js","assets/webviewWindow-CxyEilMT.js","assets/window-BiUPh1Kk.js","assets/window-COy-D7KX.js","assets/argonAparte-DtuUCKfx.js","assets/brilloDictado-DT78X71O.css","assets/caveat-latin-400-normal-D6LQsQ_v.woff2","assets/caveat-latin-600-normal-zlTlWIYU.woff2","assets/dictadoEnCampo-BuL47cmQ.css","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/index-1CDMe8sS.css","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/playfair-display-latin-400-normal-CFtfchNt.woff2","assets/playfair-display-latin-600-italic-Bvp5b4iR.woff2","assets/playfair-display-latin-600-normal-CZLGqjJe.woff2","assets/playfair-display-latin-700-normal-CuDiGg7c.woff2","assets/playfair-display-latin-ext-400-normal-BxlSGspa.woff2","assets/playfair-display-latin-ext-600-italic-Bg2sus4m.woff2","assets/playfair-display-latin-ext-600-normal-CEjQclLc.woff2","assets/playfair-display-latin-ext-700-normal-C58ejOkc.woff2","assets/teire-iconos-DzCclsIs.woff2","assets/vistaEspacio-DEgjWsLN.css"];
// Lo que usan solo algunos (leer un PDF o un Word, el otro idioma, los fondos de cada tema): se guarda la primera vez que se usa.
// Asi la primera carga pesa mucho menos, sobre todo en un celular con poca memoria o con datos.
const AL_USAR = new Set(["assets/docx-preview-7sZeh4Xs.js","assets/en-i82N10v2.js","assets/es-D0BxRoQ5.js","assets/pdf-f1s3v7bW.js","assets/pdf.worker.min-JqhN33N4.js","assets/vistaAdmin-CKMziKfc.js","assets/anteojos-DxpbJBAE.webp","assets/auriculares-LNKqV0Vd.webp","assets/bufanda-GZymhFxd.webp","assets/cadena-BgjWBj8Y.webp","assets/camiseta-__G9rLE3.webp","assets/caveat-latin-400-normal-BzhAQZkN.woff","assets/caveat-latin-600-normal-DUjB8dgm.woff","assets/ciclon-claro-DktSyQnK.webp","assets/ciclon-oscuro-BqIKnMW_.webp","assets/corona-CSj-wB3h.webp","assets/cromo-claro-DT9Zwcki.webp","assets/cromo-oscuro-Cj0Z-BzM.webp","assets/cuadrille-CjYpyft_.webp","assets/cuero-s2ZtXMFW.webp","assets/deportivo-BJqEduoG.webp","assets/espectro-claro-CHlrz_Lu.webp","assets/espectro-oscuro-C9_2pas3.webp","assets/flores-DA-fQ-ra.webp","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/gorra-Chmt91gH.webp","assets/gorro-ByuSCAC_.webp","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lentes-DMaV0Ztv.webp","assets/marea-claro-Cz0iO7Iv.webp","assets/marea-oscuro-B6GMo-09.webp","assets/mono-CgyFDTLy.webp","assets/navidad-toXq0fgl.webp","assets/oversize-GhkowEur.webp","assets/pdf.worker.min-B5Yc7dP4.mjs","assets/playfair-display-latin-400-normal-DHYHbkg3.woff","assets/playfair-display-latin-600-italic-BFV_U8S6.woff","assets/playfair-display-latin-600-normal-CxxueQ0Z.woff","assets/playfair-display-latin-700-normal-Bc_1Q1cG.woff","assets/playfair-display-latin-ext-400-normal-qdZwdvNS.woff","assets/playfair-display-latin-ext-600-italic-Bkjhfatk.woff","assets/playfair-display-latin-ext-600-normal-BumBfC1v.woff","assets/playfair-display-latin-ext-700-normal-D5HUU8GT.woff","assets/pluma-claro-DJURUvTF.webp","assets/pluma-oscuro-IgI7dkSO.webp","assets/prisma-claro-C6kXBJ7p.webp","assets/prisma-oscuro-DnX8h3Gx.webp","assets/puffer-oLO_uaHr.webp","assets/rugby-RDvwBBjd.webp","assets/taller-DcSjNw9b.webp","assets/tejido-Bd-i-CR2.webp","assets/tifon-claro-DQN0ycat.webp","assets/tifon-oscuro-CKC_22SI.webp","assets/traje-Cqg-oTpR.webp","assets/trap-CwwL3lau.webp","assets/universitaria-Df_WFMcL.webp","assets/zonda-claro-BmgWFYCU.webp","assets/zonda-oscuro-Y8WNfLYA.webp"]);

const relativo = (url) => new URL(url).pathname.slice(new URL("./", location.href).pathname.length);
// "assets/es-z3QsawSC.js" -> "assets/es.js": el mismo archivo en otra version.
const sinHash = (archivo) => archivo.replace(/-[\w-]{8}(\.\w+)$/, "$1");

self.addEventListener("install", (event) => {
    event.waitUntil(
        (async () => {
            const cache = await caches.open(CACHE);
            const antes = [];
            for (const nombre of await caches.keys()) {
                if (!nombre.startsWith("teire-") || nombre === CACHE) continue;
                const vieja = await caches.open(nombre);
                for (const pedido of await vieja.keys()) antes.push({ vieja, pedido, archivo: relativo(pedido.url) });
            }
            // Lo que ya usabas en la version anterior (tu idioma, tu tema) se trae tambien: si no, sin internet faltaria.
            const usados = new Set(antes.map((a) => sinHash(a.archivo)));
            const querido = [...ARCHIVOS, ...[...AL_USAR].filter((a) => usados.has(sinHash(a)))];
            // Lo que no cambio de una version a otra se copia de lo guardado, sin volver a bajarlo.
            const faltan = [];
            for (const archivo of querido) {
                const igual = archivo.startsWith("assets/") && antes.find((a) => a.archivo === archivo);
                const guardado = igual && (await igual.vieja.match(igual.pedido));
                if (guardado) await cache.put(archivo, guardado);
                else faltan.push(archivo);
            }
            await cache.addAll(faltan);
            await self.skipWaiting();
        })(),
    );
});

const guardar = async (pedido) => {
    const respuesta = await fetch(pedido);
    if (respuesta.status === 200 && respuesta.type === "basic") {
        const copia = respuesta.clone();
        await caches.open(CACHE).then((cache) => cache.put(pedido, copia)).catch(() => {}); // sin lugar: se usa igual
    }
    return respuesta;
};

// La primera vez, la pagina carga antes que este archivo: ella avisa que uso (tu idioma, tu tema) para guardarlo.
self.addEventListener("message", (event) => {
    if (event.data?.teire !== "guardar" || !Array.isArray(event.data.archivos)) return;
    event.waitUntil(
        (async () => {
            const cache = await caches.open(CACHE);
            for (const archivo of event.data.archivos) if (AL_USAR.has(archivo) && !(await cache.match(archivo))) await cache.add(archivo).catch(() => {});
        })(),
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((nombres) => Promise.all(nombres.filter((n) => n.startsWith("teire-") && n !== CACHE).map((n) => caches.delete(n))))
            .then(() => self.clients.claim()),
    );
});

self.addEventListener("fetch", (event) => {
    const pedido = event.request;
    if (pedido.method !== "GET" || new URL(pedido.url).origin !== location.origin) return;
    // La pagina: primero internet (asi toma la version nueva) y, sin conexion, la guardada.
    if (pedido.mode === "navigate") {
        event.respondWith(fetch(pedido).catch(() => caches.match("./")));
        return;
    }
    // Lo demas lleva un hash en el nombre: lo guardado siempre sirve.
    event.respondWith(caches.match(pedido).then((guardado) => guardado ?? (AL_USAR.has(relativo(pedido.url)) ? guardar(pedido) : fetch(pedido))));
});

const armar = (d) => {
    if (d.tipo === "mensaje") return { titulo: d.grupo ? `${d.persona} · ${d.grupo}` : d.persona, etiqueta: `chat:${d.chat}`, accion: { tipo: "mensaje", id: d.chat } };
    if (d.tipo === "nota") return { titulo: d.persona, etiqueta: `nota:${d.nota_id}`, accion: { tipo: "nota", id: d.nota_id } };
    return { titulo: `⏰ ${d.persona}`, etiqueta: `recordatorio:${d.nota_id}`, accion: { tipo: "nota", id: d.nota_id } };
};

// iOS exige mostrar una notificacion por cada push: si no, le saca el permiso a la app. Por eso se
// muestra siempre, aunque el contenido venga mal o Teire este abierta.
self.addEventListener("push", (event) => {
    let datos = {};
    try {
        datos = event.data?.json() ?? {};
    } catch {
        // sin datos legibles: va el aviso generico de abajo
    }
    const { titulo, etiqueta, accion } = datos.tipo ? armar(datos) : { titulo: "Teire", etiqueta: "teire", accion: null };
    event.waitUntil(
        self.registration.showNotification(titulo, {
            body: datos.texto ?? "Tenés algo nuevo.",
            icon: "icono-192.png",
            tag: etiqueta,
            renotify: true,
            data: { accion },
        }),
    );
});

self.addEventListener("notificationclick", (event) => {
    event.notification.close();
    const accion = event.notification.data?.accion ?? null;
    event.waitUntil(
        (async () => {
            const ventanas = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
            const ventana = ventanas[0];
            if (ventana) {
                await ventana.focus();
                if (accion) ventana.postMessage({ teire: "accion", accion });
                return;
            }
            // Teire estaba cerrada: la accion viaja en la direccion y la lee pushWeb.ts al abrir.
            await self.clients.openWindow(accion ? `./?accion=${encodeURIComponent(JSON.stringify(accion))}` : "./");
        })(),
    );
});
