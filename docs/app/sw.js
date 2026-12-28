// Service worker de la version web de Teire (la que se instala en el iPhone). Hace dos cosas:
//   1. Guarda la app en el equipo para que abra rapido y sin internet.
//   2. Recibe las notificaciones con la app cerrada y abre el chat o la nota al tocarlas.
// vite.config.ts lo arma al compilar: completa la version y la lista de archivos. Cada compilacion que cambia
// algo da una version nueva, asi que iOS instala este archivo de nuevo y se borra el cache anterior.

const CACHE = "teire-579a636ea7ca";
// Lo que hace falta siempre. Se guarda entero al instalar: con esto Teire abre sin internet.
const ARCHIVOS = ["./","icono.svg","icono-premium.svg","icono-192.png","assets/index-wiSpwz5s.js","assets/archivosEspacio-lyaCtmGB.js","assets/archivosLocales-BSUvt2zn.js","assets/archivosLocales-DU1vuph7.js","assets/avisos-Bq_BQHkg.js","assets/avisos-mZNygWsF.js","assets/chatAfuera-BkkqNkpc.js","assets/chatAfuera-Zikhj4ol.js","assets/clientesEspacio-Cn2RtBoZ.js","assets/coloresIsla-Bxn1EAH_.js","assets/core-BL3NQqEA.js","assets/core-CSf8FaVs.js","assets/cuentas-CpF3qvfI.js","assets/dictado-CHAsSCeN.js","assets/dictadoEnCampo-CrVgm7-r.js","assets/disenoNuevo-B2RtwIKG.js","assets/dist-js-9M7YmYP6.js","assets/dist-js-BkDWjALS.js","assets/dist-js-BnXKZNJg.js","assets/dist-js-DIVijt6M.js","assets/dist-js-DJhlAsTO.js","assets/dist-js-Dl7TdYjh.js","assets/dist-js-ScSDbPQr.js","assets/dist-js-XSOojDqH.js","assets/editor-Dy52mZJn.js","assets/emojis-anSQWraG.js","assets/entradaCliente-J6kC_qg_.js","assets/entradaInvitado-CSBxgZmW.js","assets/errores-vTW1AsQT.js","assets/escritorio--_WC5Au1.js","assets/escritorio-qfjuEwKj.js","assets/espaciosALaVista-BNCdGqKI.js","assets/event-0c7xq_i5.js","assets/event-ZZ0Sj0S2.js","assets/globito-C6U3bWh0.js","assets/globito-CoyKiaYc.js","assets/grupos-BwQ9V_uP.js","assets/guardadoRapido-CVHVYZZ6.js","assets/guardadoRapido-Mlg8DnzS.js","assets/guardadosHoy-Bqplg3T6.js","assets/image-Di-9YsYT.js","assets/image-_lZlRKD0.js","assets/interruptores-DzbHv0Yp.js","assets/isla-BOUBMaPz.js","assets/islaComun-CYJoIDWs.js","assets/islaTipos-CLGWWE0S.js","assets/lienzo-CIHzlZbf.js","assets/liquido-BVdSrN22.js","assets/liquido-DxY57C7g.js","assets/marked.esm-7hdFlSlU.js","assets/notaRapida-Bp533Vm8.js","assets/notaRapida-CAHPiuA6.js","assets/ordenes-gIc2n2GT.js","assets/pantallaError-B9pcfGfk.js","assets/pantallasSolas-BcLeuctB.js","assets/pasosClaude-DBQWmJAS.js","assets/pepi3dMotor-D4EvYivB.js","assets/planes-yH9Nj6Cj.js","assets/postit-D2CAQIFy.js","assets/premium-BO5F9p2b.js","assets/principal-Bp6k6AIA.js","assets/purify.es-B_dfWLHp.js","assets/regalos-CpPhrJul.js","assets/repintadoLinux-DU2ZNM_h.js","assets/rolldown-runtime-pP25SEvz.js","assets/sonidos-B7HupMIf.js","assets/sonidosPepi-CXlcfo8f.js","assets/soporte-BX2UQZmt.js","assets/supabase-BYeod6Iz.js","assets/trabajoIa-DmvuePaK.js","assets/trabajoIaDatos-E_AczFfo.js","assets/util-DtIQ8Cdw.js","assets/vistaCliente-DNHfJtS5.js","assets/vistaComunidad-BMsBb28i.js","assets/vistaEspacio-D7UjP4bM.js","assets/vistaExperimental-Ci3BRsHo.js","assets/vistaMesa-CotprUJy.js","assets/vistaPlanes-QH5ancHd.js","assets/vozPepi-D7Wr92Bz.js","assets/webview--gIFhapW.js","assets/webview-CfewZUgt.js","assets/webviewWindow-Byd7VLqw.js","assets/window-B5APUI3e.js","assets/window-CcL-DihW.js","assets/caveat-latin-400-normal-D6LQsQ_v.woff2","assets/caveat-latin-600-normal-zlTlWIYU.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/index-BhQ8Qq4p.css","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/playfair-display-latin-400-normal-CFtfchNt.woff2","assets/playfair-display-latin-600-italic-Bvp5b4iR.woff2","assets/playfair-display-latin-600-normal-CZLGqjJe.woff2","assets/playfair-display-latin-700-normal-CuDiGg7c.woff2","assets/playfair-display-latin-ext-400-normal-BxlSGspa.woff2","assets/playfair-display-latin-ext-600-italic-Bg2sus4m.woff2","assets/playfair-display-latin-ext-600-normal-CEjQclLc.woff2","assets/playfair-display-latin-ext-700-normal-C58ejOkc.woff2","assets/teire-iconos-DzCclsIs.woff2"];
// Lo que usan solo algunos (leer un PDF o un Word, el otro idioma, los fondos de cada tema): se guarda la primera vez que se usa.
// Asi la primera carga pesa mucho menos, sobre todo en un celular con poca memoria o con datos.
const AL_USAR = new Set(["assets/docx-preview-7sZeh4Xs.js","assets/en-DoKMVECY.js","assets/es-Dtw5zUU6.js","assets/pdf-f1s3v7bW.js","assets/pdf.worker.min-JqhN33N4.js","assets/vistaAdmin-Og1rxlIy.js","assets/acuarela-claro-Cd_Zbo5A.webp","assets/acuarela-oscuro-BsyF0qlU.webp","assets/amor-claro-BTk7Y8Bk.webp","assets/amor-oscuro-HaBsd0LI.webp","assets/anteojos-DxpbJBAE.webp","assets/atardecer-claro-idHMFhEX.webp","assets/atardecer-oscuro-1wSLUXId.webp","assets/auriculares-LNKqV0Vd.webp","assets/aurora-claro-YLwFD0ib.webp","assets/aurora-oscuro-CF92_8qr.webp","assets/bosque-claro-D_wUxCIO.webp","assets/bosque-oscuro-BuGfuejy.webp","assets/brasa-claro-CgxDy6Rr.webp","assets/brasa-oscuro-DO1ALqSy.webp","assets/bufanda-GZymhFxd.webp","assets/cadena-BgjWBj8Y.webp","assets/camiseta-__G9rLE3.webp","assets/caveat-latin-400-normal-BzhAQZkN.woff","assets/caveat-latin-600-normal-DUjB8dgm.woff","assets/corona-CSj-wB3h.webp","assets/cosmos-claro-Cr0FpUZu.webp","assets/cosmos-oscuro-COFenvcl.webp","assets/cuadrille-CjYpyft_.webp","assets/cuero-s2ZtXMFW.webp","assets/deportivo-BJqEduoG.webp","assets/durazno-claro-CluShDBR.webp","assets/durazno-oscuro-DxopZbGh.webp","assets/eclipse-claro-DQxVOrkZ.webp","assets/eclipse-oscuro-CQp1JWM6.webp","assets/flores-DA-fQ-ra.webp","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/gorra-Chmt91gH.webp","assets/gorro-ByuSCAC_.webp","assets/grano-Ck3cfHya.webp","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lavanda-claro-Danlwc7j.webp","assets/lavanda-oscuro-DSuqFShD.webp","assets/lentes-DMaV0Ztv.webp","assets/medianoche-claro-BLZQsUj8.webp","assets/medianoche-oscuro-BaNwZiYe.webp","assets/menta-claro-Daql426B.webp","assets/menta-oscuro-BioaTTd0.webp","assets/mono-CgyFDTLy.webp","assets/navidad-toXq0fgl.webp","assets/neon-claro-DkMOKfVR.webp","assets/neon-oscuro-BvphHwBd.webp","assets/oceano-claro--aSoIKnV.webp","assets/oceano-oscuro-C2yTbo_Q.webp","assets/oversize-GhkowEur.webp","assets/pdf.worker.min-B5Yc7dP4.mjs","assets/playfair-display-latin-400-normal-DHYHbkg3.woff","assets/playfair-display-latin-600-italic-BFV_U8S6.woff","assets/playfair-display-latin-600-normal-CxxueQ0Z.woff","assets/playfair-display-latin-700-normal-Bc_1Q1cG.woff","assets/playfair-display-latin-ext-400-normal-qdZwdvNS.woff","assets/playfair-display-latin-ext-600-italic-Bkjhfatk.woff","assets/playfair-display-latin-ext-600-normal-BumBfC1v.woff","assets/playfair-display-latin-ext-700-normal-D5HUU8GT.woff","assets/puffer-oLO_uaHr.webp","assets/rugby-RDvwBBjd.webp","assets/taller-DcSjNw9b.webp","assets/tejido-Bd-i-CR2.webp","assets/traje-Cqg-oTpR.webp","assets/trap-CwwL3lau.webp","assets/universitaria-Df_WFMcL.webp"]);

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
