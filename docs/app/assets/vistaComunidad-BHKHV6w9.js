import{I as e,R as t,z as n}from"./escritorio-B0kOc6AY.js";import{i as r}from"./supabase-Hm7jPxMa.js";import{i}from"./disenoNuevo-BPBOsEUC.js";import{a,s as o}from"./util-DNTDVCqL.js";import{l as s}from"./avisos-x6X_m-uf.js";import{At as c,Bt as l,_ as u,c as d,h as f,kt as p,l as m,n as h,t as g}from"./lienzo-CukEaEyq.js";var _=8e3,v=async()=>{if(!r)return _;let{data:e,error:t}=await r.rpc(`comunidad_restantes`);return t||typeof e!=`number`?_:e},y=()=>{let t=new Date;return new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()+1)).toLocaleTimeString(e(),{hour:`2-digit`,minute:`2-digit`})},b=async e=>{if(!r)return[];let t=new Map;for(let n of e)n&&t.set(n,(t.get(n)??0)+1);let n=[...t.keys()];if(!n.length)return[];let[i,a]=await Promise.all([r.from(`perfiles`).select(`id, usuario, avatar_v`).in(`id`,n),u(n)]);return(i.data??[]).map(e=>({id:e.id,usuario:e.usuario,avatarV:e.avatar_v??null,trazos:t.get(e.id)??0,insignias:a.get(e.id)??[]})).sort((e,t)=>t.trazos-e.trazos)},x=(e,r)=>{let u=null,x=null,S=[],C=!1,w=_,T=0,E=!0,D=0,O=()=>Math.max(0,Math.round((w-T)/_*100)),k=()=>t(`vistaComunidad.tintaHoy`,{pct:O(),hora:y()}),A=()=>`<span class="com-tinta"><span class="com-tinta-nivel" style="width: ${O()}%"></span></span>`,j=()=>S.length?S.map(e=>`<button type="button" class="com-colab-fila" data-perfil="${a(e.id)}" data-perfil-usuario="${a(e.usuario)}" data-perfil-avatar="${Number(e.avatarV)||0}" title="${t(`vistaComunidad.verPerfil`,{usuario:a(e.usuario)})}">
                          ${s({id:e.id,usuario:e.usuario,avatarV:e.avatarV},`avatar-mini`)}
                          <span class="com-colab-datos"><b>@${a(e.usuario)}${e.id===r?` (${t(`vistaComunidad.vos`)})`:``}</b><small>${n(`vistaComunidad.trazos`,e.trazos)}</small></span>
                          <span class="com-colab-insignias">${e.insignias.map(e=>f(e,o)).join(``)}</span>
                      </button>`).join(``):`<p class="com-vacio">${C||!l(`comunidad`).length?t(`vistaComunidad.todaviaNadieDibujoPodesSer`):t(`comun.cargando`)}</p>`,M=()=>`
        <aside class="com-lateral" id="com-lateral">
            <h4>${o(`groups`)} ${t(`vistaComunidad.participantes`)} <span>${S.length}</span></h4>
            <div class="com-colab-lista">${j()}</div>
        </aside>`,N=()=>{for(let t=e;t;t=t.parentElement){let e=getComputedStyle(t).overflowY;if((e===`auto`||e===`scroll`)&&t.scrollHeight>t.clientHeight)return t}return null},P=()=>n(`vistaComunidad.personasDatos`,S.length),F=e=>`
        <div class="com-vista com-nueva">
            <section class="com-hero">
                <button type="button" class="com-portada" data-com-abrir aria-label="${t(`vistaComunidad.entrarAlLienzoDeLa`)}">
                    ${h(`comunidad`)||`<span class="com-portada-vacia">${o(`draw`)} ${t(`vistaComunidad.lienzoEnBlanco`)}</span>`}
                    <span class="com-portada-cupo" id="com-portada-cupo">${t(`vistaComunidad.tintaDeHoy`)} <b>${O()}%</b></span>
                    <span class="com-portada-entrar">${o(`draw`)} ${t(`vistaComunidad.sumarMiTrazo`)}</span>
                </button>
                <div class="com-hero-lado">
                    <span class="com-kicker">${t(`vistaComunidad.lienzoDeLaComunidad`)}</span>
                    <h2 class="com-titulo">${t(`vistaComunidad.unDibujoDeTodosSin`)}</h2>
                    <p class="com-bajada">${t(`vistaComunidad.espaciosCompartidosDeTeireY`)}</p>
                    <div class="com-datos">
                        <span>${n(`vistaComunidad.trazosDatos`,e)}</span>
                        <span id="com-personas">${P()}</span>
                    </div>
                    <div class="com-tinta-caja">
                        <div class="com-tinta-fila"><span>${t(`vistaComunidad.tuTintaDeHoy`)}</span><b>${O()}%</b></div>
                        ${A()}
                        <small>${t(`vistaComunidad.seRenueva`,{hora:y()})}</small>
                    </div>
                    <button type="button" class="btn btn-primario com-entrar" data-com-abrir>${o(`draw`)} ${t(`vistaComunidad.entrarAlLienzo`)}</button>
                </div>
            </section>
            <section class="com-reglas">
                <div class="com-regla">${o(`format_color_fill`)}<b>${t(`vistaComunidad.tintaLimitada`)}</b><p>${t(`vistaComunidad.cuantoMasLargoElTrazo`)}</p></div>
                <div class="com-regla">${o(`brush`)}<b>${t(`vistaComunidad.loNuevoQuedaEncima`)}</b><p>${t(`vistaComunidad.sumaAlgoNuevoOTapa`)}</p></div>
                <div class="com-regla">${o(`undo`)}<b>${t(`vistaComunidad.deshacesSoloLoTuyo`)}</b><p>${t(`vistaComunidad.cadaUnoPuedeDeshacerSus`)}</p></div>
            </section>
            <div class="com-colabs-inicio">${M()}</div>
        </div>`,I=()=>{if(!E)return;let r=N(),a=r?.scrollTop??0;u?.desmontar(),u=null;let s=l(p).length;i()?(e.innerHTML=F(s),r&&(r.scrollTop=a)):(e.innerHTML=`
            <div class="com-vista">
                <p class="com-intro">${t(`vistaComunidad.espaciosCompartidosDeTeireY2`)}</p>
                <section class="com-bloque">
                    <h3>${o(`draw`)} ${t(`vistaComunidad.lienzoComunitario`)}</h3>
                    <p class="com-ayuda">${t(`vistaComunidad.unDibujoCompartidoPorTodos`)}</p>
                    <button type="button" class="com-tarjeta" data-com-abrir>
                        ${h(`comunidad`)||`<span class="tarjeta-pizarron-vacio">${o(`draw`)} ${t(`vistaComunidad.lienzoEnBlanco`)}</span>`}
                        <span class="com-tarjeta-pie">${s?n(`vistaComunidad.trazosTotal`,s):t(`vistaComunidad.sinAportesTodavia`)} · ${k()}</span>
                        ${A()}
                    </button>
                    <div class="com-colabs-inicio">${M()}</div>
                </section>
            </div>`,r&&(r.scrollTop=a))},L=async()=>{let t=await b(l(p).map(e=>e.autorId));if(!E)return;S=t,C=!0;let n=e.querySelector(`#com-lateral`);n&&(n.outerHTML=M());let r=e.querySelector(`#com-personas`);r&&(r.innerHTML=P())},R=async()=>{w=await v(),E&&(u||I(),await L())},z=()=>{let t=e.querySelector(`#com-cupo`);t&&(t.innerHTML=`${k()} ${A()}`)},B=()=>{e.innerHTML=`
            <div class="com-vista com-dibujando">
                <div class="com-barra"><button type="button" class="btn btn-fantasma btn-chico" data-com-volver>${o(`arrow_back`)} ${t(`nav.comunidad`)}</button><span class="com-cupo" id="com-cupo">${k()} ${A()}</span></div>
                <div class="com-cuerpo">
                    <div class="editor-lienzo com-lienzo" id="com-lienzo"></div>
                    ${M()}
                </div>
            </div>`,u=g(e.querySelector(`#com-lienzo`),{notaId:p,puedeEditar:()=>!0,esDueno:()=>!1,miId:r,alCambiar:()=>{},cupo:{restantes:()=>w,enCurso:e=>{T=e,z()},alGastar:e=>{w=Math.max(0,w-e),T=0,z(),L()}}})},V=e=>{let t=e.target,n=t.closest(`[data-perfil]`);if(n)return n.blur(),d(m(n));t.closest(`[data-com-abrir]`)?B():t.closest(`[data-com-volver]`)&&(I(),R())};return e.addEventListener(`click`,V),x=c(p,()=>{E&&(u?(window.clearTimeout(D),D=window.setTimeout(L,1500)):(I(),R()))}),I(),R(),()=>{E=!1,window.clearTimeout(D),e.removeEventListener(`click`,V),u?.desmontar(),x?.()}};export{x as montarComunidad};