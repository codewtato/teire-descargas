import{A as e,I as t,R as n}from"./escritorio-ClokzgSg.js";import{i as r}from"./supabase-DZzOZ5hR.js";import{i}from"./disenoNuevo-BPBOsEUC.js";import{a,o,s,t as c}from"./util-JpedViOj.js";import{i as l,n as u,t as d}from"./interruptores-Co6fHd_4.js";import{c as f,f as p,g as m,i as h,l as g,p as _,t as v}from"./avisos-ZTE87heg.js";import{a as y,c as ee,i as b,l as x,n as S,r as C}from"./soporte-CZcyADMq.js";import{C as w,_ as te,a as ne,b as T,c as E,d as re,f as D,g as ie,h as O,l as k,o as A,p as j,r as ae,t as oe,u as se,v as ce,w as le,x as ue,y as M}from"./regalos-ks2YJjZG.js";var de=(e,t)=>new Promise(n=>{let r=!t.tienePin;e.innerHTML=`
            <form class="admin-pin" novalidate>
                <span class="admin-pin-icono">${s(`admin_panel_settings`)}</span>
                <h3>${r?`Creá tu PIN de admin`:`PIN de admin`}</h3>
                <p class="admin-ayuda">${r?`Para entrar al panel (y dar Premium) vas a necesitar este PIN, aunque alguien tenga tu sesión. Mínimo 6 caracteres. Guardalo bien.`:`Ingresá tu PIN para ver el panel. Se vuelve a cerrar solo a los 10 minutos o al salir.`}</p>
                <input type="password" class="campo-simple" id="admin-pin" placeholder="PIN de admin" autocomplete="off" maxlength="64">
                ${r?`<input type="password" class="campo-simple" id="admin-pin-2" placeholder="Repetí el PIN" autocomplete="off" maxlength="64">`:``}
                <p class="form-error" id="admin-pin-error" role="alert">${t.bloqueadoHasta?a(w(`bloqueado`)):``}</p>
                <button type="submit" class="btn btn-primario">${s(`lock_open`)} ${r?`Crear PIN`:`Entrar`}</button>
            </form>
        `;let i=c(`#admin-pin`,e),o=e.querySelector(`#admin-pin-2`),l=c(`#admin-pin-error`,e);i.focus(),c(`form`,e).addEventListener(`submit`,async t=>{if(t.preventDefault(),l.textContent=``,o&&i.value!==o.value)return l.textContent=`Los PIN no coinciden.`;let a=e.querySelector(`button[type=submit]`);a.disabled=!0;try{let e=r?await E(i.value):await k(i.value);if(e===`ok`)return n(!0);l.textContent=w(e),i.value=``,o&&(o.value=``),i.focus()}catch(e){l.textContent=e instanceof Error?e.message:`No se pudo comprobar el PIN.`}a.disabled=!1})});ue(e=>new Promise(t=>{let n=document.createElement(`dialog`);n.className=`dialogo dialogo-pin`,document.body.appendChild(n),n.innerHTML=`
            <form class="dialogo-cuerpo" novalidate>
                <div class="pin-icono">${s(`admin_panel_settings`)}</div>
                <h3 class="dialogo-titulo">PIN de admin</h3>
                <p class="pin-ayuda">${a(e)}</p>
                <input type="password" class="campo-simple" id="pin-confirmar" placeholder="PIN de admin" autocomplete="off" maxlength="64">
                <div class="dialogo-botones">
                    <button type="button" class="btn btn-fantasma" data-cancelar>Cancelar</button>
                    <button type="submit" class="btn btn-primario">${s(`check`)} Confirmar</button>
                </div>
            </form>
        `;let r=!1,i=e=>{r||(r=!0,f(n),t(e))};n.addEventListener(`cancel`,e=>{e.preventDefault(),i(null)}),n.addEventListener(`click`,e=>{let t=e.target;(t===n||t.closest(`[data-cancelar]`))&&i(null)}),c(`form`,n).addEventListener(`submit`,e=>{e.preventDefault();let t=c(`#pin-confirmar`,n).value;t&&i(t)}),n.showModal(),c(`#pin-confirmar`,n).focus()}));var N=`#9085e9`,fe=`#199e70`,P=[`#3987e5`,`#d95926`,`#199e70`],F=180,I=(e,t)=>e.style.display=t?``:`none`,L={arriba:12,abajo:22,izquierda:30,derecha:10},pe=e=>{if(e<=4)return 4;let t=10**Math.floor(Math.log10(e));return[1,2,2.5,5,10].map(e=>e*t).find(t=>t>=e)??e},R=(e,t)=>{let{series:n,etiquetas:r,tipo:i}=t,o=t.alto??F;e.classList.add(`grafico`);let s=()=>{let t=Math.max(240,e.clientWidth),s=pe(Math.max(1,...n.flatMap(e=>e.valores))),c=r.length,l=t-L.izquierda-L.derecha,u=o-L.arriba-L.abajo,d=e=>L.izquierda+(i===`barras`?(e+.5)*(l/c):c===1?l/2:e*l/(c-1)),f=e=>L.arriba+u-e/s*u,p=[0,.5,1].map(e=>{let n=Math.round(s*e);return`
                <line x1="${L.izquierda}" x2="${t-L.derecha}" y1="${f(n)}" y2="${f(n)}" class="grafico-grilla"/>
                <text x="${L.izquierda-6}" y="${f(n)+3.5}" class="grafico-eje" text-anchor="end">${n}</text>
            `}).join(``),m=[0,Math.floor((c-1)/2),c-1].filter((e,t,n)=>n.indexOf(e)===t).map(e=>`<text x="${d(e)}" y="${o-6}" class="grafico-eje" text-anchor="${e===0?`start`:e===c-1?`end`:`middle`}">${a(r[e])}</text>`).join(``),h=``;if(i===`barras`){let e=n[0],t=Math.max(2,l/c-2);h=e.valores.map((n,r)=>{if(!n)return``;let i=Math.max(2,f(0)-f(n)),a=Math.min(4,t/2,i),[o,s,c,l]=[d(r)-t/2,f(0)-i,d(r)+t/2,f(0)];return`<path d="M${o},${l} V${s+a} Q${o},${s} ${o+a},${s} H${c-a} Q${c},${s} ${c},${s+a} V${l} Z" fill="${e.color}"/>`}).join(``)}else h=n.map(e=>{let t=e.valores.map((e,t)=>`${d(t)},${f(e)}`).join(` `);return`${n.length===1?`<polygon points="${d(0)},${f(0)} ${t} ${d(c-1)},${f(0)}" fill="${e.color}" opacity="0.12"/>`:``}<polyline points="${t}" fill="none" stroke="${e.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`}).join(``);e.innerHTML=`
            ${n.length>1?`<div class="grafico-leyenda">${n.map(e=>`<span><i style="background:${e.color}"></i>${a(e.nombre)}</span>`).join(``)}</div>`:``}
            <svg viewBox="0 0 ${t} ${o}" width="100%" height="${o}" preserveAspectRatio="none" role="img" aria-label="${a(n.map(e=>e.nombre).join(` y `))}">
                ${p}
                ${h}
                <line class="grafico-guia" y1="${L.arriba}" y2="${f(0)}" x1="0" x2="0" style="display:none"/>
                ${n.map((e,t)=>`<circle class="grafico-punto" data-serie="${t}" r="4.5" fill="${e.color}" style="display:none"/>`).join(``)}
                ${m}
            </svg>
            <div class="grafico-tooltip" hidden></div>
        `;let g=e.querySelector(`svg`),_=g.querySelector(`.grafico-guia`),v=e.querySelector(`.grafico-tooltip`);g.addEventListener(`pointermove`,e=>{let o=g.getBoundingClientRect(),s=(e.clientX-o.left)/o.width*t,u=i===`barras`?Math.floor((s-L.izquierda)/l*c):Math.round((s-L.izquierda)/l*(c-1));u=Math.max(0,Math.min(c-1,u)),I(_,i!==`barras`),_.setAttribute(`x1`,String(d(u))),_.setAttribute(`x2`,String(d(u))),g.querySelectorAll(`.grafico-punto`).forEach(e=>{let t=n[Number(e.dataset.serie)];I(e,i!==`barras`),e.setAttribute(`cx`,String(d(u))),e.setAttribute(`cy`,String(f(t.valores[u])))}),v.hidden=!1,v.innerHTML=`<strong>${a(r[u])}</strong>${n.map(e=>`<span><i style="background:${e.color}"></i>${a(e.nombre)}: <b>${e.valores[u]}</b></span>`).join(``)}`;let p=d(u)/t*o.width;v.style.left=`${Math.min(Math.max(p,70),o.width-70)}px`}),g.addEventListener(`pointerleave`,()=>{v.hidden=!0,I(_,!1),g.querySelectorAll(`.grafico-punto`).forEach(e=>I(e,!1))})};s();let c=e.clientWidth,l=0,u=new ResizeObserver(()=>{cancelAnimationFrame(l),l=requestAnimationFrame(()=>{Math.abs(e.clientWidth-c)<24||(c=e.clientWidth,s())})});return u.observe(e),()=>{cancelAnimationFrame(l),u.disconnect()}},z=(e,t)=>`
    <table class="grafico-tabla">
        <thead><tr><th>${n(`graficos.dia`)}</th>${t.map(e=>`<th>${a(e.nombre)}</th>`).join(``)}</tr></thead>
        <tbody>${e.map((e,n)=>`<tr><td>${a(e)}</td>${t.map(e=>`<td>${e.valores[n]}</td>`).join(``)}</tr>`).join(``)}</tbody>
    </table>
`,me={abierto:`Sin responder`,respondido:`Respondida`,cerrado:`Resuelta`},B={email:`Mail y contraseña`,google:`Google`,discord:`Discord`,github:`GitHub`},V=e=>new Date(e).toLocaleDateString(t(),{day:`numeric`,month:`long`,year:`numeric`}),H=e=>new Date(`${e}T12:00:00`).toLocaleDateString(t(),{day:`numeric`,month:`short`}),he=async e=>{if(!r)return null;let{data:t}=await r.from(`perfiles`).select(`id`).eq(`usuario`,e).maybeSingle();return t?.id??null},U=(e,t,n=``)=>`
    <div class="ficha-dato">
        <span>${e}</span>
        <strong>${t}</strong>
        ${n?`<small>${n}</small>`:``}
    </div>
`,W=async e=>{let n=document.createElement(`dialog`);n.className=`dialogo dialogo-ficha`,n.innerHTML=`<div class="vacio">${s(`sync`,`girando`)}<p>Cargando...</p></div>`,document.body.appendChild(n),n.showModal();let r=()=>{},i=()=>{r(),f(n)};n.addEventListener(`cancel`,e=>{e.preventDefault(),i()}),n.addEventListener(`click`,e=>{e.target===n&&i()});let l,u;try{[l,u]=await Promise.all([O(e),A().then(t=>t.get(e))])}catch(e){v(e instanceof Error?e.message:`No se pudo cargar el usuario.`,`error`),i();return}let d=()=>{r();let e=_().includes(l.id)||u!==void 0,i=u&&u!==`en-linea`?` · ${{ausente:`Ausente`,"no-molestar":`No molestar`,invisible:`Invisible`}[u]}`:``,d=e?`<span class="ficha-en-linea">En línea ahora${i}</span>`:l.ultimo_dia?`Usó Teire ${l.ultimo_dia===j()?`hoy`:`el ${H(l.ultimo_dia)}`}`:`Todavía no hay registro de uso`;n.innerHTML=`
            <div class="ficha">
                <header class="ficha-encabezado">
                    <button type="button" class="btn-icono" data-cerrar aria-label="Cerrar">${s(`arrow_back`)}</button>
                    <span>Ficha de usuario</span>
                </header>
                <div class="ficha-cuerpo">
                    <section class="ficha-quien">
                        ${g({id:l.id,usuario:l.usuario,avatarV:l.avatar_v,premium:l.premium},`avatar-grande`,e,u)}
                        <div class="ficha-nombre">
                            <h2>@${a(l.usuario)}</h2>
                            <p>${a(l.email??`sin mail`)}</p>
                            <p class="ficha-insignias">
                                ${l.premium?`<span class="ficha-insignia ficha-premium">${s(`workspace_premium`)} Premium</span>`:``}
                                ${l.admin?`<span class="ficha-insignia">${s(`admin_panel_settings`)} Admin</span>`:``}
                                ${l.interes_premium&&!l.premium?`<span class="ficha-insignia">${s(`star`)} Le interesa Premium</span>`:``}
                            </p>
                            <p class="ficha-detalle">${d} · Se unió el ${V(l.creado_en)} · Entra con ${a(B[l.proveedor]??l.proveedor)}</p>
                        </div>
                    </section>

                    <div class="ficha-acciones">
                        <button type="button" class="btn btn-primario btn-chico" data-escribir>${s(`chat`)} Escribirle</button>
                        <button type="button" class="btn btn-secundario btn-chico" data-premium>${s(`workspace_premium`)} ${l.premium?`Sacar Premium`:`Dar Premium`}</button>
                    </div>
                    <form class="ficha-escribir" data-form hidden>
                        <input type="text" data-tema maxlength="80" placeholder="Asunto (ej: Sobre Teire Premium)" value="${l.interes_premium&&!l.premium?`Sobre Teire Premium`:`Mensaje de Teire`}">
                        <textarea data-texto rows="3" maxlength="4000" placeholder="Escribile... Le llega a su sección de Ayuda y te puede responder."></textarea>
                        <div class="dialogo-botones">
                            <button type="button" class="btn btn-fantasma btn-chico" data-cancelar>Cancelar</button>
                            <button type="submit" class="btn btn-primario btn-chico">${s(`send`)} Mandar</button>
                        </div>
                    </form>

                    <h3 class="ficha-titulo">Tiempo usando Teire</h3>
                    <div class="ficha-datos">
                        ${U(`Hoy`,D(l.segundos_hoy))}
                        ${U(`Últimos 7 días`,D(l.segundos_7d))}
                        ${U(`Últimos 30 días`,D(l.segundos_30d),`${l.dias_30d} ${l.dias_30d===1?`día activo`:`días activos`}`)}
                        ${U(`Desde siempre`,D(l.segundos_total),`${l.dias_total} ${l.dias_total===1?`dia`:`dias`} en total`)}
                    </div>
                    <section class="admin-bloque ficha-grafico">
                        <header class="admin-bloque-encabezado">
                            <h3>Minutos por día</h3>
                            <button type="button" class="btn-link" data-tabla>Ver como tabla</button>
                        </header>
                        <div data-grafico></div>
                        <div class="admin-tabla" data-tabla-caja hidden></div>
                    </section>

                    <h3 class="ficha-titulo">Actividad</h3>
                    <div class="ficha-datos">
                        ${U(`Notas`,String(l.notas),`+${l.notas_30d} en el mes`)}
                        ${U(`Listas`,String(l.listas??0))}
                        ${U(`Pizarrones`,String(l.pizarrones??0))}
                        ${U(`Notas compartidas`,String(l.compartidas))}
                        ${U(`Mensajes del mes`,String(l.mensajes_30d))}
                        ${U(`Amigos`,String(l.amigos),`${l.grupos} ${l.grupos===1?`grupo`:`grupos`}`)}
                    </div>

                    <section class="admin-bloque ficha-grafico">
                        <header class="admin-bloque-encabezado">
                            <h3>Lo que creó por día</h3>
                            <button type="button" class="btn-link" data-tabla-creado>Ver como tabla</button>
                        </header>
                        <div data-grafico-creado></div>
                        <div class="admin-tabla" data-tabla-creado-caja hidden></div>
                    </section>

                    <h3 class="ficha-titulo">Consultas a soporte</h3>
                    ${l.consultas.length?`<ul class="admin-consultas">${l.consultas.map(e=>`
                            <li>
                                <button type="button" class="admin-consulta" data-consulta="${e.id}">
                                    <span class="admin-estado admin-estado-${e.estado}">${me[e.estado]}</span>
                                    <span class="admin-consulta-texto"><strong>${a(e.tema)}</strong><small>${o(e.actualizado_en)}</small></span>
                                    ${s(`chevron_right`)}
                                </button>
                            </li>
                        `).join(``)}</ul>`:`<p class="admin-ayuda">No escribió nunca a soporte.</p>`}

                    ${l.compras.length?`<h3 class="ficha-titulo">Compras</h3>
                           <ul class="admin-lista">${l.compras.map(e=>`<li><span>${a(e.producto)}</span><strong>${e.monto.toLocaleString(t())} ${a(e.moneda)}</strong><small>${o(e.creada_en)}</small></li>`).join(``)}</ul>`:``}
                </div>
            </div>
        `;let f=[{nombre:`Minutos de uso`,color:N,valores:l.por_dia.map(e=>Math.round(e.segundos/60))}],p=l.por_dia.map(e=>H(e.dia)),m=R(c(`[data-grafico]`,n),{series:f,etiquetas:p,tipo:`barras`,alto:150}),h=[{nombre:`Notas`,color:P[0],valores:l.por_dia.map(e=>e.notas_texto??0)},{nombre:`Listas`,color:P[1],valores:l.por_dia.map(e=>e.listas??0)},{nombre:`Pizarrones`,color:P[2],valores:l.por_dia.map(e=>e.pizarrones??0)}],v=R(c(`[data-grafico-creado]`,n),{series:h,etiquetas:p,tipo:`linea`,alto:150});r=()=>{m(),v()},c(`[data-tabla-creado]`,n).addEventListener(`click`,e=>{let t=c(`[data-tabla-creado-caja]`,n);t.hidden=!t.hidden,t.hidden||(t.innerHTML=z(p,h)),e.currentTarget.textContent=t.hidden?`Ver como tabla`:`Ocultar tabla`}),c(`[data-tabla]`,n).addEventListener(`click`,e=>{let t=c(`[data-tabla-caja]`,n);t.hidden=!t.hidden,t.hidden||(t.innerHTML=z(p,f)),e.currentTarget.textContent=t.hidden?`Ver como tabla`:`Ocultar tabla`})};d();let p=e=>({id:e.id,usuarioId:l.id,usuario:l.usuario,tema:e.tema,estado:e.estado,info:{},creadoEn:e.actualizado_en,actualizadoEn:e.actualizado_en});n.addEventListener(`click`,async e=>{e.stopPropagation();let t=e.target;if(t===n||t.closest(`[data-cerrar]`))return i();if(t.closest(`[data-escribir]`)){let e=c(`[data-form]`,n);e.hidden=!e.hidden,e.hidden||c(`[data-texto]`,n).focus();return}if(t.closest(`[data-cancelar]`)){c(`[data-form]`,n).hidden=!0;return}let r=t.closest(`[data-premium]`);if(r){let e=!l.premium,t=e?`¿Darle Teire Premium a @${l.usuario}?`:`¿Sacarle Teire Premium a @${l.usuario}?`;if(!await h(t,e?`Dar Premium`:`Sacar Premium`,!e))return;r.disabled=!0;try{await T(l.id,e),l={...l,premium:e},v(e?`@${l.usuario} ya tiene Premium ✨`:`@${l.usuario} ya no tiene Premium.`),d()}catch(e){v(e instanceof Error?e.message:`No se pudo cambiar Premium.`,`error`),r.disabled=!1}return}let a=t.closest(`[data-consulta]`),o=a&&l.consultas.find(e=>e.id===a.dataset.consulta);o&&Te(p(o),e=>{l={...l,consultas:l.consultas.map(t=>t.id===o.id?{...t,estado:e}:t)},d()},()=>{l={...l,consultas:l.consultas.filter(e=>e.id!==o.id)},d()})}),n.addEventListener(`submit`,async e=>{e.preventDefault();let t=c(`[data-tema]`,n).value.trim()||`Mensaje de Teire`,r=c(`[data-texto]`,n).value.trim();if(!r)return;let i=n.querySelector(`[data-form] [type=submit]`);i.disabled=!0;try{let e=await se(l.id,t,r);v(`Listo: le llegó a @${l.usuario} en su Ayuda.`),l={...l,consultas:[{id:e,tema:t,estado:`respondido`,actualizado_en:new Date().toISOString()},...l.consultas]},d()}catch(e){v(e instanceof Error?e.message:`No se pudo mandar.`,`error`),i.disabled=!1}})},G={ia:{nombre:`interruptores.ia`,ayuda:`interruptores.iaAyuda`},dictado:{nombre:`interruptores.dictado`,ayuda:`interruptores.dictadoAyuda`},compu:{nombre:`interruptores.compu`,ayuda:`interruptores.compuAyuda`}},ge=()=>`<section class="admin-bloque admin-interruptores" id="admin-interruptores" aria-busy="true"><p class="admin-ayuda">${n(`interruptores.cargando`)}</p></section>`,_e=async e=>{let t=e.querySelector(`#admin-interruptores`);if(!t)return;let r=async()=>{let e=await l();if(t.removeAttribute(`aria-busy`),!e){t.innerHTML=`<header class="admin-bloque-encabezado"><h3>${n(`interruptores.titulo`)}</h3></header><p class="admin-ayuda">${n(`interruptores.sinMigracion`)}</p>`;return}let r=e.estado.some(e=>e.apagado);t.classList.toggle(`hay-apagado`,r),t.innerHTML=`
            <header class="admin-bloque-encabezado"><h3>${s(`power_settings_new`)} ${n(`interruptores.titulo`)}</h3>${r?`<span class="admin-contador admin-pausa">${n(`interruptores.hayEnPausa`)}</span>`:``}</header>
            <p class="admin-ayuda">${n(`interruptores.ayuda`)}</p>
            ${[...e.estado].sort((e,t)=>d.indexOf(e.id)-d.indexOf(t.id)).map(e=>{let t=G[e.id];if(!t)return``;let r=e.por?n(`interruptores.cambiadoPor`,{quien:`@${a(e.por)}`,cuando:o(e.en)}):``;return`<label class="interruptor${e.apagado?` apagado`:``}"><span><span class="admin-interruptor-nombre">${n(t.nombre)} <b class="admin-estado">${n(e.apagado?`interruptores.enPausa`:`interruptores.anda`)}</b></span><small>${n(t.ayuda)}${r?` · ${r}`:``}</small></span><input type="checkbox" role="switch" data-interruptor="${e.id}" ${e.apagado?``:`checked`}></label>`}).join(``)}
            ${e.registro.length?`<details class="admin-interruptores-registro"><summary>${n(`interruptores.registro`)}</summary><ul>${e.registro.map(e=>`<li>${n(e.apagado?`interruptores.registroApago`:`interruptores.registroPrendio`,{quien:e.por?`@${a(e.por)}`:`?`,que:n(G[e.interruptor]?.nombre??`interruptores.ia`)})} <time>${o(e.en)}</time></li>`).join(``)}</ul></details>`:``}`};t.addEventListener(`change`,async e=>{let t=e.target.closest(`[data-interruptor]`);if(!t)return;let i=t.dataset.interruptor,a=!t.checked;if(a&&!await h(n(`interruptores.confirmarApagar`,{que:n(G[i].nombre)}),n(`interruptores.apagar`),!0))t.checked=!0;else{t.disabled=!0;try{await u(i,a),v(n(a?`interruptores.apagado`:`interruptores.prendido`,{que:n(G[i].nombre)}))}catch{t.checked=!a,v(n(`interruptores.noSePudo`),`error`)}await r()}}),await r()},K=e=>e.toLocaleString(`es-AR`),q=e=>new Date(`${e}T12:00:00`).toLocaleDateString(`es-AR`,{day:`numeric`,month:`short`}),J=(e,t,n=``)=>`
    <div class="admin-tile">
        <span class="admin-tile-titulo">${e}</span>
        <strong class="admin-tile-valor">${typeof t==`number`?K(t):a(t)}</strong>
        ${n?`<span class="admin-tile-detalle">${n}</span>`:``}
    </div>
`,ve={"en-linea":`En línea`,ausente:`Ausente`,"no-molestar":`No molestar`,invisible:`Invisible`},ye=async()=>{let e=await A(),t=new Set([..._(),...e.keys()]);return(await le([...t])).map(t=>({...t,estado:e.get(t.id)??m(t.id)}))},be=e=>e>=1024**3?`${(e/1024**3).toFixed(2)} GB`:e>=1024**2?`${(e/1024**2).toFixed(1)} MB`:`${Math.max(1,Math.round(e/1024))} KB`,xe={imagenes:`imagenes`,avatares:`fotos de perfil`,audios:`audios`,chat:`chats`,guardados:`guardados`},Y=(e,t,n,r,i)=>{let a=n?Math.min(1,t/n):0;return`
        <div class="admin-medidor ${a>=.95?`is-lleno`:a>=.8?`is-casi`:``}">
            <div class="admin-medidor-arriba"><span>${e}</span><strong>${r(t)} <small>/ ${r(n)} · ${Math.round(a*100)}%</small></strong></div>
            <div class="admin-medidor-barra" role="meter" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${t}" aria-label="${e}"><span style="width: ${Math.max(a*100,t?1.5:0)}%"></span></div>
            <small class="admin-medidor-detalle">${i}</small>
        </div>
    `},X=e=>`
    <header class="admin-bloque-encabezado"><h3>Conectados ahora</h3><span class="admin-contador">${e.length}</span></header>
    ${e.length?`<ul class="admin-lista">${e.map(e=>`<li><button type="button" class="admin-persona" data-usuario-id="${e.id}">${g({id:e.id,usuario:e.usuario,avatarV:e.avatar_v,premium:e.premium},`avatar-mini`,!0,e.estado)}<span>@${a(e.usuario)}<small class="admin-estado admin-estado-${e.estado}"> · ${ve[e.estado]}</small></span>${s(`chevron_right`)}</button></li>`).join(``)}</ul>`:`<p class="admin-ayuda">Nadie conectado en este momento.</p>`}
`,Se={abierto:`Sin responder`,respondido:`Respondida`,cerrado:`Resuelta`},Ce=async t=>{let n=new AbortController;t.innerHTML=`<div class="vacio">${s(`sync`,`girando`)}<p>Cargando el panel...</p></div>`;try{let e=await re();if(e.esAdmin&&!e.desbloqueado&&!await de(t,e))return()=>{};t.innerHTML=`<div class="vacio">${s(`sync`,`girando`)}<p>Cargando el panel...</p></div>`}catch{}let r;try{r=await te()}catch{return t.innerHTML=`<div class="vacio">${s(`error`,`vacio-icono`)}<p>No se pudo cargar el panel. ¿Tu cuenta es admin?</p></div>`,()=>{}}let[l,u,d,f,m]=await Promise.all([ye(),ee(!0),ae(),ie(),ce()]),_=i();_&&u.sort((e,t)=>Number(t.estado===`abierto`)-Number(e.estado===`abierto`));let y=_?`#5FD4A0`:N,b=_?`#FFC86B`:fe,x=_?`#7FD6E8`:N,S=_?[`#5FD4A0`,`#FFC86B`,`#7FD6E8`]:P,C=r.por_dia.map(e=>q(e.dia)),w=[{nombre:`Usuarios activos`,color:y,valores:r.por_dia.map(e=>e.activos)}],T=[{nombre:`Usuarios nuevos`,color:y,valores:r.por_dia.map(e=>e.nuevos)}],E=[{nombre:`Minutos de uso`,color:x,valores:r.por_dia.map(e=>Math.round((e.segundos??0)/60))}],O=r.activos_30d||1,k=[{nombre:`Notas`,color:S[0],valores:r.por_dia.map(e=>e.notas_texto??0)},{nombre:`Listas`,color:S[1],valores:r.por_dia.map(e=>e.listas??0)},{nombre:`Pizarrones`,color:S[2],valores:r.por_dia.map(e=>e.pizarrones??0)}],A=f?.ia_por_dia.map(e=>q(e.dia))??[],j=[{nombre:`Pedidos a Pepi IA`,color:y,valores:f?.ia_por_dia.map(e=>e.pedidos)??[]}],se=m?.isla.por_dia.map(e=>q(e.dia))??[],le=[{nombre:`Con la isla prendida`,color:y,valores:m?.isla.por_dia.map(e=>e.personas)??[]},{nombre:`Guardaron con la isla`,color:b,valores:m?.isla_guardar.por_dia.map(e=>e.personas)??[]},{nombre:`La tocaron o respondieron`,color:x,valores:m?.isla_accion.por_dia.map(e=>e.personas)??[]}],ue=[{nombre:`Personas en el Espacio`,color:y,valores:m?.espacio.por_dia.map(e=>e.personas)??[]},{nombre:`Veces que entraron`,color:b,valores:m?.espacio.por_dia.map(e=>e.veces)??[]}],M=[{nombre:`Notas nuevas`,color:y,valores:r.por_dia.map(e=>e.notas)},{nombre:`Mensajes`,color:b,valores:r.por_dia.map(e=>e.mensajes)}],F=(e,t,n)=>`
        <header class="admin-bloque-encabezado">
            <h3>${t}</h3>
            <button type="button" class="btn-link" data-tabla="${e}">Ver como tabla</button>
        </header>
        <p class="admin-ayuda">${n}</p>
        <div id="${e}"></div>
        <div class="admin-tabla" id="${e}-tabla" hidden></div>
    `,I=(e,t,n)=>`
        <section class="admin-bloque">
            <header class="admin-bloque-encabezado">
                <h3>${t}</h3>
                <button type="button" class="btn-link" data-tabla="${e}">Ver como tabla</button>
            </header>
            <p class="admin-ayuda">${n}</p>
            <div id="${e}"></div>
            <div class="admin-tabla" id="${e}-tabla" hidden></div>
        </section>
    `,L=`
            ${e.admin?.length?`
                <section class="admin-bloque admin-novedades">
                    <header class="admin-bloque-encabezado"><h3>${s(`auto_awesome`)} Novedades del panel en la ${a(e.version)}</h3></header>
                    <ul>${e.admin.map(e=>`<li>${a(e)}</li>`).join(``)}</ul>
                </section>
            `:``}
`,pe=`
            <div class="admin-tiles">
                ${J(`Usuarios`,r.usuarios,`+${r.nuevos_7d} esta semana`)}
                ${J(`Activos hoy`,r.activos_hoy,`${r.activos_7d} en 7 días`)}
                ${J(`Activos en el mes`,r.activos_30d,r.usuarios?`${Math.round(r.activos_30d/r.usuarios*100)}% de los usuarios`:``)}
                ${J(`Premium`,r.premium,`${r.interesados_premium} interesados`)}
                ${J(`Notas`,r.notas,`+${r.notas_30d} en el mes · ${r.listas_30d??0} listas · ${r.pizarrones_30d??0} pizarrones`)}
                ${J(`Mensajes del mes`,r.mensajes_30d,`${r.grupos} grupos`)}
                ${J(`Tiempo de uso hoy`,D(r.segundos_hoy,!0),`${D(r.segundos_30d,!0)} en el mes`)}
                ${J(`Promedio por usuario`,D(r.segundos_30d/O,!0),`en el mes (usuarios activos)`)}
            </div>

`,me=`<section class="admin-bloque"><div id="admin-conectados">${X(l)}</div></section>`,B=`
            ${f?`
                <div class="admin-columnas">
                    <section class="admin-bloque">
                        <header class="admin-bloque-encabezado"><h3>Pepi IA <span class="etiqueta-beta">Beta</span></h3><button type="button" class="btn-link" data-tabla="graf-ia">Ver como tabla</button></header>
                        ${Y(`Pedidos hoy`,f.ia_hoy,f.ia_cupo,K,`de ${K(f.ia_cupo)} gratis por día para toda la app · ${f.ia_personas_hoy} ${f.ia_personas_hoy===1?`persona`:`personas`} hoy`)}
                        ${f.voz_cupo?Y(`Respuestas habladas hoy`,f.voz_hoy??0,f.voz_cupo,K,`la voz de Teire · ${f.voz_personas_hoy??0} ${f.voz_personas_hoy===1?`persona`:`personas`} hoy · 60 por persona (150 con Premium)`):``}
                        <p class="admin-ayuda">Cada persona puede hacer 20 pedidos por día (60 si es Premium). Últimos 14 días:</p>
                        <div id="graf-ia"></div>
                        <div class="admin-tabla" id="graf-ia-tabla" hidden></div>
                    </section>
                    <section class="admin-bloque">
                        <header class="admin-bloque-encabezado"><h3>Quién usó Pepi IA</h3><span class="admin-contador">7 días</span></header>
                        ${f.ia_quienes.length?`<ul class="admin-lista">${f.ia_quienes.map(e=>`<li><button type="button" class="admin-persona" data-usuario-id="${e.id}">${g({id:e.id,usuario:e.usuario,avatarV:e.avatar_v,premium:e.premium},`avatar-mini`)}<span>@${a(e.usuario)}<small>${e.hoy} hoy · ${e.semana} en la semana</small></span>${s(`chevron_right`)}</button></li>`).join(``)}</ul>`:`<p class="admin-ayuda">Nadie la usó esta semana.</p>`}
                    </section>
                </div>

            `:``}
`,V=`
            ${f?`
                <section class="admin-bloque admin-ancho">
                    <header class="admin-bloque-encabezado"><h3>Espacio en Supabase</h3></header>
                    <p class="admin-ayuda">Lo que ocupamos del plan gratis. Si algo pasa del 80%, hay que liberar espacio o pasar a un plan pago.</p>
                    <div class="admin-medidores">
                        ${Y(`Base de datos`,f.db_bytes,f.db_limite,be,`notas, mensajes, cuentas`)}
                        ${Y(`Archivos`,f.archivos_bytes,f.archivos_limite,be,Object.entries(f.archivos_por_carpeta).sort((e,t)=>t[1]-e[1]).slice(0,4).map(([e,t])=>`${a(xe[e]??e)} ${be(t)}`).join(` · `)||`sin archivos`)}
                    </div>
                </section>
            `:``}

`,H=B+V,U=e=>`${Math.round(e/O*100)}% de los activos del mes`,G=(e,t,n)=>`<div class="admin-cifra"><span>${e}</span><strong>${t.toLocaleString(`es-AR`)}</strong><small>${n}</small></div>`,ve=m?`
            <section class="admin-bloque admin-ancho">
                <header class="admin-bloque-encabezado"><h3>La isla</h3><button type="button" class="btn-link" data-tabla="graf-isla">Ver como tabla</button></header>
                <p class="admin-ayuda">Solo existe en la app de Windows. «Prendida» cuenta a quien abrió Teire con la isla activa ese día; las otras dos, a quien de verdad la usó.</p>
                <div class="admin-franja admin-franja-funciones">
                    ${G(`La tienen prendida`,m.isla.personas_30d,`${m.isla.personas_7d} esta semana · ${m.isla.personas_hoy} hoy · ${U(m.isla.personas_30d)}`)}
                    ${G(`Guardaron con ella`,m.isla_guardar.personas_30d,`${m.isla_guardar.veces_30d.toLocaleString(`es-AR`)} cosas guardadas en el mes · ${m.isla_guardar.personas_7d} personas esta semana`)}
                    ${G(`La tocaron o respondieron`,m.isla_accion.personas_30d,`${m.isla_accion.veces_30d.toLocaleString(`es-AR`)} veces en el mes · ${m.isla_accion.personas_7d} personas esta semana`)}
                </div>
                <div id="graf-isla"></div>
                <div class="admin-tabla" id="graf-isla-tabla" hidden></div>
            </section>
            <section class="admin-bloque admin-ancho">
                <header class="admin-bloque-encabezado"><h3>El Espacio</h3><button type="button" class="btn-link" data-tabla="graf-espacio">Ver como tabla</button></header>
                <p class="admin-ayuda">Cuenta cada vez que alguien entra a un Espacio (también los invitados con enlace que tienen cuenta).</p>
                <div class="admin-franja admin-franja-funciones">
                    ${G(`Entraron en el mes`,m.espacio.personas_30d,U(m.espacio.personas_30d))}
                    ${G(`Esta semana`,m.espacio.personas_7d,`${m.espacio.personas_hoy} hoy`)}
                    ${G(`Veces en el mes`,m.espacio.veces_30d,m.espacio.personas_30d?`${(m.espacio.veces_30d/m.espacio.personas_30d).toFixed(1)} por persona`:`todavía nadie`)}
                </div>
                <div id="graf-espacio"></div>
                <div class="admin-tabla" id="graf-espacio-tabla" hidden></div>
            </section>`:`<section class="admin-bloque"><header class="admin-bloque-encabezado"><h3>La isla y el Espacio</h3></header><p class="admin-ayuda">Todavía no se puede leer el uso: falta aplicar la migración «uso_funciones» en la base.</p></section>`,Ce=`
                <section class="admin-bloque">
                    <header class="admin-bloque-encabezado"><h3>Buscar un usuario</h3></header>
                    <form class="admin-buscar" id="admin-buscar">
                        <input type="search" id="admin-buscar-texto" placeholder="@usuario" autocomplete="off" maxlength="20">
                        <button type="submit" class="btn btn-secundario btn-chico">Ver ficha</button>
                    </form>
                    <p class="admin-ayuda">Tocá cualquier persona del panel para ver su ficha: tiempo de uso, actividad, consultas y para escribirle.</p>
                </section>
`,Ee=`
                <section class="admin-bloque">
                    <header class="admin-bloque-encabezado"><h3>Los que más usaron Teire este mes</h3><button type="button" class="btn btn-fantasma btn-chico" data-ver-todos>Ver todos</button></header>
                    ${r.top.length?`<table class="admin-ranking">
                            <thead><tr><th>#</th><th>Usuario</th><th>Tiempo</th><th>Días</th><th>Notas</th><th>Mensajes</th></tr></thead>
                            <tbody>${r.top.map((e,t)=>`
                                <tr class="admin-fila" data-usuario-id="${e.id}" tabindex="0"><td>${t+1}</td><td>@${a(e.usuario)} ${e.premium?s(`workspace_premium`,`admin-premium`):``}</td><td title="${D(e.segundos)}">${D(e.segundos??0,!0)}</td><td>${e.dias}</td><td>${e.notas}</td><td>${e.mensajes}</td></tr>
                            `).join(``)}</tbody>
                        </table>`:`<p class="admin-ayuda">Todavía no hay actividad este mes.</p>`}
                </section>
`,De=`
                <section class="admin-bloque">
                    <header class="admin-bloque-encabezado"><h3>Compras recientes</h3></header>
                    ${r.compras.length?`<ul class="admin-lista">${r.compras.map(e=>`<li><button type="button" class="admin-persona" ${e.usuario_id?`data-usuario-id="${e.usuario_id}"`:`disabled`}><span>@${a(e.usuario??`?`)} · ${a(e.producto)}</span><strong>${K(e.monto)} ${a(e.moneda)}</strong><small>${o(e.creada_en)}</small></button></li>`).join(``)}</ul>`:`<p class="admin-ayuda">Todavía no hay compras: los pagos se activan más adelante. Mientras tanto, estos son los interesados en Premium:</p>
                           ${r.interesados.length?`<ul class="admin-lista">${r.interesados.map(e=>`<li><button type="button" class="admin-persona" data-usuario-id="${e.usuario_id}"><span>@${a(e.usuario)}</span><small>${o(e.creado_en)}</small>${s(`chevron_right`)}</button></li>`).join(``)}</ul>`:`<p class="admin-ayuda">Nadie todavía.</p>`}`}
                </section>
`,Oe=`
            ${d.length?`
                <section class="admin-bloque admin-regalos" id="admin-regalos">
                    <header class="admin-bloque-encabezado"><h3>🎁 Regalos de Premium pendientes</h3><span class="admin-contador">${d.length}</span></header>
                    <p class="admin-ayuda">Coordiná el pago con quien regala (le llegó una consulta en Soporte) y después tocá Entregar: el amigo pasa a ser Premium al toque.</p>
                    <ul class="admin-lista">${d.map(e=>`
                        <li data-regalo="${e.id}">
                            <button type="button" class="admin-persona" data-usuario-id="${e.de.id}"><span>@${a(e.de.usuario)} → @${a(e.para.usuario)}${e.mensaje?` · “${a(e.mensaje)}”`:``}</span><small>${o(e.creadoEn)}</small></button>
                            <button type="button" class="btn btn-primario btn-chico" data-entregar="${e.id}">${s(`redeem`)} Entregar</button>
                        </li>
                    `).join(``)}</ul>
                </section>
            `:``}

`,ke=`
            <section class="admin-bloque" id="admin-soporte">
                <header class="admin-bloque-encabezado"><h3>Soporte</h3><span class="admin-contador">${r.consultas_abiertas} sin responder</span></header>
                ${u.length?`<ul class="admin-consultas">${u.map(e=>`
                        <li>
                            <button type="button" class="admin-consulta" data-consulta="${e.id}">
                                <span class="admin-estado admin-estado-${e.estado}">${Se[e.estado]}</span>
                                <span class="admin-consulta-texto"><strong>${a(e.tema)}</strong><small>@${a(e.usuario??`?`)} · ${o(e.actualizadoEn)} · ${a(e.info.sistema??``)} ${a(e.info.version??``)}</small></span>
                                ${s(`chevron_right`)}
                            </button>
                        </li>
                    `).join(``)}</ul>`:`<p class="admin-ayuda">No hay consultas.</p>`}
            </section>
`,Ae=`
        <div class="admin">
            ${ge()}
            ${L}
            ${pe}
            <div class="admin-columnas">
                ${I(`graf-activos`,`Usuarios activos por día`,`Cuantas personas abrieron Teire cada día (últimos 30 días).`)}
                ${me}
            </div>
            <div class="admin-columnas">
                ${I(`graf-uso`,`Notas y mensajes por día`,`Lo que se crea y se habla en Teire.`)}
                ${I(`graf-tiempo`,`Tiempo de uso por día`,`Minutos que se usó Teire cada día, sumando a todos (solo cuenta con la ventana activa).`)}
            </div>
            <section class="admin-bloque admin-ancho">
                ${F(`graf-creado`,`Lo que se crea por día`,`Notas, listas y pizarrones nuevos de todos los usuarios (últimos 30 días).`)}
            </section>
            ${H}
            ${ve}
            <div class="admin-columnas">
                ${I(`graf-nuevos`,`Usuarios nuevos por día`,`Registros de cada día.`)}
                ${Ce}
            </div>
            <div class="admin-columnas">
                ${Ee}
                ${De}
            </div>
            ${Oe}
            ${ke}
        </div>
    `,je=u.filter(e=>e.estado===`abierto`),Me=(e,t,n)=>`${K(e)} ${e===1?t:n}`,Ne=new Date().toLocaleDateString(`es-AR`,{weekday:`long`,day:`numeric`,month:`long`}),Z=(e,t,n,r=!1)=>`<div class="admin-cifra"><span>${e}</span><strong>${t}</strong><small${r?` class="admin-sube"`:``}>${n}</small></div>`,Pe=[...je.map(e=>`<li><button type="button" class="admin-atender" data-abrir-consulta="${e.id}"><span class="admin-atender-ic is-coral">${s(`support_agent`)}</span><span class="admin-atender-texto">${a(e.tema)}<small>@${a(e.usuario??`?`)} · consulta sin responder · ${o(e.actualizadoEn)}</small></span>${s(`chevron_right`)}</button></li>`),...d.map(e=>`<li><button type="button" class="admin-atender" data-pestana-ir="pagos"><span class="admin-atender-ic is-sol">${s(`redeem`)}</span><span class="admin-atender-texto">Regalo para entregar<small>@${a(e.de.usuario)} → @${a(e.para.usuario)} · ${o(e.creadoEn)}</small></span>${s(`chevron_right`)}</button></li>`),...r.interesados_premium&&!r.compras.length?[`<li><button type="button" class="admin-atender" data-pestana-ir="pagos"><span class="admin-atender-ic is-brote">${s(`workspace_premium`)}</span><span class="admin-atender-texto">${Me(r.interesados_premium,`interesado`,`interesados`)} en Premium<small>Todavía no hay compras</small></span>${s(`chevron_right`)}</button></li>`]:[]],Fe=`
        <section class="admin-bloque">
            <header class="admin-bloque-encabezado"><h3>Los que más usaron Teire</h3><button type="button" class="btn btn-fantasma btn-chico" data-ver-todos>Ver todos</button></header>
            ${r.top.length?`<table class="admin-ranking"><thead><tr><th>Usuario</th><th>Tiempo</th><th>Días</th><th>Notas</th></tr></thead><tbody>${r.top.slice(0,5).map(e=>`
                    <tr class="admin-fila" data-usuario-id="${e.id}" tabindex="0"><td>@${a(e.usuario)} ${e.premium?s(`workspace_premium`,`admin-premium`):``}</td><td title="${D(e.segundos??0)}">${D(e.segundos??0,!0)}</td><td>${e.dias}</td><td>${e.notas}</td></tr>`).join(``)}</tbody></table>`:`<p class="admin-ayuda">Todavía no hay actividad este mes.</p>`}
        </section>`,Q=(e,t,n=0)=>`<button type="button" role="tab" class="admin-pestana" data-pestana="${e}" aria-selected="${e===`resumen`}">${t}${n?`<span class="admin-pestana-cuenta">${n}</span>`:``}</button>`,Ie=`
        <div class="admin admin-tablero">
            <header class="admin-tablero-cab">
                <p>${a(Ne.charAt(0).toUpperCase()+Ne.slice(1))} · datos en hora de Argentina</p>
                <span class="admin-tablero-pin"><i></i>Desbloqueado con tu PIN · se cierra al salir</span>
            </header>
            <nav class="admin-pestanas" role="tablist" aria-label="Secciones del panel">
                ${Q(`resumen`,`Resumen`)}${Q(`personas`,`Personas`)}${Q(`soporte`,`Soporte`,je.length)}${Q(`pagos`,`Pagos`,d.length)}${Q(`ia`,`Pepi IA`)}${Q(`funciones`,`Isla y Espacio`)}${Q(`sistema`,`Sistema`)}
            </nav>

            <div class="admin-panel" data-panel-admin="resumen" role="tabpanel">
                ${ge()}
                <div class="admin-franja">
                    ${Z(`Cuentas`,K(r.usuarios),`+${K(r.nuevos_7d)} esta semana`,r.nuevos_7d>0)}
                    ${Z(`Activos hoy`,K(r.activos_hoy),`${K(r.activos_7d)} en 7 días · ${K(r.activos_30d)} en el mes`)}
                    ${Z(`Premium`,K(r.premium),Me(r.interesados_premium,`interesado`,`interesados`))}
                    ${Z(`Notas del mes`,K(r.notas_30d),`${K(r.notas)} en total · ${r.listas_30d??0} listas · ${r.pizarrones_30d??0} pizarrones`)}
                    ${Z(`Mensajes del mes`,K(r.mensajes_30d),Me(r.grupos,`grupo`,`grupos`))}
                    ${Z(`Uso promedio`,D(r.segundos_30d/O,!0),`por persona en el mes · hoy ${D(r.segundos_hoy,!0)}`)}
                </div>
                <div class="admin-columnas">
                    ${I(`graf-activos`,`Personas activas por día`,`Cuántas abrieron Teire cada día (últimos 30 días).`)}
                    <section class="admin-bloque">
                        <header class="admin-bloque-encabezado"><h3>Para atender</h3><span class="admin-contador">${Pe.length}</span></header>
                        ${Pe.length?`<ul class="admin-atender-lista">${Pe.join(``)}</ul>`:`<p class="admin-ayuda">No hay nada esperando. 🌱</p>`}
                        <div class="admin-tablero-conectados" id="admin-conectados">${X(l)}</div>
                    </section>
                </div>
                <div class="admin-columnas admin-mitades">
                    ${Fe}
                    ${V.trim()||`<section class="admin-bloque"><p class="admin-ayuda">No se pudo leer el espacio de Supabase.</p></section>`}
                </div>
            </div>

            <div class="admin-panel" data-panel-admin="personas" role="tabpanel" hidden>
                <div class="admin-columnas">
                    ${Ee}
                    ${Ce}
                </div>
                <div class="admin-columnas admin-mitades">
                    ${I(`graf-tiempo`,`Tiempo de uso por día`,`Minutos de todos sumados, solo con la ventana activa.`)}
                    ${I(`graf-nuevos`,`Cuentas nuevas por día`,`Registros de cada día.`)}
                </div>
                <div class="admin-columnas admin-mitades">
                    ${I(`graf-uso`,`Notas y mensajes por día`,`Lo que se crea y se habla en Teire.`)}
                    <section class="admin-bloque">
                        ${F(`graf-creado`,`Lo que se crea por día`,`Notas, listas y pizarrones nuevos (últimos 30 días).`)}
                    </section>
                </div>
            </div>

            <div class="admin-panel" data-panel-admin="soporte" role="tabpanel" hidden>
                ${ke}
            </div>

            <div class="admin-panel" data-panel-admin="pagos" role="tabpanel" hidden>
                ${Oe.trim()||`<section class="admin-bloque"><header class="admin-bloque-encabezado"><h3>Regalos de Premium</h3></header><p class="admin-ayuda">No hay regalos esperando para entregar.</p></section>`}
                ${De}
            </div>

            <div class="admin-panel" data-panel-admin="ia" role="tabpanel" hidden>
                ${B.trim()||`<section class="admin-bloque"><p class="admin-ayuda">No se pudieron leer los datos de Pepi IA.</p></section>`}
            </div>

            <div class="admin-panel" data-panel-admin="funciones" role="tabpanel" hidden>
                ${ve}
            </div>

            <div class="admin-panel" data-panel-admin="sistema" role="tabpanel" hidden>
                ${V}
                ${L}
            </div>
        </div>
    `;t.innerHTML=_?Ie:Ae,_e(t);let Le=e=>{t.querySelectorAll(`[data-pestana]`).forEach(t=>t.setAttribute(`aria-selected`,String(t.dataset.pestana===e))),t.querySelectorAll(`[data-panel-admin]`).forEach(t=>t.hidden=t.dataset.panelAdmin!==e)},Re=[R(c(`#graf-activos`,t),{series:w,etiquetas:C,tipo:`linea`}),R(c(`#graf-uso`,t),{series:M,etiquetas:C,tipo:`linea`}),R(c(`#graf-nuevos`,t),{series:T,etiquetas:C,tipo:`barras`}),R(c(`#graf-tiempo`,t),{series:E,etiquetas:C,tipo:`barras`}),R(c(`#graf-creado`,t),{series:k,etiquetas:C,tipo:`linea`}),...f?[R(c(`#graf-ia`,t),{series:j,etiquetas:A,tipo:`barras`})]:[],...m?[R(c(`#graf-isla`,t),{series:le,etiquetas:se,tipo:`linea`}),R(c(`#graf-espacio`,t),{series:ue,etiquetas:se,tipo:`linea`})]:[]],ze={"graf-isla":le,"graf-espacio":ue,"graf-ia":j,"graf-activos":w,"graf-uso":M,"graf-nuevos":T,"graf-tiempo":E,"graf-creado":k};c(`#admin-buscar`,t).addEventListener(`submit`,async e=>{e.preventDefault();let n=c(`#admin-buscar-texto`,t).value.trim().replace(/^@/,``).toLowerCase();if(!n)return;let r=await he(n);r?W(r):v(`No hay nadie con el usuario @${n}.`,`error`)}),t.addEventListener(`keydown`,e=>{let t=e.target.closest(`tr[data-usuario-id]`);t&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),W(t.dataset.usuarioId))},{signal:n.signal}),t.addEventListener(`click`,async e=>{let n=e.target,r=n.closest(`[data-tabla]`);if(r){let e=r.dataset.tabla,n=c(`#${e}-tabla`,t);n.hidden=!n.hidden,n.hidden||(n.innerHTML=z(C,ze[e])),r.textContent=n.hidden?`Ver como tabla`:`Ocultar tabla`;return}let i=n.closest(`[data-entregar]`);if(i){let e=d.find(e=>e.id===i.dataset.entregar);if(!e||!await h(`¿Entregar el regalo? @${e.para.usuario} pasa a ser Premium.`,`Entregar`))return;i.disabled=!0;try{await oe(e.id),i.innerHTML=`${s(`check_circle`)} Entregado`,v(`Listo: @${e.para.usuario} ya es Premium 🎁`)}catch(e){i.disabled=!1,v(e instanceof Error?e.message:`No se pudo entregar.`,`error`)}return}if(n.closest(`[data-ver-todos]`))return void we();let a=n.closest(`[data-pestana], [data-pestana-ir]`);if(a)return Le(a.dataset.pestana??a.dataset.pestanaIr);let o=n.closest(`[data-abrir-consulta]`);if(o)return t.querySelector(`#admin-soporte [data-consulta="${o.dataset.abrirConsulta}"]`)?.click();let l=n.closest(`[data-usuario-id]`);if(l)return W(l.dataset.usuarioId);let f=n.closest(`[data-consulta]`),p=f&&u.find(e=>e.id===f.dataset.consulta);p&&Te(p,e=>{p.estado=e;let t=f.querySelector(`.admin-estado`);t&&(t.className=`admin-estado admin-estado-${e}`,t.textContent=Se[e])},()=>{u.splice(u.indexOf(p),1),f.closest(`li`)?.remove()})},{signal:n.signal});let $=0,Be=p(async()=>{let e=++$,n=await ye(),r=t.querySelector(`#admin-conectados`);r&&e===$&&(r.innerHTML=X(n))}),Ve=window.setInterval(()=>{let e=++$;ye().then(n=>{let r=t.querySelector(`#admin-conectados`);r&&e===$&&(r.innerHTML=X(n))})},2e4);return()=>{n.abort(),Re.forEach(e=>e()),Be(),window.clearInterval(Ve),ne()}},we=async()=>{let e;try{e=await M()}catch(e){return v(e instanceof Error?e.message:`No se pudo cargar la lista de usuarios.`,`error`)}let t=document.createElement(`dialog`);t.className=`dialogo admin-todos`,t.innerHTML=`
        <div class="dialogo-cuerpo">
            <header class="admin-todos-cab">
                <h3 class="dialogo-titulo">Uso de los últimos 30 días</h3>
                <button type="button" class="btn-icono" data-cerrar aria-label="Cerrar">${s(`close`)}</button>
            </header>
            <div class="admin-todos-filtros">
                <input type="search" class="campo-simple" data-filtro placeholder="Buscar @usuario" autocomplete="off" maxlength="20" aria-label="Buscar usuario">
                <label class="admin-todos-activos"><input type="checkbox" data-solo-activos> Solo con actividad</label>
            </div>
            <p class="admin-ayuda" data-cuenta></p>
            <div class="admin-todos-tabla">
                <table class="admin-ranking">
                    <thead><tr><th>#</th><th>Usuario</th><th>Tiempo</th><th>Días</th><th>Notas</th><th>Mensajes</th><th>Se unió</th><th>Última vez</th></tr></thead>
                    <tbody data-filas></tbody>
                </table>
            </div>
        </div>`,document.body.appendChild(t);let n=c(`[data-filtro]`,t),r=c(`[data-solo-activos]`,t),i=()=>{let i=n.value.trim().replace(/^@/,``).toLowerCase(),l=e.filter(e=>(!i||e.usuario.toLowerCase().includes(i))&&(!r.checked||e.dias>0||e.notas>0||e.mensajes>0));c(`[data-cuenta]`,t).textContent=`${l.length} de ${e.length} usuarios. Tocá uno para ver su ficha.`,c(`[data-filas]`,t).innerHTML=l.map((e,t)=>`
            <tr class="admin-fila" data-usuario-id="${e.id}" tabindex="0"><td>${t+1}</td><td>@${a(e.usuario)} ${e.premium?s(`workspace_premium`,`admin-premium`):``}</td><td title="${D(e.segundos??0)}">${D(e.segundos??0,!0)}</td><td>${e.dias}</td><td>${e.notas}</td><td>${e.mensajes}</td><td>${o(e.creado_en)}</td><td>${e.ultima_conexion?o(e.ultima_conexion):`—`}</td></tr>`).join(``)||`<tr><td colspan="8" class="admin-ayuda">No hay nadie con ese nombre.</td></tr>`};i(),n.addEventListener(`input`,i),r.addEventListener(`change`,i);let l=()=>f(t);t.addEventListener(`click`,e=>{let n=e.target;if(n===t||n.closest(`[data-cerrar]`))return l();let r=n.closest(`[data-usuario-id]`);r&&W(r.dataset.usuarioId)}),t.addEventListener(`keydown`,e=>{let t=e.target.closest(`[data-usuario-id]`);t&&e.key===`Enter`&&W(t.dataset.usuarioId)}),t.addEventListener(`cancel`,e=>{e.preventDefault(),l()}),t.showModal(),n.focus()},Te=async(e,t,n)=>{let r=document.createElement(`dialog`);r.className=`dialogo dialogo-chat dialogo-ayuda`,document.body.appendChild(r);let i=await x(e.id);r.innerHTML=`
        <div class="chat">
            <header class="chat-encabezado">
                <button type="button" class="btn-icono" data-cerrar aria-label="Volver">${s(`arrow_back`)}</button>
                <div class="chat-quien">
                    <p class="chat-nombre">@${a(e.usuario??`?`)}</p>
                    <p class="chat-estado">${a(e.tema)} · ${a(Object.entries(e.info).filter(([e])=>e!==`errores`).map(([,e])=>e).join(` · `))}</p>
                </div>
                <button type="button" class="btn-icono" data-ver-ficha aria-label="Ver su ficha" title="Ver su ficha">${s(`person`)}</button>
                <button type="button" class="btn btn-fantasma btn-chico" data-resolver>${s(`task_alt`)} Resuelta</button>
                <button type="button" class="btn-icono" data-borrar-consulta aria-label="Borrar la consulta" title="Borrar la consulta">${s(`delete`)}</button>
            </header>
            <div class="chat-mensajes" id="admin-mensajes">
                ${e.info.errores?`<div class="ayuda-informe"><details open><summary>Informe de errores</summary><pre>${a(String(e.info.errores))}</pre></details></div>`:``}
                ${i.map(e=>`
                    <div class="mensaje admin-mensaje ${e.deSoporte?`mensaje-mio`:`mensaje-suyo`}" data-mensaje="${e.id}">
                        <p class="mensaje-texto">${a(e.texto)}</p>
                        <span class="mensaje-hora">${o(e.creadoEn)}</span>
                        <button type="button" class="admin-borrar-mensaje" data-borrar-mensaje aria-label="Borrar este mensaje" title="Borrar este mensaje">${s(`delete`)}</button>
                    </div>
                `).join(``)}
            </div>
            <form class="chat-redactar" id="admin-form">
                <textarea id="admin-texto" rows="1" placeholder="Responder como soporte..." maxlength="4000"></textarea>
                <button type="submit" class="btn-enviar" aria-label="Enviar">${s(`send`)}</button>
            </form>
        </div>
    `;let l=c(`#admin-mensajes`,r),u=c(`#admin-texto`,r),d=()=>f(r);r.addEventListener(`click`,async i=>{let a=i.target;if(a===r||a.closest(`[data-cerrar]`))return d();if(a.closest(`[data-ver-ficha]`))return W(e.usuarioId);if(a.closest(`[data-borrar-consulta]`)){if(!await h(`¿Borrar la consulta «${e.tema}» de @${e.usuario??`?`}? Se van todos sus mensajes, también para esa persona.`,`Borrar`,!0))return;try{await S(e.id),n?.(),v(`Listo, borré la consulta.`),d()}catch(e){v(e instanceof Error?e.message:`No se pudo borrar la consulta.`,`error`)}return}let o=a.closest(`[data-borrar-mensaje]`)?.closest(`[data-mensaje]`);if(o){if(!await h(`¿Borrar este mensaje? Deja de verse también para esa persona.`,`Borrar`,!0))return;try{await C(o.dataset.mensaje),o.remove(),v(`Listo, borré el mensaje.`)}catch(e){v(e instanceof Error?e.message:`No se pudo borrar el mensaje.`,`error`)}return}let c=a.closest(`[data-resolver]`);if(c&&!c.disabled){c.disabled=!0;try{await b(e.id),c.classList.add(`is-hecho`),c.innerHTML=`${s(`check_circle`)} Resuelta`,t?.(`cerrado`),v(`Consulta marcada como resuelta.`),window.setTimeout(d,700)}catch{c.disabled=!1,v(`No se pudo marcar como resuelta. Probá de nuevo.`,`error`)}}}),r.addEventListener(`cancel`,e=>{e.preventDefault(),d()}),c(`#admin-form`,r).addEventListener(`submit`,async t=>{t.preventDefault();let n=u.value.trim();if(n){u.value=``;try{await y(e.id,n),l.insertAdjacentHTML(`beforeend`,`<div class="mensaje mensaje-mio"><p class="mensaje-texto">${a(n)}</p><span class="mensaje-hora">recién</span></div>`),l.scrollTop=l.scrollHeight}catch(e){v(e instanceof Error?e.message:`No se pudo responder.`,`error`)}}}),r.showModal(),l.scrollTop=l.scrollHeight,u.focus()};export{Te as abrirConsultaAdmin,Ce as montarAdmin};