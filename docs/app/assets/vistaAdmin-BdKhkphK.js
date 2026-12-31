import{c as e,l as t,o as n}from"./idioma-hsl02BwR.js";import{A as r,r as i}from"./escritorio-DxlFfidI.js";import{i as a}from"./supabase-CuNmzCll.js";import{a as o,o as s,s as c,t as l}from"./util-U5JxqiOR.js";import{a as u,n as d,t as f}from"./interruptores-DjpiOqlg.js";import{_ as p,c as m,i as h,l as g,m as _,p as v,t as y}from"./avisos-DNd9BGs7.js";import{t as b}from"./patron-BfqalkKh.js";import{t as x}from"./patronPin-COiv1npT.js";import{a as S,c as ee,i as C,l as w,n as te,r as T}from"./soporte-NWdE21fB.js";import{C as E,D,E as ne,O as re,S as O,T as k,_ as ie,a as ae,b as A,c as j,d as oe,f as M,g as se,h as ce,l as N,o as le,p as ue,r as de,t as fe,u as pe,v as me,x as he,y as ge}from"./regalos-DYOHJ6fN.js";var _e=(e,t)=>new Promise(n=>{let r=!t.tienePin;e.innerHTML=`
            <form class="admin-pin" novalidate>
                <span class="admin-pin-icono">${c(`admin_panel_settings`)}</span>
                <h3>${r?`Creá tu PIN de admin`:`PIN de admin`}</h3>
                <p class="admin-ayuda">${r?`Para entrar al panel (y dar Premium) vas a necesitar este PIN, aunque alguien tenga tu sesión. Mínimo 6 caracteres. Guardalo bien.`:`Ingresá tu PIN para ver el panel. Se vuelve a cerrar solo a los 10 minutos o al salir.`}</p>
                <input type="password" class="campo-simple" id="admin-pin" placeholder="PIN de admin" autocomplete="off" maxlength="64">
                ${r?`<input type="password" class="campo-simple" id="admin-pin-2" placeholder="Repetí el PIN" autocomplete="off" maxlength="64">`:``}
                <p class="form-error" id="admin-pin-error" role="alert">${t.bloqueadoHasta?o(k(`bloqueado`)):``}</p>
                <button type="submit" class="btn btn-primario">${c(`lock_open`)} ${r?`Crear PIN`:`Entrar`}</button>
            </form>
        `;let i=l(`#admin-pin`,e),a=e.querySelector(`#admin-pin-2`),s=l(`#admin-pin-error`,e),u=l(`form`,e),d=x({id:`admin`,cuerpo:u,despuesDe:l(`button[type=submit]`,e),quedan:`.admin-pin-icono, h3`,campo:i,error:s,probar:async e=>{if(r)return!1;let t=await N(e).catch(e=>Promise.reject(new b(e instanceof Error?e.message:`No se pudo comprobar el PIN.`)));if(t!==`ok`&&t!==`incorrecto`)throw new b(k(t));return t===`ok`},alAbrir:()=>n(!0)});d.muestra||i.focus(),l(`form`,e).addEventListener(`submit`,async t=>{if(t.preventDefault(),s.textContent=``,a&&i.value!==a.value)return s.textContent=`Los PIN no coinciden.`;let o=e.querySelector(`button[type=submit]`);o.disabled=!0;try{let e=r?await j(i.value):await N(i.value);if(e===`ok`)return await d.alAcertar(i.value),n(!0);s.textContent=k(e),i.value=``,a&&(a.value=``),i.focus()}catch(e){s.textContent=e instanceof Error?e.message:`No se pudo comprobar el PIN.`}o.disabled=!1})});E(e=>new Promise(t=>{let n=document.createElement(`dialog`);n.className=`dialogo dialogo-pin`,document.body.appendChild(n),n.innerHTML=`
            <form class="dialogo-cuerpo" novalidate>
                <div class="pin-icono">${c(`admin_panel_settings`)}</div>
                <h3 class="dialogo-titulo">PIN de admin</h3>
                <p class="pin-ayuda">${o(e)}</p>
                <input type="password" class="campo-simple" id="pin-confirmar" placeholder="PIN de admin" autocomplete="off" maxlength="64">
                <p class="form-error" id="pin-confirmar-error" role="alert"></p>
                <div class="dialogo-botones">
                    <button type="button" class="btn btn-fantasma" data-cancelar>Cancelar</button>
                    <button type="submit" class="btn btn-primario">${c(`check`)} Confirmar</button>
                </div>
            </form>
        `;let r=!1,i=e=>{r||(r=!0,m(n),t(e))};n.addEventListener(`cancel`,e=>{e.preventDefault(),i(null)}),n.addEventListener(`click`,e=>{let t=e.target;(t===n||t.closest(`[data-cancelar]`))&&i(null)}),l(`form`,n).addEventListener(`submit`,e=>{e.preventDefault();let t=l(`#pin-confirmar`,n).value;t&&i(t)});let a=``,s=l(`#pin-confirmar`,n),u=x({id:`admin`,cuerpo:l(`.dialogo-cuerpo`,n),despuesDe:l(`.dialogo-botones`,n),quedan:`.pin-icono, .dialogo-titulo, .pin-ayuda`,campo:s,error:l(`#pin-confirmar-error`,n),probar:async e=>!!(a=e),alAbrir:()=>i(a),soloAbrir:!0});n.showModal(),u.muestra||s.focus()}));var P=`#9085e9`,F=[`#3987e5`,`#d95926`,`#199e70`],I=180,L=(e,t)=>e.style.display=t?``:`none`,R={arriba:12,abajo:22,izquierda:30,derecha:10},z=e=>{if(e<=4)return 4;let t=10**Math.floor(Math.log10(e));return[1,2,2.5,5,10].map(e=>e*t).find(t=>t>=e)??e},B=(e,t)=>{let{series:n,etiquetas:r,tipo:i}=t,a=t.alto??I;e.classList.add(`grafico`);let s=()=>{let t=Math.max(240,e.clientWidth),s=z(Math.max(1,...n.flatMap(e=>e.valores))),c=r.length,l=t-R.izquierda-R.derecha,u=a-R.arriba-R.abajo,d=e=>R.izquierda+(i===`barras`?(e+.5)*(l/c):c===1?l/2:e*l/(c-1)),f=e=>R.arriba+u-e/s*u,p=[0,.5,1].map(e=>{let n=Math.round(s*e);return`
                <line x1="${R.izquierda}" x2="${t-R.derecha}" y1="${f(n)}" y2="${f(n)}" class="grafico-grilla"/>
                <text x="${R.izquierda-6}" y="${f(n)+3.5}" class="grafico-eje" text-anchor="end">${n}</text>
            `}).join(``),m=[0,Math.floor((c-1)/2),c-1].filter((e,t,n)=>n.indexOf(e)===t).map(e=>`<text x="${d(e)}" y="${a-6}" class="grafico-eje" text-anchor="${e===0?`start`:e===c-1?`end`:`middle`}">${o(r[e])}</text>`).join(``),h=``;if(i===`barras`){let e=n[0],t=Math.max(2,l/c-2);h=e.valores.map((n,r)=>{if(!n)return``;let i=Math.max(2,f(0)-f(n)),a=Math.min(4,t/2,i),[o,s,c,l]=[d(r)-t/2,f(0)-i,d(r)+t/2,f(0)];return`<path d="M${o},${l} V${s+a} Q${o},${s} ${o+a},${s} H${c-a} Q${c},${s} ${c},${s+a} V${l} Z" fill="${e.color}"/>`}).join(``)}else h=n.map(e=>{let t=e.valores.map((e,t)=>`${d(t)},${f(e)}`).join(` `);return`${n.length===1?`<polygon points="${d(0)},${f(0)} ${t} ${d(c-1)},${f(0)}" fill="${e.color}" opacity="0.12"/>`:``}<polyline points="${t}" fill="none" stroke="${e.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`}).join(``);e.innerHTML=`
            ${n.length>1?`<div class="grafico-leyenda">${n.map(e=>`<span><i style="background:${e.color}"></i>${o(e.nombre)}</span>`).join(``)}</div>`:``}
            <svg viewBox="0 0 ${t} ${a}" width="100%" height="${a}" preserveAspectRatio="none" role="img" aria-label="${o(n.map(e=>e.nombre).join(` y `))}">
                ${p}
                ${h}
                <line class="grafico-guia" y1="${R.arriba}" y2="${f(0)}" x1="0" x2="0" style="display:none"/>
                ${n.map((e,t)=>`<circle class="grafico-punto" data-serie="${t}" r="4.5" fill="${e.color}" style="display:none"/>`).join(``)}
                ${m}
            </svg>
            <div class="grafico-tooltip" hidden></div>
        `;let g=e.querySelector(`svg`),_=g.querySelector(`.grafico-guia`),v=e.querySelector(`.grafico-tooltip`);g.addEventListener(`pointermove`,e=>{let a=g.getBoundingClientRect(),s=(e.clientX-a.left)/a.width*t,u=i===`barras`?Math.floor((s-R.izquierda)/l*c):Math.round((s-R.izquierda)/l*(c-1));u=Math.max(0,Math.min(c-1,u)),L(_,i!==`barras`),_.setAttribute(`x1`,String(d(u))),_.setAttribute(`x2`,String(d(u))),g.querySelectorAll(`.grafico-punto`).forEach(e=>{let t=n[Number(e.dataset.serie)];L(e,i!==`barras`),e.setAttribute(`cx`,String(d(u))),e.setAttribute(`cy`,String(f(t.valores[u])))}),v.hidden=!1,v.innerHTML=`<strong>${o(r[u])}</strong>${n.map(e=>`<span><i style="background:${e.color}"></i>${o(e.nombre)}: <b>${e.valores[u]}</b></span>`).join(``)}`;let p=d(u)/t*a.width;v.style.left=`${Math.min(Math.max(p,70),a.width-70)}px`}),g.addEventListener(`pointerleave`,()=>{v.hidden=!0,L(_,!1),g.querySelectorAll(`.grafico-punto`).forEach(e=>L(e,!1))})};s();let c=e.clientWidth,l=0,u=new ResizeObserver(()=>{cancelAnimationFrame(l),l=requestAnimationFrame(()=>{Math.abs(e.clientWidth-c)<24||(c=e.clientWidth,s())})});return u.observe(e),()=>{cancelAnimationFrame(l),u.disconnect()}},V=(t,n)=>`
    <table class="grafico-tabla">
        <thead><tr><th>${e(`graficos.dia`)}</th>${n.map(e=>`<th>${o(e.nombre)}</th>`).join(``)}</tr></thead>
        <tbody>${t.map((e,t)=>`<tr><td>${o(e)}</td>${n.map(e=>`<td>${e.valores[t]}</td>`).join(``)}</tr>`).join(``)}</tbody>
    </table>
`,ve={abierto:`Sin responder`,respondido:`Respondida`,cerrado:`Resuelta`},ye={email:`Mail y contraseña`,google:`Google`,discord:`Discord`,github:`GitHub`},be=e=>new Date(e).toLocaleDateString(n(),{day:`numeric`,month:`long`,year:`numeric`}),H=e=>new Date(`${e}T12:00:00`).toLocaleDateString(n(),{day:`numeric`,month:`short`}),xe=async e=>{if(!a)return null;let{data:t}=await a.from(`perfiles`).select(`id`).eq(`usuario`,e).maybeSingle();return t?.id??null},U=(e,t,n=``)=>`
    <div class="ficha-dato">
        <span>${e}</span>
        <strong>${t}</strong>
        ${n?`<small>${n}</small>`:``}
    </div>
`,W=async e=>{let t=document.createElement(`dialog`);t.className=`dialogo dialogo-ficha`,t.innerHTML=`<div class="vacio">${c(`sync`,`girando`)}<p>Cargando...</p></div>`,document.body.appendChild(t),t.showModal();let r=()=>{},i=()=>{r(),m(t)};t.addEventListener(`cancel`,e=>{e.preventDefault(),i()}),t.addEventListener(`click`,e=>{e.target===t&&i()});let a,u;try{[a,u]=await Promise.all([ce(e),le().then(t=>t.get(e))])}catch(e){y(e instanceof Error?e.message:`No se pudo cargar el usuario.`,`error`),i();return}let d=()=>{r();let e=_().includes(a.id)||u!==void 0,i=u&&u!==`en-linea`?` · ${{ausente:`Ausente`,"no-molestar":`No molestar`,invisible:`Invisible`}[u]}`:``,d=e?`<span class="ficha-en-linea">En línea ahora${i}</span>`:a.ultimo_dia?`Usó Teire ${a.ultimo_dia===ue()?`hoy`:`el ${H(a.ultimo_dia)}`}`:`Todavía no hay registro de uso`;t.innerHTML=`
            <div class="ficha">
                <header class="ficha-encabezado">
                    <button type="button" class="btn-icono" data-cerrar aria-label="Cerrar">${c(`arrow_back`)}</button>
                    <span>Ficha de usuario</span>
                </header>
                <div class="ficha-cuerpo">
                    <section class="ficha-quien">
                        ${g({id:a.id,usuario:a.usuario,avatarV:a.avatar_v,premium:a.premium},`avatar-grande`,e,u)}
                        <div class="ficha-nombre">
                            <h2>@${o(a.usuario)}</h2>
                            <p>${o(a.email??`sin mail`)}</p>
                            <p class="ficha-insignias">
                                ${a.premium?`<span class="ficha-insignia ficha-premium">${c(`workspace_premium`)} Premium</span>`:``}
                                ${a.admin?`<span class="ficha-insignia">${c(`admin_panel_settings`)} Admin</span>`:``}
                                ${a.interes_premium&&!a.premium?`<span class="ficha-insignia">${c(`star`)} Le interesa Premium</span>`:``}
                            </p>
                            <p class="ficha-detalle">${d} · Se unió el ${be(a.creado_en)} · Entra con ${o(ye[a.proveedor]??a.proveedor)}</p>
                        </div>
                    </section>

                    <div class="ficha-acciones">
                        <button type="button" class="btn btn-primario btn-chico" data-escribir>${c(`chat`)} Escribirle</button>
                        <button type="button" class="btn btn-secundario btn-chico" data-premium>${c(`workspace_premium`)} ${a.premium?`Sacar Premium`:`Dar Premium`}</button>
                    </div>
                    <form class="ficha-escribir" data-form hidden>
                        <input type="text" data-tema maxlength="80" placeholder="Asunto (ej: Sobre Teire Premium)" value="${a.interes_premium&&!a.premium?`Sobre Teire Premium`:`Mensaje de Teire`}">
                        <textarea data-texto rows="3" maxlength="4000" placeholder="Escribile... Le llega a su sección de Ayuda y te puede responder."></textarea>
                        <div class="dialogo-botones">
                            <button type="button" class="btn btn-fantasma btn-chico" data-cancelar>Cancelar</button>
                            <button type="submit" class="btn btn-primario btn-chico">${c(`send`)} Mandar</button>
                        </div>
                    </form>

                    <h3 class="ficha-titulo">Tiempo usando Teire</h3>
                    <div class="ficha-datos">
                        ${U(`Hoy`,M(a.segundos_hoy))}
                        ${U(`Últimos 7 días`,M(a.segundos_7d))}
                        ${U(`Últimos 30 días`,M(a.segundos_30d),`${a.dias_30d} ${a.dias_30d===1?`día activo`:`días activos`}`)}
                        ${U(`Desde siempre`,M(a.segundos_total),`${a.dias_total} ${a.dias_total===1?`dia`:`dias`} en total`)}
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
                        ${U(`Notas`,String(a.notas),`+${a.notas_30d} en el mes`)}
                        ${U(`Listas`,String(a.listas??0))}
                        ${U(`Pizarrones`,String(a.pizarrones??0))}
                        ${U(`Notas compartidas`,String(a.compartidas))}
                        ${U(`Mensajes del mes`,String(a.mensajes_30d))}
                        ${U(`Amigos`,String(a.amigos),`${a.grupos} ${a.grupos===1?`grupo`:`grupos`}`)}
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
                    ${a.consultas.length?`<ul class="admin-consultas">${a.consultas.map(e=>`
                            <li>
                                <button type="button" class="admin-consulta" data-consulta="${e.id}">
                                    <span class="admin-estado admin-estado-${e.estado}">${ve[e.estado]}</span>
                                    <span class="admin-consulta-texto"><strong>${o(e.tema)}</strong><small>${s(e.actualizado_en)}</small></span>
                                    ${c(`chevron_right`)}
                                </button>
                            </li>
                        `).join(``)}</ul>`:`<p class="admin-ayuda">No escribió nunca a soporte.</p>`}

                    ${a.compras.length?`<h3 class="ficha-titulo">Compras</h3>
                           <ul class="admin-lista">${a.compras.map(e=>`<li><span>${o(e.producto)}</span><strong>${e.monto.toLocaleString(n())} ${o(e.moneda)}</strong><small>${s(e.creada_en)}</small></li>`).join(``)}</ul>`:``}
                </div>
            </div>
        `;let f=[{nombre:`Minutos de uso`,color:P,valores:a.por_dia.map(e=>Math.round(e.segundos/60))}],p=a.por_dia.map(e=>H(e.dia)),m=B(l(`[data-grafico]`,t),{series:f,etiquetas:p,tipo:`barras`,alto:150}),h=[{nombre:`Notas`,color:F[0],valores:a.por_dia.map(e=>e.notas_texto??0)},{nombre:`Listas`,color:F[1],valores:a.por_dia.map(e=>e.listas??0)},{nombre:`Pizarrones`,color:F[2],valores:a.por_dia.map(e=>e.pizarrones??0)}],v=B(l(`[data-grafico-creado]`,t),{series:h,etiquetas:p,tipo:`linea`,alto:150});r=()=>{m(),v()},l(`[data-tabla-creado]`,t).addEventListener(`click`,e=>{let n=l(`[data-tabla-creado-caja]`,t);n.hidden=!n.hidden,n.hidden||(n.innerHTML=V(p,h)),e.currentTarget.textContent=n.hidden?`Ver como tabla`:`Ocultar tabla`}),l(`[data-tabla]`,t).addEventListener(`click`,e=>{let n=l(`[data-tabla-caja]`,t);n.hidden=!n.hidden,n.hidden||(n.innerHTML=V(p,f)),e.currentTarget.textContent=n.hidden?`Ver como tabla`:`Ocultar tabla`})};d();let f=e=>({id:e.id,usuarioId:a.id,usuario:a.usuario,tema:e.tema,estado:e.estado,info:{},creadoEn:e.actualizado_en,actualizadoEn:e.actualizado_en});t.addEventListener(`click`,async e=>{e.stopPropagation();let n=e.target;if(n===t||n.closest(`[data-cerrar]`))return i();if(n.closest(`[data-escribir]`)){let e=l(`[data-form]`,t);e.hidden=!e.hidden,e.hidden||l(`[data-texto]`,t).focus();return}if(n.closest(`[data-cancelar]`)){l(`[data-form]`,t).hidden=!0;return}let r=n.closest(`[data-premium]`);if(r){let e=!a.premium,t=e?`¿Darle Teire Premium a @${a.usuario}?`:`¿Sacarle Teire Premium a @${a.usuario}?`;if(!await h(t,e?`Dar Premium`:`Sacar Premium`,!e))return;r.disabled=!0;try{await O(a.id,e),a={...a,premium:e},y(e?`@${a.usuario} ya tiene Premium ✨`:`@${a.usuario} ya no tiene Premium.`),d()}catch(e){y(e instanceof Error?e.message:`No se pudo cambiar Premium.`,`error`),r.disabled=!1}return}let o=n.closest(`[data-consulta]`),s=o&&a.consultas.find(e=>e.id===o.dataset.consulta);s&&Be(f(s),e=>{a={...a,consultas:a.consultas.map(t=>t.id===s.id?{...t,estado:e}:t)},d()},()=>{a={...a,consultas:a.consultas.filter(e=>e.id!==s.id)},d()})}),t.addEventListener(`submit`,async e=>{e.preventDefault();let n=l(`[data-tema]`,t).value.trim()||`Mensaje de Teire`,r=l(`[data-texto]`,t).value.trim();if(!r)return;let i=t.querySelector(`[data-form] [type=submit]`);i.disabled=!0;try{let e=await pe(a.id,n,r);y(`Listo: le llegó a @${a.usuario} en su Ayuda.`),a={...a,consultas:[{id:e,tema:n,estado:`respondido`,actualizado_en:new Date().toISOString()},...a.consultas]},d()}catch(e){y(e instanceof Error?e.message:`No se pudo mandar.`,`error`),i.disabled=!1}})},G={ia:{nombre:`interruptores.ia`,ayuda:`interruptores.iaAyuda`},dictado:{nombre:`interruptores.dictado`,ayuda:`interruptores.dictadoAyuda`},dictado_vivo:{nombre:`interruptores.dictadoVivo`,ayuda:`interruptores.dictadoVivoAyuda`},compu:{nombre:`interruptores.compu`,ayuda:`interruptores.compuAyuda`}},Se=()=>`<section class="admin-bloque admin-interruptores" id="admin-interruptores" aria-busy="true"><p class="admin-ayuda">${e(`interruptores.cargando`)}</p></section>`,Ce=async t=>{let n=t.querySelector(`#admin-interruptores`);if(!n)return;let r=async()=>{let t=await u();if(n.removeAttribute(`aria-busy`),!t){n.innerHTML=`<header class="admin-bloque-encabezado"><h3>${e(`interruptores.titulo`)}</h3></header><p class="admin-ayuda">${e(`interruptores.sinMigracion`)}</p>`;return}let r=t.estado.some(e=>e.apagado);n.classList.toggle(`hay-apagado`,r),n.innerHTML=`
            <header class="admin-bloque-encabezado"><h3>${c(`power_settings_new`)} ${e(`interruptores.titulo`)}</h3>${r?`<span class="admin-contador admin-pausa">${e(`interruptores.hayEnPausa`)}</span>`:``}</header>
            <p class="admin-ayuda">${e(`interruptores.ayuda`)}</p>
            ${[...t.estado].sort((e,t)=>f.indexOf(e.id)-f.indexOf(t.id)).map(t=>{let n=G[t.id];if(!n)return``;let r=t.por?e(`interruptores.cambiadoPor`,{quien:`@${o(t.por)}`,cuando:s(t.en)}):``;return`<label class="interruptor${t.apagado?` apagado`:``}"><span><span class="admin-interruptor-nombre">${e(n.nombre)} <b class="admin-estado">${e(t.apagado?`interruptores.enPausa`:`interruptores.anda`)}</b></span><small>${e(n.ayuda)}${r?` · ${r}`:``}</small></span><input type="checkbox" role="switch" data-interruptor="${t.id}" ${t.apagado?``:`checked`}></label>`}).join(``)}
            ${t.registro.length?`<details class="admin-interruptores-registro"><summary>${e(`interruptores.registro`)}</summary><ul>${t.registro.map(t=>`<li>${e(t.apagado?`interruptores.registroApago`:`interruptores.registroPrendio`,{quien:t.por?`@${o(t.por)}`:`?`,que:e(G[t.interruptor]?.nombre??`interruptores.ia`)})} <time>${s(t.en)}</time></li>`).join(``)}</ul></details>`:``}`};n.addEventListener(`change`,async t=>{let n=t.target.closest(`[data-interruptor]`);if(!n)return;let i=n.dataset.interruptor,a=!n.checked;if(a&&!await h(e(`interruptores.confirmarApagar`,{que:e(G[i].nombre)}),e(`interruptores.apagar`),!0))n.checked=!0;else{n.disabled=!0;try{await d(i,a),y(e(a?`interruptores.apagado`:`interruptores.prendido`,{que:e(G[i].nombre)}))}catch{n.checked=!a,y(e(`interruptores.noSePudo`),`error`)}await r()}}),await r()},K=e=>e.toLocaleString(n()),q=e=>new Date(e.length>10?e:`${e}T12:00:00`).toLocaleDateString(n(),{day:`numeric`,month:`short`}),we=t=>e({"en-linea":`admin.enLinea`,ausente:`admin.ausente`,"no-molestar":`admin.noMolestar`,invisible:`admin.invisible`}[t]),Te=t=>e({abierto:`admin.sinResponder`,respondido:`admin.respondida`,cerrado:`admin.resuelta`}[t]),Ee=async()=>{let e=await le(),t=new Set([..._(),...e.keys()]);return(await D([...t])).map(t=>({...t,estado:e.get(t.id)??p(t.id)}))},J=e=>{let[t,r,i]=e>=1024**3?[e/1024**3,`GB`,1]:e>=1024**2?[e/1024**2,`MB`,0]:[e/1024,`KB`,0];return`${t.toLocaleString(n(),{maximumFractionDigits:i})} ${r}`},Y=t=>t>0&&t<.01?e(`admin.menosDeUno`):`${Math.round(t*100)}%`,De={"espacio-archivos":`admin.carpetaEspacio`,imagenes:`admin.carpetaImagenes`,avatares:`admin.carpetaAvatares`,audios:`admin.carpetaAudios`,chat:`admin.carpetaChat`,guardados:`admin.carpetaGuardados`},Oe=t=>De[t]?e(De[t]):o(t),ke=(t,n,r,i,a=``)=>{let o=r?n/r:0;return`
        <div class="adm-medida ${o>=.95?`is-lleno`:o>=.8?`is-casi`:``}">
            <span class="adm-medida-que"><b>${t}</b>${a?`<small>${a}</small>`:``}</span>
            <span class="adm-barra" role="meter" aria-valuemin="0" aria-valuemax="${r}" aria-valuenow="${n}" aria-label="${t}"><i style="width:${Math.max(Math.min(1,o)*100,n?.8:0)}%"></i></span>
            <span class="adm-medida-cuanto"><b>${i(n)}</b><small>${e(`admin.deTope`,{tope:i(r)})} · ${Y(o)}</small></span>
        </div>
    `},Ae=e=>{let t=Object.entries(e).filter(([,e])=>e>0).sort((e,t)=>t[1]-e[1]),n=t.reduce((e,[,t])=>e+t,0);return t.map(([e,r])=>`
            <div class="adm-medida is-suave">
                <span class="adm-medida-que"><b>${Oe(e)}</b></span>
                <span class="adm-barra"><i style="width:${Math.max(r/t[0][1]*100,.8)}%"></i></span>
                <span class="adm-medida-cuanto"><b>${J(r)}</b><small>${Y(r/n)}</small></span>
            </div>`).join(``)},je={tiktok:`TikTok`,instagram:`Instagram`,youtube:`YouTube`,facebook:`Facebook`,x:`X`,reddit:`Reddit`,discord:`Discord`,github:`GitHub`,google:`Google`},Me=t=>je[t]??e({buscador:`admin.origenBuscador`,ia:`admin.origenIa`,directo:`admin.origenDirecto`}[t]??`admin.origenOtro`),Ne=(t,n)=>{let r=(e,n=30)=>t.por_dia.slice(-n).reduce((t,n)=>t+n[e],0),i=t=>e(`admin.semanaYHoy`,{semana:K(r(t,7)),hoy:K(r(t,1))}),a=r(`visitas`),o=Math.max(...t.origenes.map(e=>e.visitas),1);return`
        <section class="adm-sec">
            ${n(`graf-sitio`,e(`admin.sitioTitulo`),e(`admin.sitioAyuda`),`
                <div class="adm-cifras">
                    ${$(e(`admin.sitioVisitas`),K(a),`${i(`visitas`)}${a?` · ${e(`admin.sitioDesdeCelu`,{p:Y(r(`celu`)/a)})}`:``}`)}
                    ${$(e(`admin.sitioDescargar`),K(r(`descargar`)),i(`descargar`))}
                    ${$(e(`admin.sitioAbrir`),K(r(`abrir_web`)),i(`abrir_web`))}
                    ${$(e(`admin.sitioLink`),K(r(`link_compu`)),i(`link_compu`))}
                </div>`)}
        </section>
        ${X(e(`admin.sitioOrigenes`),t.origenes.length?t.origenes.map(t=>`
                <div class="adm-medida is-suave">
                    <span class="adm-medida-que"><b>${Me(t.origen)}</b><small>${e(`admin.sitioDeCadaUno`,{bajar:K(t.descargar),abrir:K(t.abrir_web)})}</small></span>
                    <span class="adm-barra"><i style="width:${t.visitas?Math.max(t.visitas/o*100,.8):0}%"></i></span>
                    <span class="adm-medida-cuanto"><b>${K(t.visitas)}</b><small>${Y(a?t.visitas/a:0)}</small></span>
                </div>`).join(``):Z(e(`admin.sitioVacio`)))}
    `},X=(e,t,n=``,r=``)=>`
    <section class="adm-sec"${r?` id="${r}"`:``}>
        <header class="adm-sec-cab"><h3>${e}</h3>${n}</header>
        ${t}
    </section>
`,Z=e=>`<p class="admin-ayuda">${e}</p>`,Q=e=>`<span class="admin-contador">${e}</span>`,$=(e,t,n)=>`<div class="adm-cifra"><span>${e}</span><strong>${t}</strong><small>${n}</small></div>`,Pe=(e,t,n)=>`<li><button type="button" class="adm-fila" data-usuario-id="${e.id}">${g({id:e.id,usuario:e.usuario,avatarV:e.avatar_v,premium:e.premium},`avatar-mini`,!!n,n)}<span class="adm-fila-texto"><b>@${o(e.usuario)}</b><small>${t}</small></span></button></li>`,Fe=t=>`
    <header class="adm-sec-cab"><h3>${e(`admin.conectados`)}</h3>${Q(t.length)}</header>
    ${t.length?`<ul class="adm-lista en-columnas">${t.map(e=>Pe(e,we(e.estado),e.estado)).join(``)}</ul>`:Z(e(`admin.nadieConectado`))}
`,Ie=t=>t.length?`<table class="admin-ranking">
            <thead><tr><th>#</th><th>${e(`admin.usuario`)}</th><th>${e(`admin.tiempo`)}</th><th>${e(`admin.dias`)}</th><th>${e(`admin.notas`)}</th><th>${e(`admin.mensajes`)}</th></tr></thead>
            <tbody>${t.map((e,t)=>`<tr class="admin-fila" data-usuario-id="${e.id}" tabindex="0"><td>${t+1}</td><td>@${o(e.usuario)} ${e.premium?c(`workspace_premium`,`admin-premium`):``}</td><td title="${M(e.segundos??0)}">${M(e.segundos??0,!0)}</td><td>${e.dias}</td><td>${e.notas}</td><td>${e.mensajes}</td></tr>`).join(``)}</tbody>
        </table>`:Z(e(`admin.sinActividad`)),Le={salida:{nombre:`admin.salida`,ayuda:`admin.salidaAyuda`,formato:J},cache:{nombre:`admin.cache`,ayuda:`admin.cacheAyuda`,formato:J},base:{nombre:`admin.base`,ayuda:`admin.baseAyuda`,formato:J},archivos:{nombre:`admin.archivos`,ayuda:`admin.archivosAyuda`,formato:J},personas:{nombre:`admin.personasMes`,ayuda:`admin.personasMesAyuda`,formato:K},funciones:{nombre:`admin.funciones`,ayuda:`admin.funcionesAyuda`,formato:K}},Re=async a=>{let u=new AbortController,d=`<div class="vacio">${c(`sync`,`girando`)}<p>${e(`admin.cargando`)}</p></div>`;a.innerHTML=d;try{let e=await oe();if(e.esAdmin&&!e.desbloqueado&&!await _e(a,e))return()=>{};a.innerHTML=d}catch{}let f;try{f=await ie()}catch{return a.innerHTML=`<div class="vacio">${c(`error`,`vacio-icono`)}<p>${e(`admin.noCargo`)}</p></div>`,()=>{}}let[p,m,g,_,b,x]=await Promise.all([Ee(),ee(!0),de(),se(),me(),he()]);m.sort((e,t)=>Number(t.estado===`abierto`)-Number(e.estado===`abierto`));let[S,C,w]=document.documentElement.classList.contains(`modo-claro`)?[`#1f8a62`,`#b26a00`,`#1d7f97`]:[`#5FD4A0`,`#FFC86B`,`#7FD6E8`],te=f.activos_30d||1,T=f.por_dia.map(e=>q(e.dia)),E=(e,t,n)=>({nombre:e,color:t,valores:f.por_dia.map(n)}),D={"graf-activos":{dias:T,tipo:`linea`,series:[E(e(`admin.gActivos`),S,e=>e.activos)]},"graf-nuevos":{dias:T,tipo:`barras`,series:[E(e(`admin.gNuevos`),S,e=>e.nuevos)]},"graf-tiempo":{dias:T,tipo:`barras`,series:[E(e(`admin.gMinutos`),w,e=>Math.round((e.segundos??0)/60))]},"graf-uso":{dias:T,tipo:`linea`,series:[E(e(`admin.gNotasNuevas`),S,e=>e.notas),E(e(`admin.mensajes`),C,e=>e.mensajes)]},"graf-creado":{dias:T,tipo:`linea`,series:[E(e(`admin.notas`),S,e=>e.notas_texto??0),E(e(`admin.listas`),C,e=>e.listas??0),E(e(`admin.pizarrones`),w,e=>e.pizarrones??0)]}};if(_&&(D[`graf-ia`]={dias:_.ia_por_dia.map(e=>q(e.dia)),tipo:`barras`,series:[{nombre:e(`admin.gPedidosIa`),color:S,valores:_.ia_por_dia.map(e=>e.pedidos)}]}),b){let t=(e,t,n,r=`personas`)=>({nombre:t,color:n,valores:b[e].por_dia.map(e=>e[r])}),n=b.isla.por_dia.map(e=>q(e.dia));D[`graf-isla`]={dias:n,tipo:`linea`,series:[t(`isla`,e(`admin.gIsla`),S),t(`isla_guardar`,e(`admin.gIslaGuardar`),C),t(`isla_accion`,e(`admin.gIslaTocar`),w)]},D[`graf-espacio`]={dias:n,tipo:`linea`,series:[t(`espacio`,e(`admin.gEspacio`),S),t(`espacio`,e(`admin.gEspacioVeces`),C,`veces`)]}}if(x){let t=(e,t,n)=>({nombre:e,color:t,valores:x.por_dia.map(n)});D[`graf-sitio`]={dias:x.por_dia.map(e=>q(e.dia)),tipo:`linea`,series:[t(e(`admin.sitioVisitas`),S,e=>e.visitas),t(e(`admin.sitioDescargar`),C,e=>e.descargar),t(e(`admin.sitioAbrir`),w,e=>e.abrir_web)]}}let O=(t,n,r,i=``)=>`
        <div class="adm-graf">
            <header class="adm-sec-cab"><h3>${n}</h3><button type="button" class="btn-link" data-tabla="${t}">${e(`admin.verTabla`)}</button></header>
            ${Z(r)}${i}
            <div id="${t}"></div>
            <div class="admin-tabla" id="${t}-tabla" hidden></div>
        </div>`,k=m.filter(e=>e.estado===`abierto`),A=(e,t,n,r)=>`<li><button type="button" class="adm-fila" ${r}>${c(e)}<span class="adm-fila-texto"><b>${t}</b><small>${n}</small></span>${c(`chevron_right`,`adm-ir`)}</button></li>`,j=[...k.map(e=>A(`support_agent`,o(e.tema),`@${o(e.usuario??`?`)} · ${s(e.actualizadoEn)}`,`data-abrir-consulta="${e.id}"`)),...g.map(t=>A(`redeem`,e(`admin.regaloParaEntregar`),`@${o(t.de.usuario)} → @${o(t.para.usuario)} · ${s(t.creadoEn)}`,`data-pestana-ir="pagos"`)),...f.interesados_premium&&!f.compras.length?[A(`workspace_premium`,t(`admin.interesados`,f.interesados_premium),e(`admin.todaviaSinCompras`),`data-pestana-ir="pagos"`)]:[]],ce=[$(e(`admin.cuentas`),K(f.usuarios),e(`admin.masEstaSemana`,{n:K(f.nuevos_7d)})),$(e(`admin.activosHoy`),K(f.activos_hoy),e(`admin.activosDetalle`,{semana:K(f.activos_7d),mes:K(f.activos_30d)})),$(`Premium`,K(f.premium),t(`admin.interesadosCorto`,f.interesados_premium)),$(e(`admin.notasMes`),K(f.notas_30d),e(`admin.notasDetalle`,{total:K(f.notas)})),$(e(`admin.mensajesMes`),K(f.mensajes_30d),t(`admin.grupos`,f.grupos)),$(e(`admin.usoPromedio`),M(f.segundos_30d/te,!0),e(`admin.usoDetalle`,{hoy:M(f.segundos_hoy,!0)}))].join(``),N=t=>e(`admin.parteDelMes`,{p:Math.round(t/te*100)}),le=e=>`<li><button type="button" class="adm-fila" ${e.usuario_id?`data-usuario-id="${e.usuario_id}"`:`disabled`}><span class="adm-fila-texto"><b>@${o(e.usuario??`?`)}</b><small>${o(e.producto)} · ${s(e.creada_en)}</small></span><span>${K(e.monto)} ${o(e.moneda)}</span></button></li>`,ue=e=>`
        <li><button type="button" class="adm-fila" data-consulta="${e.id}">
            <span class="adm-fila-texto"><b>${o(e.tema)}</b><small>@${o(e.usuario??`?`)} · ${s(e.actualizadoEn)} · ${o(e.info.sistema??``)} ${o(e.info.version??``)}</small></span>
            <span class="admin-estado admin-estado-${e.estado}">${Te(e.estado)}</span>
        </button></li>`,pe=t=>`
        <li class="adm-fila-doble" data-regalo="${t.id}">
            <button type="button" class="adm-fila" data-usuario-id="${t.de.id}"><span class="adm-fila-texto"><b>@${o(t.de.usuario)} → @${o(t.para.usuario)}</b><small>${t.mensaje?`“${o(t.mensaje)}” · `:``}${s(t.creadoEn)}</small></span></button>
            <button type="button" class="btn btn-primario btn-chico" data-entregar="${t.id}">${e(`admin.entregar`)}</button>
        </li>`,P=(e,t,n=0)=>`<button type="button" role="tab" class="adm-pestana" data-pestana="${e}" aria-selected="${e===`resumen`}">${t}${n?`<span class="adm-pestana-cuenta">${n}</span>`:``}</button>`,F=(e,t)=>`<div class="adm-panel" data-panel-admin="${e}" role="tabpanel"${e===`resumen`?``:` hidden`}>${t}</div>`;a.innerHTML=`
        <div class="admin adm">
            <nav class="adm-pestanas" role="tablist" aria-label="${e(`admin.secciones`)}">
                ${P(`resumen`,e(`admin.resumen`))}${P(`personas`,e(`admin.personas`))}${P(`soporte`,e(`admin.soporte`),k.length)}${P(`pagos`,e(`admin.pagos`),g.length)}${P(`sitio`,e(`admin.sitio`))}${P(`supabase`,`Supabase`)}${P(`ia`,e(`admin.pepiIa`))}${P(`funciones`,e(`admin.islaYEspacio`))}${P(`sistema`,e(`admin.sistema`))}
            </nav>

            ${F(`resumen`,`
                <div class="adm-cifras">${ce}</div>
                ${j.length?X(e(`admin.paraAtender`),`<ul class="adm-lista">${j.join(``)}</ul>`,Q(j.length)):``}
                <section class="adm-sec">${O(`graf-activos`,e(`admin.activosPorDia`),e(`admin.activosPorDiaAyuda`))}</section>
                <section class="adm-sec" data-supabase-corto></section>
                <section class="adm-sec" id="admin-conectados">${Fe(p)}</section>
                ${X(e(`admin.losQueMas`),Ie(f.top.slice(0,5)),`<button type="button" class="btn-link" data-ver-todos>${e(`admin.verTodos`)}</button>`)}
            `)}

            ${F(`personas`,`
                <form class="adm-buscar" id="admin-buscar">
                    ${c(`search`)}<input type="search" id="admin-buscar-texto" placeholder="${e(`admin.buscarPersona`)}" autocomplete="off" maxlength="20" aria-label="${e(`admin.buscarPersona`)}">
                    <button type="submit" class="btn btn-secundario btn-chico">${e(`admin.verFicha`)}</button>
                </form>
                ${X(e(`admin.losQueMasMes`),Ie(f.top),`<button type="button" class="btn-link" data-ver-todos>${e(`admin.verTodos`)}</button>`)}
                <section class="adm-sec adm-grafs">
                    ${O(`graf-tiempo`,e(`admin.tiempoPorDia`),e(`admin.tiempoPorDiaAyuda`))}
                    ${O(`graf-nuevos`,e(`admin.nuevasPorDia`),e(`admin.nuevasPorDiaAyuda`))}
                    ${O(`graf-uso`,e(`admin.notasYMensajes`),e(`admin.notasYMensajesAyuda`))}
                    ${O(`graf-creado`,e(`admin.creadoPorDia`),e(`admin.creadoPorDiaAyuda`))}
                </section>
            `)}

            ${F(`soporte`,X(e(`admin.consultas`),m.length?`<ul class="adm-lista" id="admin-soporte">${m.map(ue).join(``)}</ul>`:Z(e(`admin.sinConsultas`)),Q(t(`admin.sinResponderN`,f.consultas_abiertas))))}

            ${F(`pagos`,`
                ${X(e(`admin.regalos`),g.length?`${Z(e(`admin.regalosAyuda`))}<ul class="adm-lista">${g.map(pe).join(``)}</ul>`:Z(e(`admin.sinRegalos`)),g.length?Q(g.length):``)}
                ${X(e(`admin.compras`),f.compras.length?`<ul class="adm-lista">${f.compras.map(le).join(``)}</ul>`:Z(e(`admin.sinCompras`)))}
                ${f.interesados.length?X(e(`admin.interesadosTitulo`),`<ul class="adm-lista en-columnas">${f.interesados.map(e=>`<li><button type="button" class="adm-fila" data-usuario-id="${e.usuario_id}"><span class="adm-fila-texto"><b>@${o(e.usuario)}</b><small>${s(e.creado_en)}</small></span></button></li>`).join(``)}</ul>`,Q(f.interesados.length)):``}
            `)}

            ${F(`sitio`,x?Ne(x,O):Z(e(`admin.sitioNoCargo`)))}

            ${F(`supabase`,``)}

            ${F(`ia`,_?`
                ${X(e(`admin.iaHoy`),`
                    ${ke(e(`admin.iaPedidos`),_.ia_hoy,_.ia_cupo,K,t(`admin.personasHoy`,_.ia_personas_hoy))}
                    ${_.voz_cupo?ke(e(`admin.iaVoz`),_.voz_hoy??0,_.voz_cupo,K,t(`admin.personasHoy`,_.voz_personas_hoy??0)):``}
                    ${Z(e(`admin.iaAyuda`))}`)}
                <section class="adm-sec">${O(`graf-ia`,e(`admin.iaPorDia`),e(`admin.iaPorDiaAyuda`))}</section>
                ${X(e(`admin.iaQuienes`),_.ia_quienes.length?`<ul class="adm-lista en-columnas">${_.ia_quienes.map(t=>Pe(t,e(`admin.iaDeCadaUno`,{hoy:t.hoy,semana:t.semana}))).join(``)}</ul>`:Z(e(`admin.iaNadie`)))}
            `:Z(e(`admin.iaNoCargo`)))}

            ${F(`funciones`,b?`
                <section class="adm-sec">
                    ${O(`graf-isla`,e(`admin.isla`),e(`admin.islaAyuda`),`
                        <div class="adm-cifras">
                            ${$(e(`admin.islaPrendida`),K(b.isla.personas_30d),`${e(`admin.semanaYHoy`,{semana:b.isla.personas_7d,hoy:b.isla.personas_hoy})} · ${N(b.isla.personas_30d)}`)}
                            ${$(e(`admin.islaGuardaron`),K(b.isla_guardar.personas_30d),t(`admin.vecesMes`,b.isla_guardar.veces_30d))}
                            ${$(e(`admin.islaTocaron`),K(b.isla_accion.personas_30d),t(`admin.vecesMes`,b.isla_accion.veces_30d))}
                        </div>`)}
                </section>
                <section class="adm-sec">
                    ${O(`graf-espacio`,e(`admin.espacio`),e(`admin.espacioAyuda`),`
                        <div class="adm-cifras">
                            ${$(e(`admin.espacioEntraron`),K(b.espacio.personas_30d),N(b.espacio.personas_30d))}
                            ${$(e(`admin.estaSemana`),K(b.espacio.personas_7d),e(`admin.nHoy`,{n:b.espacio.personas_hoy}))}
                            ${$(e(`admin.espacioVeces`),K(b.espacio.veces_30d),b.espacio.personas_30d?e(`admin.porPersona`,{n:(b.espacio.veces_30d/b.espacio.personas_30d).toLocaleString(n(),{maximumFractionDigits:1})}):``)}
                        </div>`)}
                </section>
            `:Z(e(`admin.funcionesNoCargo`)))}

            ${F(`sistema`,`
                ${Se()}
                ${r.admin?.length?X(e(`admin.novedades`,{version:o(r.version)}),`<ul class="adm-novedades">${r.admin.map(e=>`<li>${o(e)}</li>`).join(``)}</ul>`):``}
            `)}
        </div>
    `,Ce(a);let I=new Map,L=e=>{I.get(e)?.();let t=a.querySelector(`#${e}`);t&&I.set(e,B(t,{series:D[e].series,etiquetas:D[e].dias,tipo:D[e].tipo}))};Object.keys(D).forEach(L);let R=null,z=!0,ve=()=>{let n=l(`[data-supabase-corto]`,a),r=l(`[data-panel-admin="supabase"]`,a);if(!n||!r)return;let i=R?.plan??ne(),u=!!R?.mes.dias,d=re(i,{base:_?.db_bytes,archivos:_?.archivos_bytes,personas:f.activos_30d,salida:u?R.mes.salida:null,cache:u?R.mes.cache:null,funciones:u?R.mes.funciones:null}).map(t=>ke(e(Le[t.cosa].nombre),t.valor,t.tope,Le[t.cosa].formato,e(Le[t.cosa].ayuda))),p=e(i===`free`?`admin.planGratis`:`admin.planPro`);if(n.innerHTML=`
            <header class="adm-sec-cab"><h3>Supabase</h3>${Q(p)}<button type="button" class="btn-link" data-pestana-ir="supabase">${e(`admin.verTodo`)}</button></header>
            ${d.slice(0,3).join(``)}`,r.innerHTML=`
            <section class="adm-sec">
                <header class="adm-sec-cab">
                    <h3 class="adm-plan">${p}</h3><span class="admin-contador">${z?e(`admin.leyendo`):R?e(`admin.leidoHace`,{cuando:s(R.leido)}):e(`admin.sinConectar`)}</span>
                    ${R?`<button type="button" class="btn-link" data-releer ${z?`disabled`:``}>${e(`admin.actualizar`)}</button>`:``}
                    <button type="button" class="btn-link" data-pagina-supabase>${e(`admin.verEnSupabase`)}</button>
                </header>
                ${Z(e(i===`free`?`admin.planGratisAyuda`:`admin.planProAyuda`))}
                ${d.join(``)}
                ${!z&&!R?`<div class="adm-falta">${c(`link_off`)}<span><b>${e(`admin.faltaConectar`)}</b><small>${e(`admin.faltaConectarAyuda`)}</small></span></div>`:``}
            </section>
            ${u?`
                <section class="adm-sec">${O(`graf-salida`,e(`admin.salidaPorDia`),e(`admin.salidaPorDiaAyuda`))}</section>
                ${X(e(`admin.queSeBaja`),Ae(R.porCarpeta)||Z(e(`admin.nadaBajado`)),Q(t(`admin.ultimosDias`,R.mes.dias)))}
            `:``}
            ${_?X(e(`admin.queOcupa`),Ae(_.archivos_por_carpeta),Q(J(_.archivos_bytes))):``}
            ${R?.fallas.length?`<details class="adm-fallas"><summary>${e(`admin.partesSinLeer`)}</summary><ul>${R.fallas.map(e=>`<li>${o(e)}</li>`).join(``)}</ul></details>`:``}`,u){let t=R.dias.filter(e=>e.pedidos>0),n=e=>Math.round(e/1024**2);D[`graf-salida`]={dias:t.map(e=>q(e.hasta)),tipo:t.length>1?`linea`:`barras`,series:[{nombre:e(`admin.gArchivos`),color:S,valores:t.map(e=>n(e.archivos))},{nombre:e(`admin.gBase`),color:C,valores:t.map(e=>n(e.api??0))},{nombre:e(`admin.gCache`),color:w,valores:t.map(e=>n(e.cache))}]},L(`graf-salida`)}},ye=async(e=!1)=>{z=!0,ve(),R=await ge(e).catch(()=>null)??R,z=!1,!u.signal.aborted&&a.querySelector(`.adm`)&&ve()};ye();let be=e=>{a.querySelectorAll(`[data-pestana]`).forEach(t=>t.setAttribute(`aria-selected`,String(t.dataset.pestana===e))),a.querySelectorAll(`[data-panel-admin]`).forEach(t=>t.hidden=t.dataset.panelAdmin!==e),a.querySelector(`[data-pestana="${e}"]`)?.scrollIntoView({block:`nearest`,inline:`nearest`})};l(`#admin-buscar`,a).addEventListener(`submit`,async t=>{t.preventDefault();let n=l(`#admin-buscar-texto`,a).value.trim().replace(/^@/,``).toLowerCase();if(!n)return;let r=await xe(n);r?W(r):y(e(`admin.nadieConUsuario`,{usuario:n}),`error`)}),a.addEventListener(`keydown`,e=>{let t=e.target.closest(`tr[data-usuario-id]`);t&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),W(t.dataset.usuarioId))},{signal:u.signal}),a.addEventListener(`click`,async t=>{let n=t.target,r=n.closest(`[data-tabla]`);if(r){let t=r.dataset.tabla,n=l(`#${t}-tabla`,a);n.hidden=!n.hidden,n.hidden||(n.innerHTML=V(D[t].dias,D[t].series)),r.textContent=e(n.hidden?`admin.verTabla`:`admin.ocultarTabla`);return}let o=n.closest(`[data-entregar]`);if(o){let t=g.find(e=>e.id===o.dataset.entregar);if(!t||!await h(e(`admin.entregarPregunta`,{usuario:t.para.usuario}),e(`admin.entregar`)))return;o.disabled=!0;try{await fe(t.id),o.textContent=e(`admin.entregado`),y(e(`admin.yaEsPremium`,{usuario:t.para.usuario}))}catch(t){o.disabled=!1,y(t instanceof Error?t.message:e(`admin.noSePudoEntregar`),`error`)}return}if(n.closest(`[data-ver-todos]`))return void ze();if(n.closest(`[data-releer]`))return void ye(!0);if(n.closest(`[data-pagina-supabase]`))return void i(R?.pagina??`https://supabase.com/dashboard/org/_/usage`);let s=n.closest(`[data-pestana], [data-pestana-ir]`);if(s)return be(s.dataset.pestana??s.dataset.pestanaIr);let c=n.closest(`[data-abrir-consulta]`);if(c)return a.querySelector(`#admin-soporte [data-consulta="${c.dataset.abrirConsulta}"]`)?.click();let u=n.closest(`[data-usuario-id]`);if(u)return W(u.dataset.usuarioId);let d=n.closest(`[data-consulta]`),f=d&&m.find(e=>e.id===d.dataset.consulta);f&&Be(f,e=>{f.estado=e;let t=d.querySelector(`.admin-estado`);t&&(t.className=`admin-estado admin-estado-${e}`,t.textContent=Te(e))},()=>{m.splice(m.indexOf(f),1),d.closest(`li`)?.remove()})},{signal:u.signal});let H=0,U=v(async()=>{let e=++H,t=await Ee(),n=a.querySelector(`#admin-conectados`);n&&e===H&&(n.innerHTML=Fe(t))}),G=window.setInterval(()=>{let e=++H;Ee().then(t=>{let n=a.querySelector(`#admin-conectados`);n&&e===H&&(n.innerHTML=Fe(t))})},2e4);return()=>{u.abort(),I.forEach(e=>e()),U(),window.clearInterval(G),ae()}},ze=async()=>{let e;try{e=await A()}catch(e){return y(e instanceof Error?e.message:`No se pudo cargar la lista de usuarios.`,`error`)}let t=document.createElement(`dialog`);t.className=`dialogo admin-todos`,t.innerHTML=`
        <div class="dialogo-cuerpo">
            <header class="admin-todos-cab">
                <h3 class="dialogo-titulo">Uso de los últimos 30 días</h3>
                <button type="button" class="btn-icono" data-cerrar aria-label="Cerrar">${c(`close`)}</button>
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
        </div>`,document.body.appendChild(t);let n=l(`[data-filtro]`,t),r=l(`[data-solo-activos]`,t),i=()=>{let i=n.value.trim().replace(/^@/,``).toLowerCase(),a=e.filter(e=>(!i||e.usuario.toLowerCase().includes(i))&&(!r.checked||e.dias>0||e.notas>0||e.mensajes>0));l(`[data-cuenta]`,t).textContent=`${a.length} de ${e.length} usuarios. Tocá uno para ver su ficha.`,l(`[data-filas]`,t).innerHTML=a.map((e,t)=>`
            <tr class="admin-fila" data-usuario-id="${e.id}" tabindex="0"><td>${t+1}</td><td>@${o(e.usuario)} ${e.premium?c(`workspace_premium`,`admin-premium`):``}</td><td title="${M(e.segundos??0)}">${M(e.segundos??0,!0)}</td><td>${e.dias}</td><td>${e.notas}</td><td>${e.mensajes}</td><td>${s(e.creado_en)}</td><td>${e.ultima_conexion?s(e.ultima_conexion):`—`}</td></tr>`).join(``)||`<tr><td colspan="8" class="admin-ayuda">No hay nadie con ese nombre.</td></tr>`};i(),n.addEventListener(`input`,i),r.addEventListener(`change`,i);let a=()=>m(t);t.addEventListener(`click`,e=>{let n=e.target;if(n===t||n.closest(`[data-cerrar]`))return a();let r=n.closest(`[data-usuario-id]`);r&&W(r.dataset.usuarioId)}),t.addEventListener(`keydown`,e=>{let t=e.target.closest(`[data-usuario-id]`);t&&e.key===`Enter`&&W(t.dataset.usuarioId)}),t.addEventListener(`cancel`,e=>{e.preventDefault(),a()}),t.showModal(),n.focus()},Be=async(e,t,n)=>{let r=document.createElement(`dialog`);r.className=`dialogo dialogo-chat dialogo-ayuda`,document.body.appendChild(r);let i=await w(e.id);r.innerHTML=`
        <div class="chat">
            <header class="chat-encabezado">
                <button type="button" class="btn-icono" data-cerrar aria-label="Volver">${c(`arrow_back`)}</button>
                <div class="chat-quien">
                    <p class="chat-nombre">@${o(e.usuario??`?`)}</p>
                    <p class="chat-estado">${o(e.tema)} · ${o(Object.entries(e.info).filter(([e])=>e!==`errores`).map(([,e])=>e).join(` · `))}</p>
                </div>
                <button type="button" class="btn-icono" data-ver-ficha aria-label="Ver su ficha" title="Ver su ficha">${c(`person`)}</button>
                <button type="button" class="btn btn-fantasma btn-chico" data-resolver>${c(`task_alt`)} Resuelta</button>
                <button type="button" class="btn-icono" data-borrar-consulta aria-label="Borrar la consulta" title="Borrar la consulta">${c(`delete`)}</button>
            </header>
            <div class="chat-mensajes" id="admin-mensajes">
                ${e.info.errores?`<div class="ayuda-informe"><details open><summary>Informe de errores</summary><pre>${o(String(e.info.errores))}</pre></details></div>`:``}
                ${i.map(e=>`
                    <div class="mensaje admin-mensaje ${e.deSoporte?`mensaje-mio`:`mensaje-suyo`}" data-mensaje="${e.id}">
                        <p class="mensaje-texto">${o(e.texto)}</p>
                        <span class="mensaje-hora">${s(e.creadoEn)}</span>
                        <button type="button" class="admin-borrar-mensaje" data-borrar-mensaje aria-label="Borrar este mensaje" title="Borrar este mensaje">${c(`delete`)}</button>
                    </div>
                `).join(``)}
            </div>
            <form class="chat-redactar" id="admin-form">
                <textarea id="admin-texto" rows="1" placeholder="Responder como soporte..." maxlength="4000"></textarea>
                <button type="submit" class="btn-enviar" aria-label="Enviar">${c(`send`)}</button>
            </form>
        </div>
    `;let a=l(`#admin-mensajes`,r),u=l(`#admin-texto`,r),d=()=>m(r);r.addEventListener(`click`,async i=>{let a=i.target;if(a===r||a.closest(`[data-cerrar]`))return d();if(a.closest(`[data-ver-ficha]`))return W(e.usuarioId);if(a.closest(`[data-borrar-consulta]`)){if(!await h(`¿Borrar la consulta «${e.tema}» de @${e.usuario??`?`}? Se van todos sus mensajes, también para esa persona.`,`Borrar`,!0))return;try{await te(e.id),n?.(),y(`Listo, borré la consulta.`),d()}catch(e){y(e instanceof Error?e.message:`No se pudo borrar la consulta.`,`error`)}return}let o=a.closest(`[data-borrar-mensaje]`)?.closest(`[data-mensaje]`);if(o){if(!await h(`¿Borrar este mensaje? Deja de verse también para esa persona.`,`Borrar`,!0))return;try{await T(o.dataset.mensaje),o.remove(),y(`Listo, borré el mensaje.`)}catch(e){y(e instanceof Error?e.message:`No se pudo borrar el mensaje.`,`error`)}return}let s=a.closest(`[data-resolver]`);if(s&&!s.disabled){s.disabled=!0;try{await C(e.id),s.classList.add(`is-hecho`),s.innerHTML=`${c(`check_circle`)} Resuelta`,t?.(`cerrado`),y(`Consulta marcada como resuelta.`),window.setTimeout(d,700)}catch{s.disabled=!1,y(`No se pudo marcar como resuelta. Probá de nuevo.`,`error`)}}}),r.addEventListener(`cancel`,e=>{e.preventDefault(),d()}),l(`#admin-form`,r).addEventListener(`submit`,async t=>{t.preventDefault();let n=u.value.trim();if(n){u.value=``;try{await S(e.id,n),a.insertAdjacentHTML(`beforeend`,`<div class="mensaje mensaje-mio"><p class="mensaje-texto">${o(n)}</p><span class="mensaje-hora">recién</span></div>`),a.scrollTop=a.scrollHeight}catch(e){y(e instanceof Error?e.message:`No se pudo responder.`,`error`)}}}),r.showModal(),a.scrollTop=a.scrollHeight,u.focus()};export{Be as abrirConsultaAdmin,Re as montarAdmin};