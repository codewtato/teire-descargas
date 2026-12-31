// Cuenta cuántas visitas y descargas hay por día. Solo suma números: no usa cookies, no guarda nada en tu navegador
// y no manda quién sos. Lo que llega está en la función contar_sitio de la base (qué pasó, de qué red venís y si es un celular).
(function () {
    var DESTINO = "https://zggniboficpdfqvbpexu.supabase.co/rest/v1/rpc/contar_sitio?apikey=sb_publishable_zrM2LPOuuinUxBqt3WGzeA_1L3gUhmQ"; // La clave pública, la misma que lleva la app.
    var ua = navigator.userAgent;
    if (!/(^|\.)useteire\.app$/.test(location.hostname) || navigator.webdriver || /bot|crawl|spider|slurp|preview|lighthouse|headless/i.test(ua)) return;

    var REDES = [
        ["tiktok", /tiktok|musical/], ["instagram", /instagram/], ["youtube", /youtube|youtu\.be/], ["facebook", /facebook|fb\.(com|me)/],
        ["x", /(^|\.)(t\.co|x\.com|twitter\.com)$|^(x|twitter)$/], ["reddit", /reddit/], ["discord", /discord/], ["github", /github/],
        ["ia", /chatgpt|openai|claude|perplexity|gemini\.google|copilot/], ["google", /google/], ["buscador", /bing|duckduckgo|yahoo|ecosia|brave|yandex/]
    ];
    var red = function (texto) {
        for (var i = 0; i < REDES.length; i++) if (REDES[i][1].test(texto)) return REDES[i][0];
        return "otro";
    };
    var casa = function (direccion) { try { return new URL(direccion).hostname.toLowerCase(); } catch (e) { return ""; } };

    // De dónde viene: el link con ?de=tiktok, la página anterior o el navegador de adentro de la red.
    // «viene» lo pone la portada cuando te pasa sola a la versión en inglés: si no, parecería que venís de este mismo sitio.
    var q = new URLSearchParams(location.search), viene = q.get("viene"), marca = (q.get("de") || q.get("utm_source") || "").toLowerCase();
    var antes = viene === null ? casa(document.referrer) : viene;
    var deAca = /(^|\.)useteire\.app$/.test(antes);
    var origen = marca ? red(marca) : /musical_ly|BytedanceWebview|TikTok/i.test(ua) ? "tiktok" : /Instagram/.test(ua) ? "instagram" : /FBAN|FBAV/.test(ua) ? "facebook" : antes && !deAca ? red(antes) : "directo";
    var celu = /Android|iPhone|iPad|iPod/i.test(ua) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
    if (viene !== null && history.replaceState) {
        q.delete("viene");
        history.replaceState(null, "", location.pathname + (String(q) ? "?" + q : "") + location.hash);
    }

    var contar = function (que) {
        try {
            var datos = new URLSearchParams({ p_que: que, p_origen: origen, p_celu: String(celu) });
            if (!navigator.sendBeacon || !navigator.sendBeacon(DESTINO, datos)) fetch(DESTINO, { method: "POST", body: datos, keepalive: true, mode: "no-cors" }).catch(function () {});
        } catch (e) { /* Si no se puede contar, la página sigue igual. */ }
    };

    // Una visita es llegar de afuera: no suma recargar, volver atrás ni pasar de una página a otra. Espera un segundo a la vista.
    var paso = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    if (!deAca && (!paso || paso.type === "navigate")) {
        var visita = function () {
            if (document.visibilityState !== "visible") return document.addEventListener("visibilitychange", visita, { once: true });
            contar("visita");
        };
        setTimeout(visita, 1000);
    }

    addEventListener("click", function (e) {
        var b = e.target.closest && e.target.closest("a[href],button");
        if (!b) return;
        var a = b.getAttribute("href") || "";
        if (/teire-(descargas|downloads)\/releases/.test(a)) contar("descargar");
        else if (/^(https:\/\/useteire\.app)?\/app\//.test(a)) contar("abrir_web");
        else if (b.id === "alacompu") contar("link_compu");
    }, true);
})();
