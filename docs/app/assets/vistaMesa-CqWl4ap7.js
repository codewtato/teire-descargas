import{c as e,l as t,m as n,o as r,p as i}from"./idioma-CTq19wOc.js";import{i as a}from"./disenoNuevo-B2RtwIKG.js";import{a as o,i as s,o as c,r as l,s as u,t as d}from"./util-CIjdZRQs.js";import{c as f,g as p,i as m,j as h,l as g,p as _,t as v}from"./avisos-D5fJ5Ngr.js";import{c as y,l as b,s as x,u as S}from"./editor-Bf9XJi9A.js";import{P as C,g as w,i as T,ut as ee,w as te,y as ne}from"./notas-Ds-nnYJo.js";import{Dt as E,Nt as D,ht as O,ut as k}from"./patron-CF-lqyIN.js";import{a as A,b as j,c as M,f as N,i as P,m as F,p as I,r as L,s as R,t as z,x as B}from"./grupos-BQI2sTNM.js";import{n as re}from"./lienzo-B9feqsiW.js";var V=e=>{let t=document.createElement(`dialog`);return t.className=`dialogo dialogo-invitar ${e}`,l().appendChild(t),t.addEventListener(`click`,e=>e.stopPropagation()),t.addEventListener(`cancel`,e=>{e.preventDefault(),f(t)}),t},H=e=>new Date(e).toLocaleDateString(r(),{weekday:`long`,day:`numeric`,month:`long`}),U=(t,n)=>navigator.clipboard.writeText(t).then(()=>v(n),()=>v(e(`panel.noSePudoCopiarProba`),`error`)),W=(t,n)=>{let r=V(`dialogo-invitar-mesa`),i=null,a=!0,s=()=>{if(a)return`<p class="invitar-ayuda">${e(`invitarMesa.buscandoSiYaHayUn`)}</p>`;if(!i)return`<p class="invitar-ayuda">${e(`invitarMesa.paraSumarAQuienTodavia`)}</p>
                <button type="button" class="btn btn-secundario" data-crear-link>${u(`link`)} ${e(`invitarMesa.crearLinkDeInvitacion`)}</button>`;let t=I(i.codigo);return`<div class="invitar-link">
                <input type="text" class="campo-simple" value="${o(t)}" readonly aria-label="${e(`invitarMesa.linkDeInvitacion`)}">
                <button type="button" class="btn btn-primario" data-copiar-link>${u(`content_copy`)} ${e(`panel.copiar`)}</button>
            </div>
            <p class="invitar-ayuda">${e(`invitarMesa.oPasaleElCodigo`)} <b class="invitar-codigo">${A(i.codigo)}</b> <button type="button" class="invitar-mini" data-copiar-codigo>${e(`invitarMesa.copiarCodigo`)}</button></p>
            <p class="invitar-ayuda">${e(`invitarMesa.sirveHasta`,{fecha:H(i.venceEn)})}
                <button type="button" class="invitar-mini invitar-cortar" data-cortar>${e(`invitarMesa.dejarDeInvitar`)}</button></p>`},c=()=>{r.innerHTML=`
            <div class="dialogo-cuerpo">
                <header class="dialogo-encabezado">
                    <h3 class="dialogo-titulo">${e(`invitarMesa.invitarA`,{grupo:o(t.nombre)})}</h3>
                    <button type="button" class="btn-icono" data-cerrar aria-label="${e(`auth.cerrar`)}">${u(`close`)}</button>
                </header>
                <section class="invitar-bloque">
                    <h4>${u(`group_add`)} ${e(`invitarMesa.tusAmigos`)}</h4>
                    <p class="invitar-ayuda">${e(`invitarMesa.sumalosDirectoSinLink`)}</p>
                    <button type="button" class="btn btn-secundario" data-sumar-amigos>${u(`person_add`)} ${e(`invitarMesa.elegirAmigos`)}</button>
                </section>
                <section class="invitar-bloque">
                    <h4>${u(`link`)} ${e(`invitarMesa.conUnLink`)}</h4>
                    ${s()}
                </section>
            </div>`},l=()=>f(r);r.addEventListener(`click`,async a=>{let o=a.target;if(o===r||o.closest(`[data-cerrar]`))return l();if(o.closest(`[data-sumar-amigos]`))return l(),n();if(o.closest(`[data-copiar-link]`)&&i)return U(I(i.codigo),e(`invitarMesa.linkCopiadoPasaseloAQuien`));if(o.closest(`[data-copiar-codigo]`)&&i)return U(A(i.codigo),e(`invitarMesa.codigoCopiado`));let s=o.closest(`[data-crear-link]`);if(s){s.disabled=!0;try{i=await R(t.id)}catch(t){v(t instanceof Error?t.message:e(`grupos.noSePudoCrearLa`),`error`)}return c()}if(o.closest(`[data-cortar]`)){if(!await m(e(`invitarMesa.dejarDeInvitarLosLinks`),e(`invitarMesa.dejarDeInvitar`)))return;try{await M(t.id),i=null,v(e(`invitarMesa.listoEseLinkYaNo`))}catch(t){v(t instanceof Error?t.message:e(`grupos.noSePudoCortarLa`),`error`)}return c()}}),c(),r.showModal(),N(t.id).then(e=>i=e).catch(()=>null).finally(()=>{a=!1,r.isConnected&&c()})},G=(n,r=``)=>{let i=V(`dialogo-unirme`);i.innerHTML=`
        <form class="dialogo-cuerpo" id="form-unirme">
            <header class="dialogo-encabezado">
                <h3 class="dialogo-titulo">${e(`invitarMesa.entrarAUnaMesa`)}</h3>
                <button type="button" class="btn-icono" data-cerrar aria-label="${e(`auth.cerrar`)}">${u(`close`)}</button>
            </header>
            <p class="invitar-ayuda">${e(`invitarMesa.pegaElLinkQueTe`)}</p>
            <input class="campo-simple" id="unirme-texto" placeholder="${e(`invitarMesa.linkOCodigoEjJr4wd`)}" autocomplete="off" spellcheck="false">
            <div class="unirme-vista" id="unirme-vista" aria-live="polite"></div>
            <div class="dialogo-botones">
                <button type="button" class="btn btn-fantasma" data-cerrar>${e(`panel.cancelar`)}</button>
                <button type="submit" class="btn btn-primario" id="unirme-entrar" disabled>${u(`group_add`)} ${e(`auth.entrar`)}</button>
            </div>
        </form>`;let a=d(`#unirme-texto`,i),s=d(`#unirme-vista`,i),c=d(`#unirme-entrar`,i),l=null,p=``,m=!1,h=0,g=async()=>{let n=P(a.value);if(n===l)return;l=n,c.disabled=!0;let r=++h;if(!l)s.innerHTML=a.value.trim()?`<p class="unirme-error">${e(`invitarMesa.esoNoPareceUnLink`)}</p>`:``;else{s.innerHTML=`<p class="invitar-ayuda">${e(`invitarMesa.buscandoLaMesa`)}</p>`;try{let n=await B(l);if(r!==h)return;if(!n){s.innerHTML=`<p class="unirme-error">${e(`invitarMesa.eseCodigoNoExisteO`)}</p>`;return}p=n.grupo,m=n.yaEstas;let i=n.grupo.split(/\s+/).filter(Boolean).slice(0,2).map(e=>[...e][0]?.toUpperCase()??``).join(``);s.innerHTML=`
                <div class="unirme-mesa">
                    <span class="avatar avatar-grupo" style="--color: ${z[n.color]}">${o(i||`?`)}</span>
                    <span><b>${o(n.grupo)}</b><small>${n.invita?`${e(`invitarMesa.teInvita`,{usuario:o(n.invita)})} · `:``}${t(`chat.personas`,n.personas)}</small></span>
                </div>
                ${n.yaEstas?`<p class="invitar-ayuda">${e(`invitarMesa.yaEstasEnEstaMesa`)}</p>`:n.vigente?``:`<p class="unirme-error">${e(`invitarMesa.estaInvitacionYaVencioPedi`)}</p>`}`,c.innerHTML=n.yaEstas?`${u(`arrow_forward`)} ${e(`invitarMesa.irALaMesa`)}`:`${u(`group_add`)} ${e(`auth.entrar`)}`,c.disabled=!n.vigente&&!n.yaEstas}catch(t){r===h&&(s.innerHTML=`<p class="unirme-error">${o(t instanceof Error?t.message:e(`grupos.noSePudoVerLa`))}</p>`)}}},_=()=>f(i);i.addEventListener(`click`,e=>{let t=e.target;(t===i||t.closest(`[data-cerrar]`))&&_()}),a.addEventListener(`input`,g),d(`#form-unirme`,i).addEventListener(`submit`,async t=>{if(t.preventDefault(),l&&!c.disabled){c.disabled=!0;try{let t=await j(l);_(),m||v(e(`invitarMesa.yaEstasEn`,{nombre:p})),n(t,p)}catch(t){v(t instanceof Error?t.message:e(`grupos.noSePudoEntrarA`),`error`),c.disabled=!1}}}),i.showModal(),a.value=r,a.focus(),r&&g()},K=`tunoty:mesa-elegida`,q={nota:`notes`,lista:`checklist`,pizarron:`draw`},J={nota:`Nota`,lista:`Lista`,pizarron:`Pizarrón`},Y=e=>{let t=new Map;for(let n of[...C(`mias`),...C(`compartidas`)])n.compartidaConGrupos.some(t=>t.grupoId===e)&&t.set(n.id,n);return[...t.values()].sort((e,t)=>t.actualizadaEn.localeCompare(e.actualizadaEn))},ie=e=>C(`mias`).filter(t=>!t.cifrada&&!t.compartidaConGrupos.some(t=>t.grupoId===e)),X=(e,{sesion:t,abrirChat:r,abrirNota:l})=>{let d=n(K,``),m=new Map,A=new Set,j=null,M=e=>[...e.miembros].sort((e,n)=>Number(n.id===t.uid||p(n.id))-Number(e.id===t.uid||p(e.id))).map(e=>{let n=e.id===t.uid,r=n||p(e.id);return`
                    <div class="mesa-persona">
                        ${g(e,``,r)}
                        <span class="mesa-persona-nombre">${n?`Vos`:`@`+o(e.usuario)}</span>
                        <span class="mesa-persona-estado ${r?`is-en-linea`:``}">${r?`en línea`:`desconectado`}</span>
                    </div>`}).join(``),N=e=>{let t=Y(e.id),n=t.length?`<ul class="mesa-lista">${t.slice(0,8).map(e=>`
                    <li><button type="button" class="mesa-nota" data-mesa-nota="${e.id}">
                        <span class="mesa-nota-icono">${u(q[e.tipo])}</span>
                        <span class="mesa-nota-texto"><strong>${o(e.titulo||`Sin título`)}</strong>
                            <small>${J[e.tipo]} · ${e.puedeEditar?`podés editar`:`solo lectura`} · ${c(e.actualizadaEn)}</small></span>
                    </button></li>`).join(``)}</ul>${t.length>8?`<p class="mesa-mas">y ${t.length-8} más</p>`:``}`:`<div class="mesa-vacio"><p>Todavía no hay nada acá.</p><p class="mesa-vacio-ayuda">Compartí una nota, una lista o un pizarrón con la mesa y lo van a ver todos.</p></div>`;return`
            <section class="mesa-tarjeta">
                <header class="mesa-tarjeta-cab"><h3>Compartido con la mesa</h3>
                    <button type="button" class="btn btn-fantasma btn-chico" data-mesa-compartir>${u(`share`)} Compartir algo</button></header>
                ${n}
            </section>`},P=e=>Y(e.id).find(e=>e.tipo===`pizarron`)??null,I=e=>re(e.id)||`<span class="mesa-pizarron-vacio">${u(`draw`)}</span>`,R=e=>{let n=P(e);if(!n)return`
                <section class="mesa-tarjeta mesa-pizarron">
                    <header class="mesa-tarjeta-cab"><h3>Pizarrón en vivo</h3></header>
                    <div class="mesa-pizarron-vista mesa-pizarron-sin">${u(`draw`)}<p>Todavía no hay un pizarrón en esta mesa.</p></div>
                    <button type="button" class="btn btn-primario" data-mesa-crear-pizarron>${u(`add`)} Crear pizarrón para la mesa</button>
                </section>`;let r=e.miembros.filter(e=>e.id!==t.uid);return`
            <section class="mesa-tarjeta mesa-pizarron is-vivo">
                <header class="mesa-tarjeta-cab"><span class="mesa-vivo-punto" aria-hidden="true"></span><h3>Pizarrón en vivo</h3><span class="mesa-pizarron-con">${r.length?`con ${r.slice(0,2).map(e=>`@`+o(e.usuario)).join(` y `)}${r.length>2?` y ${r.length-2} más`:``}`:``}</span></header>
                <button type="button" class="mesa-pizarron-vista" data-mesa-nota="${n.id}" aria-label="Abrir ${o(n.titulo||`el pizarrón`)}">${I(n)}</button>
                <div class="mesa-pizarron-pie">
                    <button type="button" class="btn btn-primario" data-mesa-nota="${n.id}">${u(`draw`)} Abrir pizarrón</button>
                    <span class="mesa-pizarron-titulo"><strong>${o(n.titulo||`Sin título`)}</strong><small>${c(n.actualizadaEn)}</small></span>
                </div>
            </section>`},z=t=>{if(j?.id===t?.id||(j?.dejar(),j=null,!t))return;let n=t.id;j={id:n,dejar:ee(n,()=>{let t=e.querySelector(`.mesa-pizarron-vista[data-mesa-nota="${n}"]`),r=C(`mias`).concat(C(`compartidas`)).find(e=>e.id===n);t&&r&&(t.innerHTML=I(r))})}},B=async(e,t)=>{t.setAttribute(`disabled`,``);let n=ne(null,`pizarron`);te(n.id,{titulo:`Pizarrón de ${e.nombre}`,contenido:``});try{await w(n.id,e.id,!0),l(n.id)}catch(e){v(e.message||`No se pudo compartir el pizarrón con la mesa.`,`error`),t.removeAttribute(`disabled`)}},V=async e=>{if(!A.has(e)){A.add(e);try{m.set(e,await D(e,3))}finally{A.delete(e)}e===d&&Z()}},H=(e,n)=>{let r=n.de===t.uid,i=e.miembros.find(e=>e.id===n.de),a=n.cartaId?`${u(`mail`)} Mandó una carta`:n.adjunto&&!n.texto?`${u(`image`)} Foto`:n.notaId&&!n.texto?`${u(`description`)} Nota adjunta`:o(n.texto.slice(0,160));return`
            <div class="mesa-msj ${r?`is-mio`:``}">
                ${r?``:g(i??{id:n.de,usuario:`?`,avatarV:0},`avatar-mini`)}
                <div class="mesa-msj-globo">${r?``:`<small>@${o(i?.usuario??`?`)}</small>`}<span>${a}</span></div>
            </div>`},U=e=>{let t=E(O(e.id)),n=m.get(e.id);n||V(e.id);let r=n?n.length?`<button type="button" class="mesa-chat-vista" data-mesa-chat aria-label="Abrir el chat">${n.map(t=>H(e,t)).join(``)}</button>`:`<p class="mesa-chat-texto">Todavía no hay mensajes. ¡Arrancá vos!</p>`:`<p class="mesa-chat-texto">Cargando…</p>`;return`
            <section class="mesa-tarjeta mesa-chat">
                <header class="mesa-tarjeta-cab"><h3>Chat de la mesa</h3>${t?`<span class="insignia-chica" title="${t} sin leer">${t}</span>`:``}</header>
                ${r}
                <button type="button" class="btn btn-primario" data-mesa-chat>${u(`chat_bubble`)} Abrir el chat</button>
            </section>`},X=e=>{let t=E(O(e.id));return`
            <section class="mesa-tarjeta">
                <header class="mesa-tarjeta-cab"><h3>Chat de la mesa</h3>${t?`<span class="insignia-chica">${t}</span>`:``}</header>
                <p class="mesa-chat-texto">${t?`Tenés <strong>${t}</strong> ${t===1?`mensaje sin leer`:`mensajes sin leer`}.`:`Estás al día.`} Mensajes, fotos, notas adjuntas y cartas, como siempre.</p>
                <button type="button" class="btn btn-primario" data-mesa-chat>${u(`chat_bubble`)} Abrir el chat</button>
            </section>`},Z=()=>{let n=F();if(n.length&&a()||z(null),!n.length){e.innerHTML=`
                <div class="mesa mesa-inicio">
                    <div class="mesa-bienvenida">
                        <h2>Armá tu primera mesa</h2>
                        <p>Una mesa junta a tus amigos en un solo lugar: ven quién está, comparten notas, listas y pizarrones, y charlan.</p>
                        ${h().amigos.length>0?`<button type="button" class="btn btn-primario" data-mesa-nueva>${u(`group_add`)} Nueva mesa</button>`:`<p class="mesa-vacio-ayuda">Primero necesitás agregar amigos.</p><button type="button" class="btn btn-primario" data-mesa-amigos>${u(`person_add`)} Ir a Amigos</button>`}
                        ${a()?`<button type="button" class="btn btn-fantasma" data-mesa-unirme>${u(`link`)} Tengo un link o código</button>`:``}
                    </div>
                </div>`;return}let r=n.find(e=>e.id===d)??n[0];d=r.id;let i=r.miembros.filter(e=>e.id===t.uid||p(e.id)).length;e.innerHTML=`
            <div class="mesa">
                <nav class="mesa-selector" aria-label="Tus mesas">
                    ${n.map(e=>{let t=E(O(e.id));return`<button type="button" class="mesa-chip ${e.id===r.id?`is-active`:``}" data-mesa-elegir="${e.id}">
                                ${S(e,`mesa-chip-avatar`)}<span>${o(e.nombre)}</span>${t?`<span class="insignia-chica">${t}</span>`:``}</button>`}).join(``)}
                    <button type="button" class="mesa-chip mesa-chip-nueva" data-mesa-nueva>${u(`add`)} Nueva mesa</button>
                    ${a()?`<button type="button" class="mesa-chip mesa-chip-nueva" data-mesa-unirme title="Entrar a una mesa con un link o código">${u(`link`)} Unirme</button>`:``}
                </nav>
                <header class="mesa-cab">
                    ${S(r,`mesa-cab-avatar`)}
                    <div class="mesa-cab-texto">
                        <h2>${o(r.nombre)}</h2>
                        <p>${r.miembros.length} ${r.miembros.length===1?`persona`:`personas`} · ${i} en línea</p>
                    </div>
                    <div class="mesa-cab-acciones">
                        <button type="button" class="btn btn-primario" data-mesa-invitar>${u(`group_add`)} Invitar</button>
                        <button type="button" class="btn-icono" data-mesa-opciones aria-label="Opciones de la mesa" title="Miembros y opciones">${u(`tune`)}</button>
                    </div>
                </header>
                <div class="mesa-gente">${M(r)}</div>
                ${a()?`<div class="mesa-columnas mesa-columnas-vivo">${R(r)}<div class="mesa-columna">${U(r)}${N(r)}</div></div>`:`<div class="mesa-columnas">${N(r)}${X(r)}</div>`}
            </div>`,a()&&z(P(r))},Q=s(()=>{for(let e of m.keys())V(e)},300),ae=()=>{a()&&Q(),Z()},oe=e=>{let t=ie(e.id),n=document.createElement(`dialog`);n.className=`dialogo dialogo-mesa`,document.body.appendChild(n),n.innerHTML=`
            <div class="dialogo-cuerpo">
                <header class="dialogo-encabezado"><h3 class="dialogo-titulo">Compartir con ${o(e.nombre)}</h3>
                    <button type="button" class="btn-icono" data-cerrar aria-label="Cerrar">${u(`close`)}</button></header>
                ${t.length?`<p class="mesa-vacio-ayuda">Elegí una nota. Los de la mesa van a poder verla y editarla.</p>
                       <ul class="mesa-lista mesa-lista-elegir">${t.slice(0,40).map(e=>`<li><button type="button" class="mesa-nota" data-sumar-nota="${e.id}">
                                    <span class="mesa-nota-icono">${u(q[e.tipo])}</span>
                                    <span class="mesa-nota-texto"><strong>${o(e.titulo||`Sin título`)}</strong><small>${J[e.tipo]}</small></span></button></li>`).join(``)}</ul>`:`<p class="mesa-vacio-ayuda">No tenés notas para sumar: todas las que se pueden compartir ya están en esta mesa.</p>`}
            </div>`;let r=()=>f(n);n.addEventListener(`click`,async t=>{t.stopPropagation();let i=t.target;if(t.target===n||i.closest(`[data-cerrar]`))return r();let a=i.closest(`[data-sumar-nota]`);if(a){a.setAttribute(`disabled`,``);try{await w(a.dataset.sumarNota,e.id,!0)}finally{r(),Z()}}}),n.addEventListener(`cancel`,e=>{e.preventDefault(),r()}),n.showModal()},$=e=>{let n=e.target,o=F().find(e=>e.id===d),s=n.closest(`[data-mesa-elegir]`);if(s)return d=s.dataset.mesaElegir,i(K,d),Z();if(n.closest(`[data-mesa-nueva]`))return y(e=>{d=e,i(K,e),Z()});if(n.closest(`[data-mesa-amigos]`))return x(`amigos`);if(n.closest(`[data-mesa-unirme]`))return G(e=>{d=e,i(K,e),Z()});if(!o)return;if(n.closest(`[data-mesa-chat]`))return r(o.id);let c=n.closest(`[data-mesa-crear-pizarron]`);if(c)return void B(o,c);let u=n.closest(`[data-mesa-nota]`);if(u)return l(u.dataset.mesaNota);if(n.closest(`[data-mesa-compartir]`))return oe(o);if(n.closest(`[data-mesa-opciones]`))return b(o.id,t,Z);if(n.closest(`[data-mesa-invitar]`)){let e=()=>{b(o.id,t,Z),document.querySelector(`.dialogo-grupo [data-sumar]`)?.click()};a()?W(o,e):e()}};e.addEventListener(`click`,$);let se=[L(Z),_(Z),k(ae),T(Z)];return Z(),()=>{e.removeEventListener(`click`,$),z(null),Q.cancelar(),se.forEach(e=>typeof e==`function`?e():void 0)}};export{X as montarMesa};