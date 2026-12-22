import{I as e,L as t,P as n}from"./escritorio-CkYdi52Q.js";import{i as r}from"./supabase-Csepgn8i.js";import{i}from"./disenoNuevo-BPBOsEUC.js";import{a,s as o}from"./util-DIg6D4Fo.js";import{l as s}from"./avisos-CPtfpaiO.js";import{At as c,Bt as l,_ as u,c as d,h as f,kt as p,l as m,n as h,t as g}from"./lienzo-BCp3HXzt.js";var _=8e3,v=async()=>{if(!r)return _;let{data:e,error:t}=await r.rpc(`comunidad_restantes`);return t||typeof e!=`number`?_:e},y=()=>{let e=new Date;return new Date(Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()+1)).toLocaleTimeString(n(),{hour:`2-digit`,minute:`2-digit`})},b=async e=>{if(!r)return[];let t=new Map;for(let n of e)n&&t.set(n,(t.get(n)??0)+1);let n=[...t.keys()];if(!n.length)return[];let[i,a]=await Promise.all([r.from(`perfiles`).select(`id, usuario, avatar_v`).in(`id`,n),u(n)]);return(i.data??[]).map(e=>({id:e.id,usuario:e.usuario,avatarV:e.avatar_v??null,trazos:t.get(e.id)??0,insignias:a.get(e.id)??[]})).sort((e,t)=>t.trazos-e.trazos)},x=(n,r)=>{let u=null,x=null,S=[],C=_,w=0,T=!0,E=0,D=()=>Math.max(0,Math.round((C-w)/_*100)),O=()=>e(`vistaComunidad.tintaHoy`,{pct:D(),hora:y()}),k=()=>`<span class="com-tinta"><span class="com-tinta-nivel" style="width: ${D()}%"></span></span>`,A=()=>S.length?S.map(n=>`<button type="button" class="com-colab-fila" data-perfil="${a(n.id)}" data-perfil-usuario="${a(n.usuario)}" data-perfil-avatar="${Number(n.avatarV)||0}" title="${e(`vistaComunidad.verPerfil`,{usuario:a(n.usuario)})}">
                          ${s({id:n.id,usuario:n.usuario,avatarV:n.avatarV},`avatar-mini`)}
                          <span class="com-colab-datos"><b>@${a(n.usuario)}${n.id===r?` (${e(`vistaComunidad.vos`)})`:``}</b><small>${t(`vistaComunidad.trazos`,n.trazos)}</small></span>
                          <span class="com-colab-insignias">${n.insignias.map(e=>f(e,o)).join(``)}</span>
                      </button>`).join(``):`<p class="com-vacio">${e(`vistaComunidad.todaviaNadieDibujoPodesSer`)}</p>`,j=()=>`
        <aside class="com-lateral" id="com-lateral">
            <h4>${o(`groups`)} ${e(`vistaComunidad.participantes`)} <span>${S.length}</span></h4>
            <div class="com-colab-lista">${A()}</div>
        </aside>`,M=()=>{for(let e=n;e;e=e.parentElement){let t=getComputedStyle(e).overflowY;if((t===`auto`||t===`scroll`)&&e.scrollHeight>e.clientHeight)return e}return null},N=()=>t(`vistaComunidad.personasDatos`,S.length),P=n=>`
        <div class="com-vista com-nueva">
            <section class="com-hero">
                <button type="button" class="com-portada" data-com-abrir aria-label="${e(`vistaComunidad.entrarAlLienzoDeLa`)}">
                    ${h(`comunidad`)||`<span class="com-portada-vacia">${o(`draw`)} ${e(`vistaComunidad.lienzoEnBlanco`)}</span>`}
                    <span class="com-portada-cupo" id="com-portada-cupo">${e(`vistaComunidad.tintaDeHoy`)} <b>${D()}%</b></span>
                    <span class="com-portada-entrar">${o(`draw`)} ${e(`vistaComunidad.sumarMiTrazo`)}</span>
                </button>
                <div class="com-hero-lado">
                    <span class="com-kicker">${e(`vistaComunidad.lienzoDeLaComunidad`)}</span>
                    <h2 class="com-titulo">${e(`vistaComunidad.unDibujoDeTodosSin`)}</h2>
                    <p class="com-bajada">${e(`vistaComunidad.espaciosCompartidosDeTeireY`)}</p>
                    <div class="com-datos">
                        <span>${t(`vistaComunidad.trazosDatos`,n)}</span>
                        <span id="com-personas">${N()}</span>
                    </div>
                    <div class="com-tinta-caja">
                        <div class="com-tinta-fila"><span>${e(`vistaComunidad.tuTintaDeHoy`)}</span><b>${D()}%</b></div>
                        ${k()}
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
            <div class="com-colabs-inicio">${j()}</div>
        </div>`,F=()=>{if(!T)return;let r=M(),a=r?.scrollTop??0;u?.desmontar(),u=null;let s=l(p).length;i()?(n.innerHTML=P(s),r&&(r.scrollTop=a)):(n.innerHTML=`
            <div class="com-vista">
                <p class="com-intro">${e(`vistaComunidad.espaciosCompartidosDeTeireY2`)}</p>
                <section class="com-bloque">
                    <h3>${o(`draw`)} ${e(`vistaComunidad.lienzoComunitario`)}</h3>
                    <p class="com-ayuda">${e(`vistaComunidad.unDibujoCompartidoPorTodos`)}</p>
                    <button type="button" class="com-tarjeta" data-com-abrir>
                        ${h(`comunidad`)||`<span class="tarjeta-pizarron-vacio">${o(`draw`)} ${e(`vistaComunidad.lienzoEnBlanco`)}</span>`}
                        <span class="com-tarjeta-pie">${s?t(`vistaComunidad.trazosTotal`,s):e(`vistaComunidad.sinAportesTodavia`)} · ${O()}</span>
                        ${k()}
                    </button>
                    <div class="com-colabs-inicio">${j()}</div>
                </section>
            </div>`,r&&(r.scrollTop=a))},I=async()=>{let e=await b(l(p).map(e=>e.autorId));if(!T)return;S=e;let t=n.querySelector(`#com-lateral`);t&&(t.outerHTML=j());let r=n.querySelector(`#com-personas`);r&&(r.innerHTML=N())},L=async()=>{C=await v(),T&&(u||F(),await I())},R=()=>{let e=n.querySelector(`#com-cupo`);e&&(e.innerHTML=`${O()} ${k()}`)},z=()=>{n.innerHTML=`
            <div class="com-vista com-dibujando">
                <div class="com-barra"><button type="button" class="btn btn-fantasma btn-chico" data-com-volver>${o(`arrow_back`)} ${e(`nav.comunidad`)}</button><span class="com-cupo" id="com-cupo">${O()} ${k()}</span></div>
                <div class="com-cuerpo">
                    <div class="editor-lienzo com-lienzo" id="com-lienzo"></div>
                    ${j()}
                </div>
            </div>`,u=g(n.querySelector(`#com-lienzo`),{notaId:p,puedeEditar:()=>!0,esDueno:()=>!1,miId:r,alCambiar:()=>{},cupo:{restantes:()=>C,enCurso:e=>{w=e,R()},alGastar:e=>{C=Math.max(0,C-e),w=0,R(),I()}}})},B=e=>{let t=e.target,n=t.closest(`[data-perfil]`);if(n)return n.blur(),d(m(n));t.closest(`[data-com-abrir]`)?z():t.closest(`[data-com-volver]`)&&(F(),L())};return n.addEventListener(`click`,B),x=c(p,()=>{T&&(u?(window.clearTimeout(E),E=window.setTimeout(I,1500)):(F(),L()))}),F(),L(),()=>{T=!1,window.clearTimeout(E),n.removeEventListener(`click`,B),u?.desmontar(),x?.()}};export{x as montarComunidad};