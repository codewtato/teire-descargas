import{At as e,E as t,Lt as n,Mt as r,Nt as i,Q as a,R as o,Rt as s,W as c,at as l,dt as u,et as d,gt as f,ht as p,it as m,lt as h,nt as g,tt as _,ut as v,x as y}from"./chats-B20-gyen.js";import{i as b}from"./disenoNuevo-B2RtwIKG.js";import{a as x,c as S,i as C,o as w,r as T,t as E}from"./util-DrmkW4oV.js";import{c as D,g as O,i as k,j as ee,l as A,p as te,t as j}from"./avisos-o7hwV11G.js";import{c as M,l as N,s as P,u as F}from"./editor-CKu8LniX.js";import{P as I,g as L,i as R,ut as z,w as B,y as V}from"./notas-Dn5kQB4A.js";import{n as H}from"./lienzo-Bk3oSEIu.js";var U=e=>{let t=document.createElement(`dialog`);return t.className=`dialogo dialogo-invitar ${e}`,T().appendChild(t),t.addEventListener(`click`,e=>e.stopPropagation()),t.addEventListener(`cancel`,e=>{e.preventDefault(),D(t)}),t},W=t=>new Date(t).toLocaleDateString(e(),{weekday:`long`,day:`numeric`,month:`long`}),G=(e,t)=>navigator.clipboard.writeText(e).then(()=>j(t),()=>j(r(`panel.noSePudoCopiarProba`),`error`)),ne=(e,t)=>{let n=U(`dialogo-invitar-mesa`),i=null,a=!0,o=()=>{if(a)return`<p class="invitar-ayuda">${r(`invitarMesa.buscandoSiYaHayUn`)}</p>`;if(!i)return`<p class="invitar-ayuda">${r(`invitarMesa.paraSumarAQuienTodavia`)}</p>
                <button type="button" class="btn btn-secundario" data-crear-link>${S(`link`)} ${r(`invitarMesa.crearLinkDeInvitacion`)}</button>`;let e=v(i.codigo);return`<div class="invitar-link">
                <input type="text" class="campo-simple" value="${x(e)}" readonly aria-label="${r(`invitarMesa.linkDeInvitacion`)}">
                <button type="button" class="btn btn-primario" data-copiar-link>${S(`content_copy`)} ${r(`panel.copiar`)}</button>
            </div>
            <p class="invitar-ayuda">${r(`invitarMesa.oPasaleElCodigo`)} <b class="invitar-codigo">${g(i.codigo)}</b> <button type="button" class="invitar-mini" data-copiar-codigo>${r(`invitarMesa.copiarCodigo`)}</button></p>
            <p class="invitar-ayuda">${r(`invitarMesa.sirveHasta`,{fecha:W(i.venceEn)})}
                <button type="button" class="invitar-mini invitar-cortar" data-cortar>${r(`invitarMesa.dejarDeInvitar`)}</button></p>`},s=()=>{n.innerHTML=`
            <div class="dialogo-cuerpo">
                <header class="dialogo-encabezado">
                    <h3 class="dialogo-titulo">${r(`invitarMesa.invitarA`,{grupo:x(e.nombre)})}</h3>
                    <button type="button" class="btn-icono" data-cerrar aria-label="${r(`auth.cerrar`)}">${S(`close`)}</button>
                </header>
                <section class="invitar-bloque">
                    <h4>${S(`group_add`)} ${r(`invitarMesa.tusAmigos`)}</h4>
                    <p class="invitar-ayuda">${r(`invitarMesa.sumalosDirectoSinLink`)}</p>
                    <button type="button" class="btn btn-secundario" data-sumar-amigos>${S(`person_add`)} ${r(`invitarMesa.elegirAmigos`)}</button>
                </section>
                <section class="invitar-bloque">
                    <h4>${S(`link`)} ${r(`invitarMesa.conUnLink`)}</h4>
                    ${o()}
                </section>
            </div>`},c=()=>D(n);n.addEventListener(`click`,async a=>{let o=a.target;if(o===n||o.closest(`[data-cerrar]`))return c();if(o.closest(`[data-sumar-amigos]`))return c(),t();if(o.closest(`[data-copiar-link]`)&&i)return G(v(i.codigo),r(`invitarMesa.linkCopiadoPasaseloAQuien`));if(o.closest(`[data-copiar-codigo]`)&&i)return G(g(i.codigo),r(`invitarMesa.codigoCopiado`));let u=o.closest(`[data-crear-link]`);if(u){u.disabled=!0;try{i=await m(e.id)}catch(e){j(e instanceof Error?e.message:r(`grupos.noSePudoCrearLa`),`error`)}return s()}if(o.closest(`[data-cortar]`)){if(!await k(r(`invitarMesa.dejarDeInvitarLosLinks`),r(`invitarMesa.dejarDeInvitar`)))return;try{await l(e.id),i=null,j(r(`invitarMesa.listoEseLinkYaNo`))}catch(e){j(e instanceof Error?e.message:r(`grupos.noSePudoCortarLa`),`error`)}return s()}}),s(),n.showModal(),h(e.id).then(e=>i=e).catch(()=>null).finally(()=>{a=!1,n.isConnected&&s()})},re=(e,t=``)=>{let n=U(`dialogo-unirme`);n.innerHTML=`
        <form class="dialogo-cuerpo" id="form-unirme">
            <header class="dialogo-encabezado">
                <h3 class="dialogo-titulo">${r(`invitarMesa.entrarAUnaMesa`)}</h3>
                <button type="button" class="btn-icono" data-cerrar aria-label="${r(`auth.cerrar`)}">${S(`close`)}</button>
            </header>
            <p class="invitar-ayuda">${r(`invitarMesa.pegaElLinkQueTe`)}</p>
            <input class="campo-simple" id="unirme-texto" placeholder="${r(`invitarMesa.linkOCodigoEjJr4wd`)}" autocomplete="off" spellcheck="false">
            <div class="unirme-vista" id="unirme-vista" aria-live="polite"></div>
            <div class="dialogo-botones">
                <button type="button" class="btn btn-fantasma" data-cerrar>${r(`panel.cancelar`)}</button>
                <button type="submit" class="btn btn-primario" id="unirme-entrar" disabled>${S(`group_add`)} ${r(`auth.entrar`)}</button>
            </div>
        </form>`;let o=E(`#unirme-texto`,n),s=E(`#unirme-vista`,n),c=E(`#unirme-entrar`,n),l=null,u=``,d=!1,m=0,h=async()=>{let e=_(o.value);if(e===l)return;l=e,c.disabled=!0;let t=++m;if(!l)s.innerHTML=o.value.trim()?`<p class="unirme-error">${r(`invitarMesa.esoNoPareceUnLink`)}</p>`:``;else{s.innerHTML=`<p class="invitar-ayuda">${r(`invitarMesa.buscandoLaMesa`)}</p>`;try{let e=await f(l);if(t!==m)return;if(!e){s.innerHTML=`<p class="unirme-error">${r(`invitarMesa.eseCodigoNoExisteO`)}</p>`;return}u=e.grupo,d=e.yaEstas;let n=e.grupo.split(/\s+/).filter(Boolean).slice(0,2).map(e=>[...e][0]?.toUpperCase()??``).join(``);s.innerHTML=`
                <div class="unirme-mesa">
                    <span class="avatar avatar-grupo" style="--color: ${a[e.color]}">${x(n||`?`)}</span>
                    <span><b>${x(e.grupo)}</b><small>${e.invita?`${r(`invitarMesa.teInvita`,{usuario:x(e.invita)})} · `:``}${i(`chat.personas`,e.personas)}</small></span>
                </div>
                ${e.yaEstas?`<p class="invitar-ayuda">${r(`invitarMesa.yaEstasEnEstaMesa`)}</p>`:e.vigente?``:`<p class="unirme-error">${r(`invitarMesa.estaInvitacionYaVencioPedi`)}</p>`}`,c.innerHTML=e.yaEstas?`${S(`arrow_forward`)} ${r(`invitarMesa.irALaMesa`)}`:`${S(`group_add`)} ${r(`auth.entrar`)}`,c.disabled=!e.vigente&&!e.yaEstas}catch(e){t===m&&(s.innerHTML=`<p class="unirme-error">${x(e instanceof Error?e.message:r(`grupos.noSePudoVerLa`))}</p>`)}}},g=()=>D(n);n.addEventListener(`click`,e=>{let t=e.target;(t===n||t.closest(`[data-cerrar]`))&&g()}),o.addEventListener(`input`,h),E(`#form-unirme`,n).addEventListener(`submit`,async t=>{if(t.preventDefault(),l&&!c.disabled){c.disabled=!0;try{let t=await p(l);g(),d||j(r(`invitarMesa.yaEstasEn`,{nombre:u})),e(t,u)}catch(e){j(e instanceof Error?e.message:r(`grupos.noSePudoEntrarA`),`error`),c.disabled=!1}}}),n.showModal(),o.value=t,o.focus(),t&&h()},K=`tunoty:mesa-elegida`,q={nota:`notes`,lista:`checklist`,pizarron:`draw`},J={nota:`Nota`,lista:`Lista`,pizarron:`Pizarrón`},Y=e=>{let t=new Map;for(let n of[...I(`mias`),...I(`compartidas`)])n.compartidaConGrupos.some(t=>t.grupoId===e)&&t.set(n.id,n);return[...t.values()].sort((e,t)=>t.actualizadaEn.localeCompare(e.actualizadaEn))},ie=e=>I(`mias`).filter(t=>!t.cifrada&&!t.compartidaConGrupos.some(t=>t.grupoId===e)),X=(e,{sesion:r,abrirChat:i,abrirNota:a})=>{let l=s(K,``),f=new Map,p=new Set,m=null,h=e=>[...e.miembros].sort((e,t)=>Number(t.id===r.uid||O(t.id))-Number(e.id===r.uid||O(e.id))).map(e=>{let t=e.id===r.uid,n=t||O(e.id);return`
                    <div class="mesa-persona">
                        ${A(e,``,n)}
                        <span class="mesa-persona-nombre">${t?`Vos`:`@`+x(e.usuario)}</span>
                        <span class="mesa-persona-estado ${n?`is-en-linea`:``}">${n?`en línea`:`desconectado`}</span>
                    </div>`}).join(``),g=e=>{let t=Y(e.id),n=t.length?`<ul class="mesa-lista">${t.slice(0,8).map(e=>`
                    <li><button type="button" class="mesa-nota" data-mesa-nota="${e.id}">
                        <span class="mesa-nota-icono">${S(q[e.tipo])}</span>
                        <span class="mesa-nota-texto"><strong>${x(e.titulo||`Sin título`)}</strong>
                            <small>${J[e.tipo]} · ${e.puedeEditar?`podés editar`:`solo lectura`} · ${w(e.actualizadaEn)}</small></span>
                    </button></li>`).join(``)}</ul>${t.length>8?`<p class="mesa-mas">y ${t.length-8} más</p>`:``}`:`<div class="mesa-vacio"><p>Todavía no hay nada acá.</p><p class="mesa-vacio-ayuda">Compartí una nota, una lista o un pizarrón con la mesa y lo van a ver todos.</p></div>`;return`
            <section class="mesa-tarjeta">
                <header class="mesa-tarjeta-cab"><h3>Compartido con la mesa</h3>
                    <button type="button" class="btn btn-fantasma btn-chico" data-mesa-compartir>${S(`share`)} Compartir algo</button></header>
                ${n}
            </section>`},_=e=>Y(e.id).find(e=>e.tipo===`pizarron`)??null,v=e=>H(e.id)||`<span class="mesa-pizarron-vacio">${S(`draw`)}</span>`,T=e=>{let t=_(e);if(!t)return`
                <section class="mesa-tarjeta mesa-pizarron">
                    <header class="mesa-tarjeta-cab"><h3>Pizarrón en vivo</h3></header>
                    <div class="mesa-pizarron-vista mesa-pizarron-sin">${S(`draw`)}<p>Todavía no hay un pizarrón en esta mesa.</p></div>
                    <button type="button" class="btn btn-primario" data-mesa-crear-pizarron>${S(`add`)} Crear pizarrón para la mesa</button>
                </section>`;let n=e.miembros.filter(e=>e.id!==r.uid);return`
            <section class="mesa-tarjeta mesa-pizarron is-vivo">
                <header class="mesa-tarjeta-cab"><span class="mesa-vivo-punto" aria-hidden="true"></span><h3>Pizarrón en vivo</h3><span class="mesa-pizarron-con">${n.length?`con ${n.slice(0,2).map(e=>`@`+x(e.usuario)).join(` y `)}${n.length>2?` y ${n.length-2} más`:``}`:``}</span></header>
                <button type="button" class="mesa-pizarron-vista" data-mesa-nota="${t.id}" aria-label="Abrir ${x(t.titulo||`el pizarrón`)}">${v(t)}</button>
                <div class="mesa-pizarron-pie">
                    <button type="button" class="btn btn-primario" data-mesa-nota="${t.id}">${S(`draw`)} Abrir pizarrón</button>
                    <span class="mesa-pizarron-titulo"><strong>${x(t.titulo||`Sin título`)}</strong><small>${w(t.actualizadaEn)}</small></span>
                </div>
            </section>`},E=t=>{if(m?.id===t?.id||(m?.dejar(),m=null,!t))return;let n=t.id;m={id:n,dejar:z(n,()=>{let t=e.querySelector(`.mesa-pizarron-vista[data-mesa-nota="${n}"]`),r=I(`mias`).concat(I(`compartidas`)).find(e=>e.id===n);t&&r&&(t.innerHTML=v(r))})}},k=async(e,t)=>{t.setAttribute(`disabled`,``);let n=V(null,`pizarron`);B(n.id,{titulo:`Pizarrón de ${e.nombre}`,contenido:``});try{await L(n.id,e.id,!0),a(n.id)}catch(e){j(e.message||`No se pudo compartir el pizarrón con la mesa.`,`error`),t.removeAttribute(`disabled`)}},U=async e=>{if(!p.has(e)){p.add(e);try{f.set(e,await c(e,3))}finally{p.delete(e)}e===l&&Z()}},W=(e,t)=>{let n=t.de===r.uid,i=e.miembros.find(e=>e.id===t.de),a=t.cartaId?`${S(`mail`)} Mandó una carta`:t.adjunto&&!t.texto?`${S(`image`)} Foto`:t.notaId&&!t.texto?`${S(`description`)} Nota adjunta`:x(t.texto.slice(0,160));return`
            <div class="mesa-msj ${n?`is-mio`:``}">
                ${n?``:A(i??{id:t.de,usuario:`?`,avatarV:0},`avatar-mini`)}
                <div class="mesa-msj-globo">${n?``:`<small>@${x(i?.usuario??`?`)}</small>`}<span>${a}</span></div>
            </div>`},G=e=>{let n=o(t(e.id)),r=f.get(e.id);r||U(e.id);let i=r?r.length?`<button type="button" class="mesa-chat-vista" data-mesa-chat aria-label="Abrir el chat">${r.map(t=>W(e,t)).join(``)}</button>`:`<p class="mesa-chat-texto">Todavía no hay mensajes. ¡Arrancá vos!</p>`:`<p class="mesa-chat-texto">Cargando…</p>`;return`
            <section class="mesa-tarjeta mesa-chat">
                <header class="mesa-tarjeta-cab"><h3>Chat de la mesa</h3>${n?`<span class="insignia-chica" title="${n} sin leer">${n}</span>`:``}</header>
                ${i}
                <button type="button" class="btn btn-primario" data-mesa-chat>${S(`chat_bubble`)} Abrir el chat</button>
            </section>`},X=e=>{let n=o(t(e.id));return`
            <section class="mesa-tarjeta">
                <header class="mesa-tarjeta-cab"><h3>Chat de la mesa</h3>${n?`<span class="insignia-chica">${n}</span>`:``}</header>
                <p class="mesa-chat-texto">${n?`Tenés <strong>${n}</strong> ${n===1?`mensaje sin leer`:`mensajes sin leer`}.`:`Estás al día.`} Mensajes, fotos, notas adjuntas y cartas, como siempre.</p>
                <button type="button" class="btn btn-primario" data-mesa-chat>${S(`chat_bubble`)} Abrir el chat</button>
            </section>`},Z=()=>{let n=u();if(n.length&&b()||E(null),!n.length){e.innerHTML=`
                <div class="mesa mesa-inicio">
                    <div class="mesa-bienvenida">
                        <h2>Armá tu primera mesa</h2>
                        <p>Una mesa junta a tus amigos en un solo lugar: ven quién está, comparten notas, listas y pizarrones, y charlan.</p>
                        ${ee().amigos.length>0?`<button type="button" class="btn btn-primario" data-mesa-nueva>${S(`group_add`)} Nueva mesa</button>`:`<p class="mesa-vacio-ayuda">Primero necesitás agregar amigos.</p><button type="button" class="btn btn-primario" data-mesa-amigos>${S(`person_add`)} Ir a Amigos</button>`}
                        ${b()?`<button type="button" class="btn btn-fantasma" data-mesa-unirme>${S(`link`)} Tengo un link o código</button>`:``}
                    </div>
                </div>`;return}let i=n.find(e=>e.id===l)??n[0];l=i.id;let a=i.miembros.filter(e=>e.id===r.uid||O(e.id)).length;e.innerHTML=`
            <div class="mesa">
                <nav class="mesa-selector" aria-label="Tus mesas">
                    ${n.map(e=>{let n=o(t(e.id));return`<button type="button" class="mesa-chip ${e.id===i.id?`is-active`:``}" data-mesa-elegir="${e.id}">
                                ${F(e,`mesa-chip-avatar`)}<span>${x(e.nombre)}</span>${n?`<span class="insignia-chica">${n}</span>`:``}</button>`}).join(``)}
                    <button type="button" class="mesa-chip mesa-chip-nueva" data-mesa-nueva>${S(`add`)} Nueva mesa</button>
                    ${b()?`<button type="button" class="mesa-chip mesa-chip-nueva" data-mesa-unirme title="Entrar a una mesa con un link o código">${S(`link`)} Unirme</button>`:``}
                </nav>
                <header class="mesa-cab">
                    ${F(i,`mesa-cab-avatar`)}
                    <div class="mesa-cab-texto">
                        <h2>${x(i.nombre)}</h2>
                        <p>${i.miembros.length} ${i.miembros.length===1?`persona`:`personas`} · ${a} en línea</p>
                    </div>
                    <div class="mesa-cab-acciones">
                        <button type="button" class="btn btn-primario" data-mesa-invitar>${S(`group_add`)} Invitar</button>
                        <button type="button" class="btn-icono" data-mesa-opciones aria-label="Opciones de la mesa" title="Miembros y opciones">${S(`tune`)}</button>
                    </div>
                </header>
                <div class="mesa-gente">${h(i)}</div>
                ${b()?`<div class="mesa-columnas mesa-columnas-vivo">${T(i)}<div class="mesa-columna">${G(i)}${g(i)}</div></div>`:`<div class="mesa-columnas">${g(i)}${X(i)}</div>`}
            </div>`,b()&&E(_(i))},Q=C(()=>{for(let e of f.keys())U(e)},300),ae=()=>{b()&&Q(),Z()},oe=e=>{let t=ie(e.id),n=document.createElement(`dialog`);n.className=`dialogo dialogo-mesa`,document.body.appendChild(n),n.innerHTML=`
            <div class="dialogo-cuerpo">
                <header class="dialogo-encabezado"><h3 class="dialogo-titulo">Compartir con ${x(e.nombre)}</h3>
                    <button type="button" class="btn-icono" data-cerrar aria-label="Cerrar">${S(`close`)}</button></header>
                ${t.length?`<p class="mesa-vacio-ayuda">Elegí una nota. Los de la mesa van a poder verla y editarla.</p>
                       <ul class="mesa-lista mesa-lista-elegir">${t.slice(0,40).map(e=>`<li><button type="button" class="mesa-nota" data-sumar-nota="${e.id}">
                                    <span class="mesa-nota-icono">${S(q[e.tipo])}</span>
                                    <span class="mesa-nota-texto"><strong>${x(e.titulo||`Sin título`)}</strong><small>${J[e.tipo]}</small></span></button></li>`).join(``)}</ul>`:`<p class="mesa-vacio-ayuda">No tenés notas para sumar: todas las que se pueden compartir ya están en esta mesa.</p>`}
            </div>`;let r=()=>D(n);n.addEventListener(`click`,async t=>{t.stopPropagation();let i=t.target;if(t.target===n||i.closest(`[data-cerrar]`))return r();let a=i.closest(`[data-sumar-nota]`);if(a){a.setAttribute(`disabled`,``);try{await L(a.dataset.sumarNota,e.id,!0)}finally{r(),Z()}}}),n.addEventListener(`cancel`,e=>{e.preventDefault(),r()}),n.showModal()},$=e=>{let t=e.target,o=u().find(e=>e.id===l),s=t.closest(`[data-mesa-elegir]`);if(s)return l=s.dataset.mesaElegir,n(K,l),Z();if(t.closest(`[data-mesa-nueva]`))return M(e=>{l=e,n(K,e),Z()});if(t.closest(`[data-mesa-amigos]`))return P(`amigos`);if(t.closest(`[data-mesa-unirme]`))return re(e=>{l=e,n(K,e),Z()});if(!o)return;if(t.closest(`[data-mesa-chat]`))return i(o.id);let c=t.closest(`[data-mesa-crear-pizarron]`);if(c)return void k(o,c);let d=t.closest(`[data-mesa-nota]`);if(d)return a(d.dataset.mesaNota);if(t.closest(`[data-mesa-compartir]`))return oe(o);if(t.closest(`[data-mesa-opciones]`))return N(o.id,r,Z);if(t.closest(`[data-mesa-invitar]`)){let e=()=>{N(o.id,r,Z),document.querySelector(`.dialogo-grupo [data-sumar]`)?.click()};b()?ne(o,e):e()}};e.addEventListener(`click`,$);let se=[d(Z),te(Z),y(ae),R(Z)];return Z(),()=>{e.removeEventListener(`click`,$),E(null),Q.cancelar(),se.forEach(e=>typeof e==`function`?e():void 0)}};export{X as montarMesa};