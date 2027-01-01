import{c as e,l as t,o as n}from"./idioma-CnOfD9FY.js";import{i as r}from"./supabase-D4z1tfB8.js";import{i}from"./disenoNuevo-B2RtwIKG.js";import{a,c as o}from"./util-Bza0jeaI.js";import{l as s}from"./avisos-D2eKXpnP.js";import{Tt as c,lt as l,ut as u}from"./notas-BA86ZYlr.js";import{_ as d,c as f,h as p,l as m,n as h,t as g}from"./lienzo-tX9k90fq.js";var _=8e3,v=async()=>{if(!r)return _;let{data:e,error:t}=await r.rpc(`comunidad_restantes`);return t||typeof e!=`number`?_:e},y=()=>{let e=new Date;return new Date(Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()+1)).toLocaleTimeString(n(),{hour:`2-digit`,minute:`2-digit`})},b=async e=>{if(!r)return[];let t=new Map;for(let n of e)n&&t.set(n,(t.get(n)??0)+1);let n=[...t.keys()];if(!n.length)return[];let[i,a]=await Promise.all([r.from(`perfiles`).select(`id, usuario, avatar_v`).in(`id`,n),d(n)]);return(i.data??[]).map(e=>({id:e.id,usuario:e.usuario,avatarV:e.avatar_v??null,trazos:t.get(e.id)??0,insignias:a.get(e.id)??[]})).sort((e,t)=>t.trazos-e.trazos)},x=(n,r)=>{let d=null,x=null,S=[],C=!1,w=_,T=0,E=!0,D=0,O=()=>Math.max(0,Math.round((w-T)/_*100)),k=()=>e(`vistaComunidad.tintaHoy`,{pct:O(),hora:y()}),A=()=>`<span class="com-tinta"><span class="com-tinta-nivel" style="width: ${O()}%"></span></span>`,j=()=>S.length?S.map(n=>`<button type="button" class="com-colab-fila" data-perfil="${a(n.id)}" data-perfil-usuario="${a(n.usuario)}" data-perfil-avatar="${Number(n.avatarV)||0}" title="${e(`vistaComunidad.verPerfil`,{usuario:a(n.usuario)})}">
                          ${s({id:n.id,usuario:n.usuario,avatarV:n.avatarV},`avatar-mini`)}
                          <span class="com-colab-datos"><b>@${a(n.usuario)}${n.id===r?` (${e(`vistaComunidad.vos`)})`:``}</b><small>${t(`vistaComunidad.trazos`,n.trazos)}</small></span>
                          <span class="com-colab-insignias">${n.insignias.map(e=>p(e,o)).join(``)}</span>
                      </button>`).join(``):`<p class="com-vacio">${C||!c(`comunidad`).length?e(`vistaComunidad.todaviaNadieDibujoPodesSer`):e(`comun.cargando`)}</p>`,M=()=>`
        <aside class="com-lateral" id="com-lateral">
            <h4>${o(`groups`)} ${e(`vistaComunidad.participantes`)} <span>${S.length}</span></h4>
            <div class="com-colab-lista">${j()}</div>
        </aside>`,N=()=>{for(let e=n;e;e=e.parentElement){let t=getComputedStyle(e).overflowY;if((t===`auto`||t===`scroll`)&&e.scrollHeight>e.clientHeight)return e}return null},P=()=>t(`vistaComunidad.personasDatos`,S.length),F=n=>`
        <div class="com-vista com-nueva">
            <section class="com-hero">
                <button type="button" class="com-portada" data-com-abrir aria-label="${e(`vistaComunidad.entrarAlLienzoDeLa`)}">
                    ${h(`comunidad`)||`<span class="com-portada-vacia">${o(`draw`)} ${e(`vistaComunidad.lienzoEnBlanco`)}</span>`}
                    <span class="com-portada-cupo" id="com-portada-cupo">${e(`vistaComunidad.tintaDeHoy`)} <b>${O()}%</b></span>
                    <span class="com-portada-entrar">${o(`draw`)} ${e(`vistaComunidad.sumarMiTrazo`)}</span>
                </button>
                <div class="com-hero-lado">
                    <span class="com-kicker">${e(`vistaComunidad.lienzoDeLaComunidad`)}</span>
                    <h2 class="com-titulo">${e(`vistaComunidad.unDibujoDeTodosSin`)}</h2>
                    <p class="com-bajada">${e(`vistaComunidad.espaciosCompartidosDeTeireY`)}</p>
                    <div class="com-datos">
                        <span>${t(`vistaComunidad.trazosDatos`,n)}</span>
                        <span id="com-personas">${P()}</span>
                    </div>
                    <div class="com-tinta-caja">
                        <div class="com-tinta-fila"><span>${e(`vistaComunidad.tuTintaDeHoy`)}</span><b>${O()}%</b></div>
                        ${A()}
                        <small>${e(`vistaComunidad.seRenueva`,{hora:y()})}</small>
                    </div>
                    <button type="button" class="btn btn-primario com-entrar" data-com-abrir>${o(`draw`)} ${e(`vistaComunidad.entrarAlLienzo`)}</button>
                </div>
            </section>
            <section class="com-reglas">
                <div class="com-regla">${o(`format_color_fill`)}<b>${e(`vistaComunidad.tintaLimitada`)}</b><p>${e(`vistaComunidad.cuantoMasLargoElTrazo`)}</p></div>
                <div class="com-regla">${o(`brush`)}<b>${e(`vistaComunidad.loNuevoQuedaEncima`)}</b><p>${e(`vistaComunidad.sumaAlgoNuevoOTapa`)}</p></div>
                <div class="com-regla">${o(`undo`)}<b>${e(`vistaComunidad.deshacesSoloLoTuyo`)}</b><p>${e(`vistaComunidad.cadaUnoPuedeDeshacerSus`)}</p></div>
            </section>
            <div class="com-colabs-inicio">${M()}</div>
        </div>`,I=()=>{if(!E)return;let r=N(),a=r?.scrollTop??0;d?.desmontar(),d=null;let s=c(l).length;i()?(n.innerHTML=F(s),r&&(r.scrollTop=a)):(n.innerHTML=`
            <div class="com-vista">
                <p class="com-intro">${e(`vistaComunidad.espaciosCompartidosDeTeireY2`)}</p>
                <section class="com-bloque">
                    <h3>${o(`draw`)} ${e(`vistaComunidad.lienzoComunitario`)}</h3>
                    <p class="com-ayuda">${e(`vistaComunidad.unDibujoCompartidoPorTodos`)}</p>
                    <button type="button" class="com-tarjeta" data-com-abrir>
                        ${h(`comunidad`)||`<span class="tarjeta-pizarron-vacio">${o(`draw`)} ${e(`vistaComunidad.lienzoEnBlanco`)}</span>`}
                        <span class="com-tarjeta-pie">${s?t(`vistaComunidad.trazosTotal`,s):e(`vistaComunidad.sinAportesTodavia`)} · ${k()}</span>
                        ${A()}
                    </button>
                    <div class="com-colabs-inicio">${M()}</div>
                </section>
            </div>`,r&&(r.scrollTop=a))},L=async()=>{let e=await b(c(l).map(e=>e.autorId));if(!E)return;S=e,C=!0;let t=n.querySelector(`#com-lateral`);t&&(t.outerHTML=M());let r=n.querySelector(`#com-personas`);r&&(r.innerHTML=P())},R=async()=>{w=await v(),E&&(d||I(),await L())},z=()=>{let e=n.querySelector(`#com-cupo`);e&&(e.innerHTML=`${k()} ${A()}`)},B=()=>{n.innerHTML=`
            <div class="com-vista com-dibujando">
                <div class="com-barra"><button type="button" class="btn btn-fantasma btn-chico" data-com-volver>${o(`arrow_back`)} ${e(`nav.comunidad`)}</button><span class="com-cupo" id="com-cupo">${k()} ${A()}</span></div>
                <div class="com-cuerpo">
                    <div class="editor-lienzo com-lienzo" id="com-lienzo"></div>
                    ${M()}
                </div>
            </div>`,d=g(n.querySelector(`#com-lienzo`),{notaId:l,puedeEditar:()=>!0,esDueno:()=>!1,miId:r,alCambiar:()=>{},cupo:{restantes:()=>w,enCurso:e=>{T=e,z()},alGastar:e=>{w=Math.max(0,w-e),T=0,z(),L()}}})},V=e=>{let t=e.target,n=t.closest(`[data-perfil]`);if(n)return n.blur(),f(m(n));t.closest(`[data-com-abrir]`)?B():t.closest(`[data-com-volver]`)&&(I(),R())};return n.addEventListener(`click`,V),x=u(l,()=>{E&&(d?(window.clearTimeout(D),D=window.setTimeout(L,1500)):(I(),R()))}),I(),R(),()=>{E=!1,window.clearTimeout(D),n.removeEventListener(`click`,V),d?.desmontar(),x?.()}};export{x as montarComunidad};