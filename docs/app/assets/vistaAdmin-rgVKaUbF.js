import{c as e,l as t,m as n,o as r,p as i}from"./idioma-M6lhZcTf.js";import{A as a,n as o}from"./escritorio-11S6gc4m.js";import{i as s}from"./supabase--zKWhIHg.js";import{a as c,o as l,s as u,t as d}from"./util-BKWz1Arh.js";import{a as f,n as p,t as m}from"./interruptores-juEx58dD.js";import{_ as h,c as g,i as _,l as v,m as y,p as ee,t as b}from"./avisos-iuTE0RCq.js";import{t as x}from"./patron-C9f9LQyU.js";import{t as S}from"./patronPin-BLcMH6aK.js";import{a as C,c as te,i as w,l as T,n as E,r as D}from"./soporte-DKyx63xi.js";import{A as ne,C as O,D as re,E as k,O as A,S as ie,_ as ae,a as oe,b as se,c as j,d as ce,f as M,g as le,h as N,k as ue,l as de,o as fe,p as P,r as pe,t as me,u as F,v as he,w as I,x as ge,y as _e}from"./regalos-CfX56_OH.js";var ve=(e,t)=>new Promise(n=>{let r=!t.tienePin;e.innerHTML=`
            <form class="admin-pin" novalidate>
                <span class="admin-pin-icono">${u(`admin_panel_settings`)}</span>
                <h3>${r?`Creá tu PIN de admin`:`PIN de admin`}</h3>
                <p class="admin-ayuda">${r?`Para entrar al panel (y dar Premium) vas a necesitar este PIN, aunque alguien tenga tu sesión. Mínimo 6 caracteres. Guardalo bien.`:`Ingresá tu PIN para ver el panel. Se vuelve a cerrar solo a los 10 minutos o al salir.`}</p>
                <input type="password" class="campo-simple" id="admin-pin" placeholder="PIN de admin" autocomplete="off" maxlength="64">
                ${r?`<input type="password" class="campo-simple" id="admin-pin-2" placeholder="Repetí el PIN" autocomplete="off" maxlength="64">`:``}
                <p class="form-error" id="admin-pin-error" role="alert">${t.bloqueadoHasta?c(k(`bloqueado`)):``}</p>
                <button type="submit" class="btn btn-primario">${u(`lock_open`)} ${r?`Crear PIN`:`Entrar`}</button>
            </form>
        `;let i=d(`#admin-pin`,e),a=e.querySelector(`#admin-pin-2`),o=d(`#admin-pin-error`,e),s=d(`form`,e),l=S({id:`admin`,cuerpo:s,despuesDe:d(`button[type=submit]`,e),quedan:`.admin-pin-icono, h3`,campo:i,error:o,probar:async e=>{if(r)return!1;let t=await de(e).catch(e=>Promise.reject(new x(e instanceof Error?e.message:`No se pudo comprobar el PIN.`)));if(t!==`ok`&&t!==`incorrecto`)throw new x(k(t));return t===`ok`},alAbrir:()=>n(!0)});l.muestra||i.focus(),d(`form`,e).addEventListener(`submit`,async t=>{if(t.preventDefault(),o.textContent=``,a&&i.value!==a.value)return o.textContent=`Los PIN no coinciden.`;let s=e.querySelector(`button[type=submit]`);s.disabled=!0;try{let e=r?await j(i.value):await de(i.value);if(e===`ok`)return await l.alAcertar(i.value),n(!0);o.textContent=k(e),i.value=``,a&&(a.value=``),i.focus()}catch(e){o.textContent=e instanceof Error?e.message:`No se pudo comprobar el PIN.`}s.disabled=!1})});I(e=>new Promise(t=>{let n=document.createElement(`dialog`);n.className=`dialogo dialogo-pin`,document.body.appendChild(n),n.innerHTML=`
            <form class="dialogo-cuerpo" novalidate>
                <div class="pin-icono">${u(`admin_panel_settings`)}</div>
                <h3 class="dialogo-titulo">PIN de admin</h3>
                <p class="pin-ayuda">${c(e)}</p>
                <input type="password" class="campo-simple" id="pin-confirmar" placeholder="PIN de admin" autocomplete="off" maxlength="64">
                <p class="form-error" id="pin-confirmar-error" role="alert"></p>
                <div class="dialogo-botones">
                    <button type="button" class="btn btn-fantasma" data-cancelar>Cancelar</button>
                    <button type="submit" class="btn btn-primario">${u(`check`)} Confirmar</button>
                </div>
            </form>
        `;let r=!1,i=e=>{r||(r=!0,g(n),t(e))};n.addEventListener(`cancel`,e=>{e.preventDefault(),i(null)}),n.addEventListener(`click`,e=>{let t=e.target;(t===n||t.closest(`[data-cancelar]`))&&i(null)}),d(`form`,n).addEventListener(`submit`,e=>{e.preventDefault();let t=d(`#pin-confirmar`,n).value;t&&i(t)});let a=``,o=d(`#pin-confirmar`,n),s=S({id:`admin`,cuerpo:d(`.dialogo-cuerpo`,n),despuesDe:d(`.dialogo-botones`,n),quedan:`.pin-icono, .dialogo-titulo, .pin-ayuda`,campo:o,error:d(`#pin-confirmar-error`,n),probar:async e=>!!(a=e),alAbrir:()=>i(a),soloAbrir:!0});n.showModal(),s.muestra||o.focus()}));var L=`#9085e9`,R=[`#3987e5`,`#d95926`,`#199e70`],ye=180,z=(e,t)=>e.style.display=t?``:`none`,B={arriba:12,abajo:22,izquierda:30,derecha:10},be=e=>{if(e<=4)return 4;let t=10**Math.floor(Math.log10(e));return[1,2,2.5,5,10].map(e=>e*t).find(t=>t>=e)??e},xe=(e,t)=>{let{series:n,etiquetas:r,tipo:i}=t,a=t.alto??ye;e.classList.add(`grafico`);let o=()=>{let t=Math.max(240,e.clientWidth),o=be(Math.max(1,...n.flatMap(e=>e.valores))),s=r.length,l=t-B.izquierda-B.derecha,u=a-B.arriba-B.abajo,d=e=>B.izquierda+(i===`barras`?(e+.5)*(l/s):s===1?l/2:e*l/(s-1)),f=e=>B.arriba+u-e/o*u,p=[0,.5,1].map(e=>{let n=Math.round(o*e);return`
                <line x1="${B.izquierda}" x2="${t-B.derecha}" y1="${f(n)}" y2="${f(n)}" class="grafico-grilla"/>
                <text x="${B.izquierda-6}" y="${f(n)+3.5}" class="grafico-eje" text-anchor="end">${n}</text>
            `}).join(``),m=[0,Math.floor((s-1)/2),s-1].filter((e,t,n)=>n.indexOf(e)===t).map(e=>`<text x="${d(e)}" y="${a-6}" class="grafico-eje" text-anchor="${e===0?`start`:e===s-1?`end`:`middle`}">${c(r[e])}</text>`).join(``),h=``;if(i===`barras`){let e=n[0],t=Math.max(2,l/s-2);h=e.valores.map((n,r)=>{if(!n)return``;let i=Math.max(2,f(0)-f(n)),a=Math.min(4,t/2,i),[o,s,c,l]=[d(r)-t/2,f(0)-i,d(r)+t/2,f(0)];return`<path d="M${o},${l} V${s+a} Q${o},${s} ${o+a},${s} H${c-a} Q${c},${s} ${c},${s+a} V${l} Z" fill="${e.color}"/>`}).join(``)}else h=n.map(e=>{let t=e.valores.map((e,t)=>`${d(t)},${f(e)}`).join(` `);return`${n.length===1?`<polygon points="${d(0)},${f(0)} ${t} ${d(s-1)},${f(0)}" fill="${e.color}" opacity="0.12"/>`:``}<polyline points="${t}" fill="none" stroke="${e.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`}).join(``);e.innerHTML=`
            ${n.length>1?`<div class="grafico-leyenda">${n.map(e=>`<span><i style="background:${e.color}"></i>${c(e.nombre)}</span>`).join(``)}</div>`:``}
            <svg viewBox="0 0 ${t} ${a}" width="100%" height="${a}" preserveAspectRatio="none" role="img" aria-label="${c(n.map(e=>e.nombre).join(` y `))}">
                ${p}
                ${h}
                <line class="grafico-guia" y1="${B.arriba}" y2="${f(0)}" x1="0" x2="0" style="display:none"/>
                ${n.map((e,t)=>`<circle class="grafico-punto" data-serie="${t}" r="4.5" fill="${e.color}" style="display:none"/>`).join(``)}
                ${m}
            </svg>
            <div class="grafico-tooltip" hidden></div>
        `;let g=e.querySelector(`svg`),_=g.querySelector(`.grafico-guia`),v=e.querySelector(`.grafico-tooltip`);g.addEventListener(`pointermove`,e=>{let a=g.getBoundingClientRect(),o=(e.clientX-a.left)/a.width*t,u=i===`barras`?Math.floor((o-B.izquierda)/l*s):Math.round((o-B.izquierda)/l*(s-1));u=Math.max(0,Math.min(s-1,u)),z(_,i!==`barras`),_.setAttribute(`x1`,String(d(u))),_.setAttribute(`x2`,String(d(u))),g.querySelectorAll(`.grafico-punto`).forEach(e=>{let t=n[Number(e.dataset.serie)];z(e,i!==`barras`),e.setAttribute(`cx`,String(d(u))),e.setAttribute(`cy`,String(f(t.valores[u])))}),v.hidden=!1,v.innerHTML=`<strong>${c(r[u])}</strong>${n.map(e=>`<span><i style="background:${e.color}"></i>${c(e.nombre)}: <b>${e.valores[u]}</b></span>`).join(``)}`;let p=d(u)/t*a.width;v.style.left=`${Math.min(Math.max(p,70),a.width-70)}px`}),g.addEventListener(`pointerleave`,()=>{v.hidden=!0,z(_,!1),g.querySelectorAll(`.grafico-punto`).forEach(e=>z(e,!1))})};o();let s=e.clientWidth,l=0,u=new ResizeObserver(()=>{cancelAnimationFrame(l),l=requestAnimationFrame(()=>{Math.abs(e.clientWidth-s)<24||(s=e.clientWidth,o())})});return u.observe(e),()=>{cancelAnimationFrame(l),u.disconnect()}},Se=(t,n)=>`
    <table class="grafico-tabla">
        <thead><tr><th>${e(`graficos.dia`)}</th>${n.map(e=>`<th>${c(e.nombre)}</th>`).join(``)}</tr></thead>
        <tbody>${t.map((e,t)=>`<tr><td>${c(e)}</td>${n.map(e=>`<td>${e.valores[t]}</td>`).join(``)}</tr>`).join(``)}</tbody>
    </table>
`,V={abierto:`Sin responder`,respondido:`Respondida`,cerrado:`Resuelta`},Ce={email:`Mail y contraseña`,google:`Google`,discord:`Discord`,github:`GitHub`},we=e=>new Date(e).toLocaleDateString(r(),{day:`numeric`,month:`long`,year:`numeric`}),Te=e=>new Date(`${e}T12:00:00`).toLocaleDateString(r(),{day:`numeric`,month:`short`}),Ee=async e=>{if(!s)return null;let{data:t}=await s.from(`perfiles`).select(`id`).eq(`usuario`,e).maybeSingle();return t?.id??null},H=(e,t,n=``)=>`
    <div class="ficha-dato">
        <span>${e}</span>
        <strong>${t}</strong>
        ${n?`<small>${n}</small>`:``}
    </div>
`,De=n=>{if(!n)return`<p class="admin-ayuda">${e(`admin.espaciosNoCargo`)}</p>`;let r=n.de_otros?`<p class="admin-ayuda">${t(`admin.espaciosDeOtros`,n.de_otros)}</p>`:``;return n.creados?`
        <ul class="admin-lista">${n.espacios.map(n=>`
            <li>
                <span>${e(`admin.espacioNumero`,{n:n.numero})}<br><small>${e(`admin.espacioCreado`,{fecha:Te(n.creado_en.slice(0,10))})}${n.ultimo_cambio?` · ${e(`admin.espacioCambio`,{cuando:l(n.ultimo_cambio)})}`:``}</small></span>
                <strong>${t(`admin.espacioCosas`,n.cosas)}${n.invitados?` · ${t(`admin.espacioInvitados`,n.invitados)}`:``}</strong>
            </li>`).join(``)}</ul>
        ${r}
        <p class="admin-ayuda">${e(`admin.espaciosPrivados`)}</p>`:`<p class="admin-ayuda">${e(`admin.espaciosNinguno`)}</p>${r}`},U=async t=>{let n=document.createElement(`dialog`);n.className=`dialogo dialogo-ficha`,n.innerHTML=`<div class="vacio">${u(`sync`,`girando`)}<p>Cargando...</p></div>`,document.body.appendChild(n),n.showModal();let i=()=>{},a=()=>{i(),g(n)};n.addEventListener(`cancel`,e=>{e.preventDefault(),a()}),n.addEventListener(`click`,e=>{e.target===n&&a()});let o,s,f,p=async()=>{[o,s,f]=await Promise.all([le(t),fe().then(e=>e.get(t)),N(t)])};try{await p()}catch(e){b(e instanceof Error?e.message:`No se pudo cargar el usuario.`,`error`),a();return}let m=()=>{i();let t=y().includes(o.id)||s!==void 0,a=s&&s!==`en-linea`?` · ${{ausente:`Ausente`,"no-molestar":`No molestar`,invisible:`Invisible`}[s]}`:``,p=t?`<span class="ficha-en-linea">En línea ahora${a}</span>`:o.ultimo_dia?`Usó Teire ${o.ultimo_dia===P()?`hoy`:`el ${Te(o.ultimo_dia)}`}`:`Todavía no hay registro de uso`;n.innerHTML=`
            <div class="ficha">
                <header class="ficha-encabezado">
                    <button type="button" class="btn-icono" data-cerrar aria-label="Cerrar">${u(`arrow_back`)}</button>
                    <span>Ficha de usuario</span>
                    <button type="button" class="btn-icono ficha-actualizar" data-actualizar aria-label="${e(`admin.actualizar`)}" title="${e(`admin.actualizar`)}">${u(`sync`)}</button>
                </header>
                <div class="ficha-cuerpo">
                    <section class="ficha-quien">
                        ${v({id:o.id,usuario:o.usuario,avatarV:o.avatar_v,premium:o.premium},`avatar-grande`,t,s)}
                        <div class="ficha-nombre">
                            <h2>@${c(o.usuario)}</h2>
                            <p>${c(o.email??`sin mail`)}</p>
                            <p class="ficha-insignias">
                                ${o.premium?`<span class="ficha-insignia ficha-premium">${u(`workspace_premium`)} Premium</span>`:``}
                                ${o.admin?`<span class="ficha-insignia">${u(`admin_panel_settings`)} Admin</span>`:``}
                                ${o.interes_premium&&!o.premium?`<span class="ficha-insignia">${u(`star`)} Le interesa Premium</span>`:``}
                            </p>
                            <p class="ficha-detalle">${p} · Se unió el ${we(o.creado_en)} · Entra con ${c(Ce[o.proveedor]??o.proveedor)}</p>
                        </div>
                    </section>

                    <div class="ficha-acciones">
                        <button type="button" class="btn btn-primario btn-chico" data-escribir>${u(`chat`)} Escribirle</button>
                        <button type="button" class="btn btn-secundario btn-chico" data-premium>${u(`workspace_premium`)} ${o.premium?`Sacar Premium`:`Dar Premium`}</button>
                    </div>
                    <form class="ficha-escribir" data-form hidden>
                        <input type="text" data-tema maxlength="80" placeholder="Asunto (ej: Sobre Teire Premium)" value="${o.interes_premium&&!o.premium?`Sobre Teire Premium`:`Mensaje de Teire`}">
                        <textarea data-texto rows="3" maxlength="4000" placeholder="Escribile... Le llega a su sección de Ayuda y te puede responder."></textarea>
                        <div class="dialogo-botones">
                            <button type="button" class="btn btn-fantasma btn-chico" data-cancelar>Cancelar</button>
                            <button type="submit" class="btn btn-primario btn-chico">${u(`send`)} Mandar</button>
                        </div>
                    </form>

                    <h3 class="ficha-titulo">Tiempo usando Teire</h3>
                    <div class="ficha-datos">
                        ${H(`Hoy`,M(o.segundos_hoy))}
                        ${H(`Últimos 7 días`,M(o.segundos_7d))}
                        ${H(`Últimos 30 días`,M(o.segundos_30d),`${o.dias_30d} ${o.dias_30d===1?`día activo`:`días activos`}`)}
                        ${H(`Desde siempre`,M(o.segundos_total),`${o.dias_total} ${o.dias_total===1?`dia`:`dias`} en total`)}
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
                        ${H(`Notas`,String(o.notas),`+${o.notas_30d} en el mes`)}
                        ${H(`Listas`,String(o.listas??0))}
                        ${H(`Pizarrones`,String(o.pizarrones??0))}
                        ${H(`Notas compartidas`,String(o.compartidas))}
                        ${H(`Mensajes del mes`,String(o.mensajes_30d))}
                        ${H(`Amigos`,String(o.amigos),`${o.grupos} ${o.grupos===1?`grupo`:`grupos`}`)}
                    </div>

                    <h3 class="ficha-titulo">${e(`admin.espaciosTitulo`)}${f?.creados?` · ${f.creados}`:``}</h3>
                    ${De(f)}

                    <section class="admin-bloque ficha-grafico">
                        <header class="admin-bloque-encabezado">
                            <h3>Lo que creó por día</h3>
                            <button type="button" class="btn-link" data-tabla-creado>Ver como tabla</button>
                        </header>
                        <div data-grafico-creado></div>
                        <div class="admin-tabla" data-tabla-creado-caja hidden></div>
                    </section>

                    <h3 class="ficha-titulo">Consultas a soporte</h3>
                    ${o.consultas.length?`<ul class="admin-consultas">${o.consultas.map(e=>`
                            <li>
                                <button type="button" class="admin-consulta" data-consulta="${e.id}">
                                    <span class="admin-estado admin-estado-${e.estado}">${V[e.estado]}</span>
                                    <span class="admin-consulta-texto"><strong>${c(e.tema)}</strong><small>${l(e.actualizado_en)}</small></span>
                                    ${u(`chevron_right`)}
                                </button>
                            </li>
                        `).join(``)}</ul>`:`<p class="admin-ayuda">No escribió nunca a soporte.</p>`}

                    ${o.compras.length?`<h3 class="ficha-titulo">Compras</h3>
                           <ul class="admin-lista">${o.compras.map(e=>`<li><span>${c(e.producto)}</span><strong>${e.monto.toLocaleString(r())} ${c(e.moneda)}</strong><small>${l(e.creada_en)}</small></li>`).join(``)}</ul>`:``}
                </div>
            </div>
        `;let m=[{nombre:`Minutos de uso`,color:L,valores:o.por_dia.map(e=>Math.round(e.segundos/60))}],h=o.por_dia.map(e=>Te(e.dia)),g=xe(d(`[data-grafico]`,n),{series:m,etiquetas:h,tipo:`barras`,alto:150}),_=[{nombre:`Notas`,color:R[0],valores:o.por_dia.map(e=>e.notas_texto??0)},{nombre:`Listas`,color:R[1],valores:o.por_dia.map(e=>e.listas??0)},{nombre:`Pizarrones`,color:R[2],valores:o.por_dia.map(e=>e.pizarrones??0)}],ee=xe(d(`[data-grafico-creado]`,n),{series:_,etiquetas:h,tipo:`linea`,alto:150});i=()=>{g(),ee()},d(`[data-tabla-creado]`,n).addEventListener(`click`,e=>{let t=d(`[data-tabla-creado-caja]`,n);t.hidden=!t.hidden,t.hidden||(t.innerHTML=Se(h,_)),e.currentTarget.textContent=t.hidden?`Ver como tabla`:`Ocultar tabla`}),d(`[data-tabla]`,n).addEventListener(`click`,e=>{let t=d(`[data-tabla-caja]`,n);t.hidden=!t.hidden,t.hidden||(t.innerHTML=Se(h,m)),e.currentTarget.textContent=t.hidden?`Ver como tabla`:`Ocultar tabla`})};m();let h=async t=>{t.disabled=!0,t.innerHTML=u(`sync`,`girando`);try{await p()}catch(n){b(n instanceof Error?n.message:e(`admin.fichaNoActualizo`),`error`),t.disabled=!1,t.innerHTML=u(`sync`);return}if(!n.isConnected)return;let r=()=>({cuerpo:d(`[data-form]`,n),tema:d(`[data-tema]`,n),texto:d(`[data-texto]`,n)}),{cuerpo:i,tema:a,texto:o}=r(),s=d(`.ficha-cuerpo`,n).scrollTop,c={cerrado:i.hidden,tema:a.value,texto:o.value};m();let l=r();l.cuerpo.hidden=c.cerrado,c.cerrado||(l.tema.value=c.tema),l.texto.value=c.texto,d(`.ficha-cuerpo`,n).scrollTop=s,b(e(`admin.fichaActualizada`))},ee=e=>({id:e.id,usuarioId:o.id,usuario:o.usuario,tema:e.tema,estado:e.estado,info:{},creadoEn:e.actualizado_en,actualizadoEn:e.actualizado_en});n.addEventListener(`click`,async e=>{e.stopPropagation();let t=e.target;if(t===n||t.closest(`[data-cerrar]`))return a();let r=t.closest(`[data-actualizar]`);if(r)return void h(r);if(t.closest(`[data-escribir]`)){let e=d(`[data-form]`,n);e.hidden=!e.hidden,e.hidden||d(`[data-texto]`,n).focus();return}if(t.closest(`[data-cancelar]`)){d(`[data-form]`,n).hidden=!0;return}let i=t.closest(`[data-premium]`);if(i){let e=!o.premium,t=e?`¿Darle Teire Premium a @${o.usuario}?`:`¿Sacarle Teire Premium a @${o.usuario}?`;if(!await _(t,e?`Dar Premium`:`Sacar Premium`,!e))return;i.disabled=!0;try{await O(o.id,e),o={...o,premium:e},b(e?`@${o.usuario} ya tiene Premium ✨`:`@${o.usuario} ya no tiene Premium.`),m()}catch(e){b(e instanceof Error?e.message:`No se pudo cambiar Premium.`,`error`),i.disabled=!1}return}let s=t.closest(`[data-consulta]`),c=s&&o.consultas.find(e=>e.id===s.dataset.consulta);c&&$(ee(c),e=>{o={...o,consultas:o.consultas.map(t=>t.id===c.id?{...t,estado:e}:t)},m()},()=>{o={...o,consultas:o.consultas.filter(e=>e.id!==c.id)},m()})}),n.addEventListener(`submit`,async e=>{e.preventDefault();let t=d(`[data-tema]`,n).value.trim()||`Mensaje de Teire`,r=d(`[data-texto]`,n).value.trim();if(!r)return;let i=n.querySelector(`[data-form] [type=submit]`);i.disabled=!0;try{let e=await F(o.id,t,r);b(`Listo: le llegó a @${o.usuario} en su Ayuda.`),o={...o,consultas:[{id:e,tema:t,estado:`respondido`,actualizado_en:new Date().toISOString()},...o.consultas]},m()}catch(e){b(e instanceof Error?e.message:`No se pudo mandar.`,`error`),i.disabled=!1}})},W={ia:{nombre:`interruptores.ia`,ayuda:`interruptores.iaAyuda`},dictado:{nombre:`interruptores.dictado`,ayuda:`interruptores.dictadoAyuda`},dictado_vivo:{nombre:`interruptores.dictadoVivo`,ayuda:`interruptores.dictadoVivoAyuda`},compu:{nombre:`interruptores.compu`,ayuda:`interruptores.compuAyuda`}},Oe=()=>`<section class="admin-bloque admin-interruptores" id="admin-interruptores" aria-busy="true"><p class="admin-ayuda">${e(`interruptores.cargando`)}</p></section>`,ke=async t=>{let n=t.querySelector(`#admin-interruptores`);if(!n)return;let r=async()=>{let t=await f();if(n.removeAttribute(`aria-busy`),!t){n.innerHTML=`<header class="admin-bloque-encabezado"><h3>${e(`interruptores.titulo`)}</h3></header><p class="admin-ayuda">${e(`interruptores.sinMigracion`)}</p>`;return}let r=t.estado.some(e=>e.apagado);n.classList.toggle(`hay-apagado`,r),n.innerHTML=`
            <header class="admin-bloque-encabezado"><h3>${u(`power_settings_new`)} ${e(`interruptores.titulo`)}</h3>${r?`<span class="admin-contador admin-pausa">${e(`interruptores.hayEnPausa`)}</span>`:``}</header>
            <p class="admin-ayuda">${e(`interruptores.ayuda`)}</p>
            ${[...t.estado].sort((e,t)=>m.indexOf(e.id)-m.indexOf(t.id)).map(t=>{let n=W[t.id];if(!n)return``;let r=t.por?e(`interruptores.cambiadoPor`,{quien:`@${c(t.por)}`,cuando:l(t.en)}):``;return`<label class="interruptor${t.apagado?` apagado`:``}"><span><span class="admin-interruptor-nombre">${e(n.nombre)} <b class="admin-estado">${e(t.apagado?`interruptores.enPausa`:`interruptores.anda`)}</b></span><small>${e(n.ayuda)}${r?` · ${r}`:``}</small></span><input type="checkbox" role="switch" data-interruptor="${t.id}" ${t.apagado?``:`checked`}></label>`}).join(``)}
            ${t.registro.length?`<details class="admin-interruptores-registro"><summary>${e(`interruptores.registro`)}</summary><ul>${t.registro.map(t=>`<li>${e(t.apagado?`interruptores.registroApago`:`interruptores.registroPrendio`,{quien:t.por?`@${c(t.por)}`:`?`,que:e(W[t.interruptor]?.nombre??`interruptores.ia`)})} <time>${l(t.en)}</time></li>`).join(``)}</ul></details>`:``}`};n.addEventListener(`change`,async t=>{let n=t.target.closest(`[data-interruptor]`);if(!n)return;let i=n.dataset.interruptor,a=!n.checked;if(a&&!await _(e(`interruptores.confirmarApagar`,{que:e(W[i].nombre)}),e(`interruptores.apagar`),!0))n.checked=!0;else{n.disabled=!0;try{await p(i,a),b(e(a?`interruptores.apagado`:`interruptores.prendido`,{que:e(W[i].nombre)}))}catch{n.checked=!a,b(e(`interruptores.noSePudo`),`error`)}await r()}}),await r()},Ae=20,je=6e4,Me=`teire:admin:ultimo-nuevo`,Ne=1100,Pe=5e3,Fe=t=>{let n=document.createElement(`li`);return n.innerHTML=`<button type="button" class="adm-nuevo" data-usuario-id="${c(t.id)}" title="${c(e(`admin.verFichaDe`,{usuario:t.usuario}))}">${v({id:t.id,usuario:t.usuario,avatarV:t.avatar_v,premium:!1})}<span><b>@${c(t.usuario)}</b><small>${l(t.creado_en)}</small></span></button>`,n},Ie=r=>{let a=!0,o=!1,s=0,c=``,u=new Set,d=(e,t)=>{let n=window.setTimeout(()=>(u.delete(n),e()),t);u.add(n)},f=new Map,p=[];r.innerHTML=`<header class="adm-sec-cab"><h3>${e(`admin.nuevos`)}</h3><span class="admin-contador" role="status"></span></header><ul class="adm-nuevos-fila"></ul>`;let m=r.querySelector(`ul`),h=r.querySelector(`.admin-contador`),g=()=>{s=0;let t=p.shift();if(!t||!a)return;let n=Fe(t),r=n.querySelector(`.adm-nuevo`),o=n.querySelector(`small`);if(o.textContent=e(`admin.seSumo`),r.classList.add(`is-recien`),m.prepend(n),i(Me,t.creado_en),!matchMedia(`(prefers-reduced-motion: reduce)`).matches&&m.scrollLeft<8){let e=n.getBoundingClientRect().width;n.animate([{width:`0px`,paddingRight:`0px`},{width:`${e}px`,paddingRight:`6px`}],{duration:420,easing:`cubic-bezier(0.2, 0.8, 0.2, 1)`}),r.animate([{transform:`scale(0.3)`,opacity:0},{transform:`scale(1.08)`,opacity:1,offset:.65},{transform:`none`,opacity:1}],{duration:560,easing:`ease-out`})}for(d(()=>{r.classList.remove(`is-recien`),o.textContent=l(t.creado_en)},Pe);m.children.length>Ae;)f.delete(m.lastElementChild.querySelector(`[data-usuario-id]`).dataset.usuarioId),m.lastElementChild.remove();p.length&&(s=window.setTimeout(g,Ne))},_=async(e=!1)=>{if(o||!e&&document.hidden)return;o=!0;let u=await A(Ae).catch(()=>null);if(o=!1,!a||!u?.length)return;r.hidden=!1;let d=e?n(Me,``):``,_=u.filter(e=>!f.has(e.id)).reverse(),v=e?_.filter(e=>!d||new Date(e.creado_en)<=new Date(d)):[],y=_.filter(e=>!v.includes(e)&&(!c||new Date(e.creado_en)>new Date(c)));c=u[0].creado_en;for(let e of v)m.prepend(Fe(e));for(let e of[...v,...y])f.set(e.id,e);e&&!d&&i(Me,u[0].creado_en),e&&y.length&&d&&(h.textContent=t(`admin.nuevosDesde`,y.length));for(let e of m.querySelectorAll(`.adm-nuevo:not(.is-recien)`)){let t=f.get(e.dataset.usuarioId);t&&(e.querySelector(`small`).textContent=l(t.creado_en))}p.push(...y),p.length&&!s&&(s=window.setTimeout(g,e?700:0))};_(!0);let v=window.setInterval(()=>void _(),je);return()=>{a=!1,window.clearInterval(v),window.clearTimeout(s),u.forEach(e=>window.clearTimeout(e))}},G=e=>e.toLocaleString(r()),K=e=>new Date(e.length>10?e:`${e}T12:00:00`).toLocaleDateString(r(),{day:`numeric`,month:`short`}),Le=t=>e({"en-linea":`admin.enLinea`,ausente:`admin.ausente`,"no-molestar":`admin.noMolestar`,invisible:`admin.invisible`}[t]),Re=t=>e({abierto:`admin.sinResponder`,respondido:`admin.respondida`,cerrado:`admin.resuelta`}[t]),ze=async()=>{let e=await fe(),t=new Set([...y(),...e.keys()]);return(await ue([...t])).map(t=>({...t,estado:e.get(t.id)??h(t.id)}))},q=e=>{let[t,n,i]=e>=1024**3?[e/1024**3,`GB`,1]:e>=1024**2?[e/1024**2,`MB`,0]:[e/1024,`KB`,0];return`${t.toLocaleString(r(),{maximumFractionDigits:i})} ${n}`},J=t=>t>0&&t<.01?e(`admin.menosDeUno`):`${Math.round(t*100)}%`,Be={"espacio-archivos":`admin.carpetaEspacio`,imagenes:`admin.carpetaImagenes`,avatares:`admin.carpetaAvatares`,audios:`admin.carpetaAudios`,chat:`admin.carpetaChat`,guardados:`admin.carpetaGuardados`},Ve=t=>Be[t]?e(Be[t]):c(t),He=(t,n,r,i,a=``)=>{let o=r?n/r:0;return`
        <div class="adm-medida ${o>=.95?`is-lleno`:o>=.8?`is-casi`:``}">
            <span class="adm-medida-que"><b>${t}</b>${a?`<small>${a}</small>`:``}</span>
            <span class="adm-barra" role="meter" aria-valuemin="0" aria-valuemax="${r}" aria-valuenow="${n}" aria-label="${t}"><i style="width:${Math.max(Math.min(1,o)*100,n?.8:0)}%"></i></span>
            <span class="adm-medida-cuanto"><b>${i(n)}</b><small>${e(`admin.deTope`,{tope:i(r)})} · ${J(o)}</small></span>
        </div>
    `},Ue=e=>{let t=Object.entries(e).filter(([,e])=>e>0).sort((e,t)=>t[1]-e[1]),n=t.reduce((e,[,t])=>e+t,0);return t.map(([e,r])=>`
            <div class="adm-medida is-suave">
                <span class="adm-medida-que"><b>${Ve(e)}</b></span>
                <span class="adm-barra"><i style="width:${Math.max(r/t[0][1]*100,.8)}%"></i></span>
                <span class="adm-medida-cuanto"><b>${q(r)}</b><small>${J(r/n)}</small></span>
            </div>`).join(``)},We={tiktok:`TikTok`,instagram:`Instagram`,youtube:`YouTube`,facebook:`Facebook`,x:`X`,reddit:`Reddit`,discord:`Discord`,github:`GitHub`,google:`Google`},Ge=t=>We[t]??e({buscador:`admin.origenBuscador`,ia:`admin.origenIa`,directo:`admin.origenDirecto`}[t]??`admin.origenOtro`),Ke=(t,n)=>{let r=(e,n=30)=>t.por_dia.slice(-n).reduce((t,n)=>t+n[e],0),i=t=>e(`admin.semanaYHoy`,{semana:G(r(t,7)),hoy:G(r(t,1))}),a=r(`visitas`),o=Math.max(...t.origenes.map(e=>e.visitas),1);return`
        <section class="adm-sec">
            ${n(`graf-sitio`,e(`admin.sitioTitulo`),e(`admin.sitioAyuda`),`
                <div class="adm-cifras">
                    ${Q(e(`admin.sitioVisitas`),G(a),`${i(`visitas`)}${a?` · ${e(`admin.sitioDesdeCelu`,{p:J(r(`celu`)/a)})}`:``}`)}
                    ${Q(e(`admin.sitioDescargar`),G(r(`descargar`)),i(`descargar`))}
                    ${Q(e(`admin.sitioAbrir`),G(r(`abrir_web`)),i(`abrir_web`))}
                    ${Q(e(`admin.sitioLink`),G(r(`link_compu`)),i(`link_compu`))}
                </div>`)}
        </section>
        ${Y(e(`admin.sitioOrigenes`),t.origenes.length?t.origenes.map(t=>`
                <div class="adm-medida is-suave">
                    <span class="adm-medida-que"><b>${Ge(t.origen)}</b><small>${e(`admin.sitioDeCadaUno`,{bajar:G(t.descargar),abrir:G(t.abrir_web)})}</small></span>
                    <span class="adm-barra"><i style="width:${t.visitas?Math.max(t.visitas/o*100,.8):0}%"></i></span>
                    <span class="adm-medida-cuanto"><b>${G(t.visitas)}</b><small>${J(a?t.visitas/a:0)}</small></span>
                </div>`).join(``):X(e(`admin.sitioVacio`)))}
    `},Y=(e,t,n=``,r=``)=>`
    <section class="adm-sec"${r?` id="${r}"`:``}>
        <header class="adm-sec-cab"><h3>${e}</h3>${n}</header>
        ${t}
    </section>
`,X=e=>`<p class="admin-ayuda">${e}</p>`,Z=e=>`<span class="admin-contador">${e}</span>`,Q=(e,t,n)=>`<div class="adm-cifra"><span>${e}</span><strong>${t}</strong><small>${n}</small></div>`,qe=(e,t,n)=>`<li><button type="button" class="adm-fila" data-usuario-id="${e.id}">${v({id:e.id,usuario:e.usuario,avatarV:e.avatar_v,premium:e.premium},`avatar-mini`,!!n,n)}<span class="adm-fila-texto"><b>@${c(e.usuario)}</b><small>${t}</small></span></button></li>`,Je=t=>`
    <header class="adm-sec-cab"><h3>${e(`admin.conectados`)}</h3>${Z(t.length)}</header>
    ${t.length?`<ul class="adm-lista en-columnas">${t.map(e=>qe(e,Le(e.estado),e.estado)).join(``)}</ul>`:X(e(`admin.nadieConectado`))}
`,Ye=t=>t.length?`<table class="admin-ranking">
            <thead><tr><th>#</th><th>${e(`admin.usuario`)}</th><th>${e(`admin.tiempo`)}</th><th>${e(`admin.dias`)}</th><th>${e(`admin.notas`)}</th><th>${e(`admin.mensajes`)}</th></tr></thead>
            <tbody>${t.map((e,t)=>`<tr class="admin-fila" data-usuario-id="${e.id}" tabindex="0"><td>${t+1}</td><td>@${c(e.usuario)} ${e.premium?u(`workspace_premium`,`admin-premium`):``}</td><td title="${M(e.segundos??0)}">${M(e.segundos??0,!0)}</td><td>${e.dias}</td><td>${e.notas}</td><td>${e.mensajes}</td></tr>`).join(``)}</tbody>
        </table>`:X(e(`admin.sinActividad`)),Xe={salida:{nombre:`admin.salida`,ayuda:`admin.salidaAyuda`,formato:q},cache:{nombre:`admin.cache`,ayuda:`admin.cacheAyuda`,formato:q},base:{nombre:`admin.base`,ayuda:`admin.baseAyuda`,formato:q},archivos:{nombre:`admin.archivos`,ayuda:`admin.archivosAyuda`,formato:q},personas:{nombre:`admin.personasMes`,ayuda:`admin.personasMesAyuda`,formato:G},funciones:{nombre:`admin.funciones`,ayuda:`admin.funcionesAyuda`,formato:G}},Ze=async n=>{let i=new AbortController,s=`<div class="vacio">${u(`sync`,`girando`)}<p>${e(`admin.cargando`)}</p></div>`;n.innerHTML=s;try{let e=await ce();if(e.esAdmin&&!e.desbloqueado&&!await ve(n,e))return()=>{};n.innerHTML=s}catch{}let f;try{f=await he()}catch{return n.innerHTML=`<div class="vacio">${u(`error`,`vacio-icono`)}<p>${e(`admin.noCargo`)}</p></div>`,()=>{}}let[p,m,h,g,v,y]=await Promise.all([ze(),te(!0),pe(),ae(),_e(),ie()]);m.sort((e,t)=>Number(t.estado===`abierto`)-Number(e.estado===`abierto`));let[x,S,C]=document.documentElement.classList.contains(`modo-claro`)?[`#1f8a62`,`#b26a00`,`#1d7f97`]:[`#5FD4A0`,`#FFC86B`,`#7FD6E8`],w=f.activos_30d||1,T=f.por_dia.map(e=>K(e.dia)),E=(e,t,n)=>({nombre:e,color:t,valores:f.por_dia.map(n)}),D={"graf-activos":{dias:T,tipo:`linea`,series:[E(e(`admin.gActivos`),x,e=>e.activos)]},"graf-nuevos":{dias:T,tipo:`barras`,series:[E(e(`admin.gNuevos`),x,e=>e.nuevos)]},"graf-tiempo":{dias:T,tipo:`barras`,series:[E(e(`admin.gMinutos`),C,e=>Math.round((e.segundos??0)/60))]},"graf-uso":{dias:T,tipo:`linea`,series:[E(e(`admin.gNotasNuevas`),x,e=>e.notas),E(e(`admin.mensajes`),S,e=>e.mensajes)]},"graf-creado":{dias:T,tipo:`linea`,series:[E(e(`admin.notas`),x,e=>e.notas_texto??0),E(e(`admin.listas`),S,e=>e.listas??0),E(e(`admin.pizarrones`),C,e=>e.pizarrones??0)]}};if(g&&(D[`graf-ia`]={dias:g.ia_por_dia.map(e=>K(e.dia)),tipo:`barras`,series:[{nombre:e(`admin.gPedidosIa`),color:x,valores:g.ia_por_dia.map(e=>e.pedidos)}]}),v){let t=(e,t,n,r=`personas`)=>({nombre:t,color:n,valores:v[e].por_dia.map(e=>e[r])}),n=v.isla.por_dia.map(e=>K(e.dia));D[`graf-isla`]={dias:n,tipo:`linea`,series:[t(`isla`,e(`admin.gIsla`),x),t(`isla_guardar`,e(`admin.gIslaGuardar`),S),t(`isla_accion`,e(`admin.gIslaTocar`),C)]},D[`graf-espacio`]={dias:n,tipo:`linea`,series:[t(`espacio`,e(`admin.gEspacio`),x),t(`espacio`,e(`admin.gEspacioVeces`),S,`veces`)]}}if(y){let t=(e,t,n)=>({nombre:e,color:t,valores:y.por_dia.map(n)});D[`graf-sitio`]={dias:y.por_dia.map(e=>K(e.dia)),tipo:`linea`,series:[t(e(`admin.sitioVisitas`),x,e=>e.visitas),t(e(`admin.sitioDescargar`),S,e=>e.descargar),t(e(`admin.sitioAbrir`),C,e=>e.abrir_web)]}}let O=(t,n,r,i=``)=>`
        <div class="adm-graf">
            <header class="adm-sec-cab"><h3>${n}</h3><button type="button" class="btn-link" data-tabla="${t}">${e(`admin.verTabla`)}</button></header>
            ${X(r)}${i}
            <div id="${t}"></div>
            <div class="admin-tabla" id="${t}-tabla" hidden></div>
        </div>`,k=m.filter(e=>e.estado===`abierto`),A=(e,t,n,r)=>`<li><button type="button" class="adm-fila" ${r}>${u(e)}<span class="adm-fila-texto"><b>${t}</b><small>${n}</small></span>${u(`chevron_right`,`adm-ir`)}</button></li>`,j=[...k.map(e=>A(`support_agent`,c(e.tema),`@${c(e.usuario??`?`)} · ${l(e.actualizadoEn)}`,`data-abrir-consulta="${e.id}"`)),...h.map(t=>A(`redeem`,e(`admin.regaloParaEntregar`),`@${c(t.de.usuario)} → @${c(t.para.usuario)} · ${l(t.creadoEn)}`,`data-pestana-ir="pagos"`)),...f.interesados_premium&&!f.compras.length?[A(`workspace_premium`,t(`admin.interesados`,f.interesados_premium),e(`admin.todaviaSinCompras`),`data-pestana-ir="pagos"`)]:[]],le=[Q(e(`admin.cuentas`),G(f.usuarios),e(`admin.masEstaSemana`,{n:G(f.nuevos_7d)})),Q(e(`admin.activosHoy`),G(f.activos_hoy),e(`admin.activosDetalle`,{semana:G(f.activos_7d),mes:G(f.activos_30d)})),Q(`Premium`,G(f.premium),t(`admin.interesadosCorto`,f.interesados_premium)),Q(e(`admin.notasMes`),G(f.notas_30d),e(`admin.notasDetalle`,{total:G(f.notas)})),Q(e(`admin.mensajesMes`),G(f.mensajes_30d),t(`admin.grupos`,f.grupos)),Q(e(`admin.usoPromedio`),M(f.segundos_30d/w,!0),e(`admin.usoDetalle`,{hoy:M(f.segundos_hoy,!0)}))].join(``),N=t=>e(`admin.parteDelMes`,{p:Math.round(t/w*100)}),ue=e=>`<li><button type="button" class="adm-fila" ${e.usuario_id?`data-usuario-id="${e.usuario_id}"`:`disabled`}><span class="adm-fila-texto"><b>@${c(e.usuario??`?`)}</b><small>${c(e.producto)} · ${l(e.creada_en)}</small></span><span>${G(e.monto)} ${c(e.moneda)}</span></button></li>`,de=e=>`
        <li><button type="button" class="adm-fila" data-consulta="${e.id}">
            <span class="adm-fila-texto"><b>${c(e.tema)}</b><small>@${c(e.usuario??`?`)} · ${l(e.actualizadoEn)} · ${c(e.info.sistema??``)} ${c(e.info.version??``)}</small></span>
            <span class="admin-estado admin-estado-${e.estado}">${Re(e.estado)}</span>
        </button></li>`,fe=t=>`
        <li class="adm-fila-doble" data-regalo="${t.id}">
            <button type="button" class="adm-fila" data-usuario-id="${t.de.id}"><span class="adm-fila-texto"><b>@${c(t.de.usuario)} → @${c(t.para.usuario)}</b><small>${t.mensaje?`“${c(t.mensaje)}” · `:``}${l(t.creadoEn)}</small></span></button>
            <button type="button" class="btn btn-primario btn-chico" data-entregar="${t.id}">${e(`admin.entregar`)}</button>
        </li>`,P=(e,t,n=0)=>`<button type="button" role="tab" class="adm-pestana" data-pestana="${e}" aria-selected="${e===`resumen`}">${t}${n?`<span class="adm-pestana-cuenta">${n}</span>`:``}</button>`,F=(e,t)=>`<div class="adm-panel" data-panel-admin="${e}" role="tabpanel"${e===`resumen`?``:` hidden`}>${t}</div>`;n.innerHTML=`
        <div class="admin adm">
            <nav class="adm-pestanas" role="tablist" aria-label="${e(`admin.secciones`)}">
                ${P(`resumen`,e(`admin.resumen`))}${P(`personas`,e(`admin.personas`))}${P(`soporte`,e(`admin.soporte`),k.length)}${P(`pagos`,e(`admin.pagos`),h.length)}${P(`sitio`,e(`admin.sitio`))}${P(`supabase`,`Supabase`)}${P(`ia`,e(`admin.pepiIa`))}${P(`funciones`,e(`admin.islaYEspacio`))}${P(`sistema`,e(`admin.sistema`))}
            </nav>

            ${F(`resumen`,`
                <section class="adm-nuevos" id="admin-nuevos" hidden></section>
                <div class="adm-cifras">${le}</div>
                ${j.length?Y(e(`admin.paraAtender`),`<ul class="adm-lista">${j.join(``)}</ul>`,Z(j.length)):``}
                <section class="adm-sec">${O(`graf-activos`,e(`admin.activosPorDia`),e(`admin.activosPorDiaAyuda`))}</section>
                <section class="adm-sec" data-supabase-corto></section>
                <section class="adm-sec" id="admin-conectados">${Je(p)}</section>
                ${Y(e(`admin.losQueMas`),Ye(f.top.slice(0,5)),`<button type="button" class="btn-link" data-ver-todos>${e(`admin.verTodos`)}</button>`)}
            `)}

            ${F(`personas`,`
                <form class="adm-buscar" id="admin-buscar">
                    ${u(`search`)}<input type="search" id="admin-buscar-texto" placeholder="${e(`admin.buscarPersona`)}" autocomplete="off" maxlength="20" aria-label="${e(`admin.buscarPersona`)}">
                    <button type="submit" class="btn btn-secundario btn-chico">${e(`admin.verFicha`)}</button>
                </form>
                ${Y(e(`admin.losQueMasMes`),Ye(f.top),`<button type="button" class="btn-link" data-ver-todos>${e(`admin.verTodos`)}</button>`)}
                <section class="adm-sec adm-grafs">
                    ${O(`graf-tiempo`,e(`admin.tiempoPorDia`),e(`admin.tiempoPorDiaAyuda`))}
                    ${O(`graf-nuevos`,e(`admin.nuevasPorDia`),e(`admin.nuevasPorDiaAyuda`))}
                    ${O(`graf-uso`,e(`admin.notasYMensajes`),e(`admin.notasYMensajesAyuda`))}
                    ${O(`graf-creado`,e(`admin.creadoPorDia`),e(`admin.creadoPorDiaAyuda`))}
                </section>
            `)}

            ${F(`soporte`,Y(e(`admin.consultas`),m.length?`<ul class="adm-lista" id="admin-soporte">${m.map(de).join(``)}</ul>`:X(e(`admin.sinConsultas`)),Z(t(`admin.sinResponderN`,f.consultas_abiertas))))}

            ${F(`pagos`,`
                ${Y(e(`admin.regalos`),h.length?`${X(e(`admin.regalosAyuda`))}<ul class="adm-lista">${h.map(fe).join(``)}</ul>`:X(e(`admin.sinRegalos`)),h.length?Z(h.length):``)}
                ${Y(e(`admin.compras`),f.compras.length?`<ul class="adm-lista">${f.compras.map(ue).join(``)}</ul>`:X(e(`admin.sinCompras`)))}
                ${f.interesados.length?Y(e(`admin.interesadosTitulo`),`<ul class="adm-lista en-columnas">${f.interesados.map(e=>`<li><button type="button" class="adm-fila" data-usuario-id="${e.usuario_id}"><span class="adm-fila-texto"><b>@${c(e.usuario)}</b><small>${l(e.creado_en)}</small></span></button></li>`).join(``)}</ul>`,Z(f.interesados.length)):``}
            `)}

            ${F(`sitio`,y?Ke(y,O):X(e(`admin.sitioNoCargo`)))}

            ${F(`supabase`,``)}

            ${F(`ia`,g?`
                ${Y(e(`admin.iaHoy`),`
                    ${He(e(`admin.iaPedidos`),g.ia_hoy,g.ia_cupo,G,t(`admin.personasHoy`,g.ia_personas_hoy))}
                    ${g.voz_cupo?He(e(`admin.iaVoz`),g.voz_hoy??0,g.voz_cupo,G,t(`admin.personasHoy`,g.voz_personas_hoy??0)):``}
                    ${X(e(`admin.iaAyuda`))}`)}
                <section class="adm-sec">${O(`graf-ia`,e(`admin.iaPorDia`),e(`admin.iaPorDiaAyuda`))}</section>
                ${Y(e(`admin.iaQuienes`),g.ia_quienes.length?`<ul class="adm-lista en-columnas">${g.ia_quienes.map(t=>qe(t,e(`admin.iaDeCadaUno`,{hoy:t.hoy,semana:t.semana}))).join(``)}</ul>`:X(e(`admin.iaNadie`)))}
            `:X(e(`admin.iaNoCargo`)))}

            ${F(`funciones`,v?`
                <section class="adm-sec">
                    ${O(`graf-isla`,e(`admin.isla`),e(`admin.islaAyuda`),`
                        <div class="adm-cifras">
                            ${Q(e(`admin.islaPrendida`),G(v.isla.personas_30d),`${e(`admin.semanaYHoy`,{semana:v.isla.personas_7d,hoy:v.isla.personas_hoy})} · ${N(v.isla.personas_30d)}`)}
                            ${Q(e(`admin.islaGuardaron`),G(v.isla_guardar.personas_30d),t(`admin.vecesMes`,v.isla_guardar.veces_30d))}
                            ${Q(e(`admin.islaTocaron`),G(v.isla_accion.personas_30d),t(`admin.vecesMes`,v.isla_accion.veces_30d))}
                        </div>`)}
                </section>
                <section class="adm-sec">
                    ${O(`graf-espacio`,e(`admin.espacio`),e(`admin.espacioAyuda`),`
                        <div class="adm-cifras">
                            ${Q(e(`admin.espacioEntraron`),G(v.espacio.personas_30d),N(v.espacio.personas_30d))}
                            ${Q(e(`admin.estaSemana`),G(v.espacio.personas_7d),e(`admin.nHoy`,{n:v.espacio.personas_hoy}))}
                            ${Q(e(`admin.espacioVeces`),G(v.espacio.veces_30d),v.espacio.personas_30d?e(`admin.porPersona`,{n:(v.espacio.veces_30d/v.espacio.personas_30d).toLocaleString(r(),{maximumFractionDigits:1})}):``)}
                        </div>`)}
                </section>
            `:X(e(`admin.funcionesNoCargo`)))}

            ${F(`sistema`,`
                ${Oe()}
                ${a.admin?.length?Y(e(`admin.novedades`,{version:c(a.version)}),`<ul class="adm-novedades">${a.admin.map(e=>`<li>${c(e)}</li>`).join(``)}</ul>`):``}
            `)}
        </div>
    `,ke(n);let I=new Map,ge=e=>{I.get(e)?.();let t=n.querySelector(`#${e}`);t&&I.set(e,xe(t,{series:D[e].series,etiquetas:D[e].dias,tipo:D[e].tipo}))};Object.keys(D).forEach(ge);let L=null,R=!0,ye=()=>{let r=d(`[data-supabase-corto]`,n),i=d(`[data-panel-admin="supabase"]`,n);if(!r||!i)return;let a=L?.plan??re(),o=!!L?.mes.dias,s=ne(a,{base:g?.db_bytes,archivos:g?.archivos_bytes,personas:f.activos_30d,salida:o?L.mes.salida:null,cache:o?L.mes.cache:null,funciones:o?L.mes.funciones:null}).map(t=>He(e(Xe[t.cosa].nombre),t.valor,t.tope,Xe[t.cosa].formato,e(Xe[t.cosa].ayuda))),p=e(a===`free`?`admin.planGratis`:`admin.planPro`);if(r.innerHTML=`
            <header class="adm-sec-cab"><h3>Supabase</h3>${Z(p)}<button type="button" class="btn-link" data-pestana-ir="supabase">${e(`admin.verTodo`)}</button></header>
            ${s.slice(0,3).join(``)}`,i.innerHTML=`
            <section class="adm-sec">
                <header class="adm-sec-cab">
                    <h3 class="adm-plan">${p}</h3><span class="admin-contador">${R?e(`admin.leyendo`):L?e(`admin.leidoHace`,{cuando:l(L.leido)}):e(`admin.sinConectar`)}</span>
                    ${L?`<button type="button" class="btn-link" data-releer ${R?`disabled`:``}>${e(`admin.actualizar`)}</button>`:``}
                    <button type="button" class="btn-link" data-pagina-supabase>${e(`admin.verEnSupabase`)}</button>
                </header>
                ${X(e(a===`free`?`admin.planGratisAyuda`:`admin.planProAyuda`))}
                ${s.join(``)}
                ${!R&&!L?`<div class="adm-falta">${u(`link_off`)}<span><b>${e(`admin.faltaConectar`)}</b><small>${e(`admin.faltaConectarAyuda`)}</small></span></div>`:``}
            </section>
            ${o?`
                <section class="adm-sec">${O(`graf-salida`,e(`admin.salidaPorDia`),e(`admin.salidaPorDiaAyuda`))}</section>
                ${Y(e(`admin.queSeBaja`),Ue(L.porCarpeta)||X(e(`admin.nadaBajado`)),Z(t(`admin.ultimosDias`,L.mes.dias)))}
            `:``}
            ${g?Y(e(`admin.queOcupa`),Ue(g.archivos_por_carpeta),Z(q(g.archivos_bytes))):``}
            ${L?.fallas.length?`<details class="adm-fallas"><summary>${e(`admin.partesSinLeer`)}</summary><ul>${L.fallas.map(e=>`<li>${c(e)}</li>`).join(``)}</ul></details>`:``}`,o){let t=L.dias.filter(e=>e.pedidos>0),n=e=>Math.round(e/1024**2);D[`graf-salida`]={dias:t.map(e=>K(e.hasta)),tipo:t.length>1?`linea`:`barras`,series:[{nombre:e(`admin.gArchivos`),color:x,valores:t.map(e=>n(e.archivos))},{nombre:e(`admin.gBase`),color:S,valores:t.map(e=>n(e.api??0))},{nombre:e(`admin.gCache`),color:C,valores:t.map(e=>n(e.cache))}]},ge(`graf-salida`)}},z=async(e=!1)=>{R=!0,ye(),L=await se(e).catch(()=>null)??L,R=!1,!i.signal.aborted&&n.querySelector(`.adm`)&&ye()};z();let B=e=>{n.querySelectorAll(`[data-pestana]`).forEach(t=>t.setAttribute(`aria-selected`,String(t.dataset.pestana===e))),n.querySelectorAll(`[data-panel-admin]`).forEach(t=>t.hidden=t.dataset.panelAdmin!==e),n.querySelector(`[data-pestana="${e}"]`)?.scrollIntoView({block:`nearest`,inline:`nearest`})};d(`#admin-buscar`,n).addEventListener(`submit`,async t=>{t.preventDefault();let r=d(`#admin-buscar-texto`,n).value.trim().replace(/^@/,``).toLowerCase();if(!r)return;let i=await Ee(r);i?U(i):b(e(`admin.nadieConUsuario`,{usuario:r}),`error`)}),n.addEventListener(`keydown`,e=>{let t=e.target.closest(`tr[data-usuario-id]`);t&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),U(t.dataset.usuarioId))},{signal:i.signal}),n.addEventListener(`click`,async t=>{let r=t.target,i=r.closest(`[data-tabla]`);if(i){let t=i.dataset.tabla,r=d(`#${t}-tabla`,n);r.hidden=!r.hidden,r.hidden||(r.innerHTML=Se(D[t].dias,D[t].series)),i.textContent=e(r.hidden?`admin.verTabla`:`admin.ocultarTabla`);return}let a=r.closest(`[data-entregar]`);if(a){let t=h.find(e=>e.id===a.dataset.entregar);if(!t||!await _(e(`admin.entregarPregunta`,{usuario:t.para.usuario}),e(`admin.entregar`)))return;a.disabled=!0;try{await me(t.id),a.textContent=e(`admin.entregado`),b(e(`admin.yaEsPremium`,{usuario:t.para.usuario}))}catch(t){a.disabled=!1,b(t instanceof Error?t.message:e(`admin.noSePudoEntregar`),`error`)}return}if(r.closest(`[data-ver-todos]`))return void Qe();if(r.closest(`[data-releer]`))return void z(!0);if(r.closest(`[data-pagina-supabase]`))return void o(L?.pagina??`https://supabase.com/dashboard/org/_/usage`);let s=r.closest(`[data-pestana], [data-pestana-ir]`);if(s)return B(s.dataset.pestana??s.dataset.pestanaIr);let c=r.closest(`[data-abrir-consulta]`);if(c)return n.querySelector(`#admin-soporte [data-consulta="${c.dataset.abrirConsulta}"]`)?.click();let l=r.closest(`[data-usuario-id]`);if(l)return U(l.dataset.usuarioId);let u=r.closest(`[data-consulta]`),f=u&&m.find(e=>e.id===u.dataset.consulta);f&&$(f,e=>{f.estado=e;let t=u.querySelector(`.admin-estado`);t&&(t.className=`admin-estado admin-estado-${e}`,t.textContent=Re(e))},()=>{m.splice(m.indexOf(f),1),u.closest(`li`)?.remove()})},{signal:i.signal});let be=Ie(d(`#admin-nuevos`,n)),V=0,Ce=ee(async()=>{let e=++V,t=await ze(),r=n.querySelector(`#admin-conectados`);r&&e===V&&(r.innerHTML=Je(t))}),we=window.setInterval(()=>{let e=++V;ze().then(t=>{let r=n.querySelector(`#admin-conectados`);r&&e===V&&(r.innerHTML=Je(t))})},6e4);return()=>{i.abort(),I.forEach(e=>e()),be(),Ce(),window.clearInterval(we),oe()}},Qe=async()=>{let e;try{e=await ge()}catch(e){return b(e instanceof Error?e.message:`No se pudo cargar la lista de usuarios.`,`error`)}let t=document.createElement(`dialog`);t.className=`dialogo admin-todos`,t.innerHTML=`
        <div class="dialogo-cuerpo">
            <header class="admin-todos-cab">
                <h3 class="dialogo-titulo">Uso de los últimos 30 días</h3>
                <button type="button" class="btn-icono" data-cerrar aria-label="Cerrar">${u(`close`)}</button>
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
        </div>`,document.body.appendChild(t);let n=d(`[data-filtro]`,t),r=d(`[data-solo-activos]`,t),i=()=>{let i=n.value.trim().replace(/^@/,``).toLowerCase(),a=e.filter(e=>(!i||e.usuario.toLowerCase().includes(i))&&(!r.checked||e.dias>0||e.notas>0||e.mensajes>0));d(`[data-cuenta]`,t).textContent=`${a.length} de ${e.length} usuarios. Tocá uno para ver su ficha.`,d(`[data-filas]`,t).innerHTML=a.map((e,t)=>`
            <tr class="admin-fila" data-usuario-id="${e.id}" tabindex="0"><td>${t+1}</td><td>@${c(e.usuario)} ${e.premium?u(`workspace_premium`,`admin-premium`):``}</td><td title="${M(e.segundos??0)}">${M(e.segundos??0,!0)}</td><td>${e.dias}</td><td>${e.notas}</td><td>${e.mensajes}</td><td>${l(e.creado_en)}</td><td>${e.ultima_conexion?l(e.ultima_conexion):`—`}</td></tr>`).join(``)||`<tr><td colspan="8" class="admin-ayuda">No hay nadie con ese nombre.</td></tr>`};i(),n.addEventListener(`input`,i),r.addEventListener(`change`,i);let a=()=>g(t);t.addEventListener(`click`,e=>{let n=e.target;if(n===t||n.closest(`[data-cerrar]`))return a();let r=n.closest(`[data-usuario-id]`);r&&U(r.dataset.usuarioId)}),t.addEventListener(`keydown`,e=>{let t=e.target.closest(`[data-usuario-id]`);t&&e.key===`Enter`&&U(t.dataset.usuarioId)}),t.addEventListener(`cancel`,e=>{e.preventDefault(),a()}),t.showModal(),n.focus()},$=async(e,t,n)=>{let r=document.createElement(`dialog`);r.className=`dialogo dialogo-chat dialogo-ayuda`,document.body.appendChild(r);let i=await T(e.id);r.innerHTML=`
        <div class="chat">
            <header class="chat-encabezado">
                <button type="button" class="btn-icono" data-cerrar aria-label="Volver">${u(`arrow_back`)}</button>
                <div class="chat-quien">
                    <p class="chat-nombre">@${c(e.usuario??`?`)}</p>
                    <p class="chat-estado">${c(e.tema)} · ${c(Object.entries(e.info).filter(([e])=>e!==`errores`).map(([,e])=>e).join(` · `))}</p>
                </div>
                <button type="button" class="btn-icono" data-ver-ficha aria-label="Ver su ficha" title="Ver su ficha">${u(`person`)}</button>
                <button type="button" class="btn btn-fantasma btn-chico" data-resolver>${u(`task_alt`)} Resuelta</button>
                <button type="button" class="btn-icono" data-borrar-consulta aria-label="Borrar la consulta" title="Borrar la consulta">${u(`delete`)}</button>
            </header>
            <div class="chat-mensajes" id="admin-mensajes">
                ${e.info.errores?`<div class="ayuda-informe"><details open><summary>Informe de errores</summary><pre>${c(String(e.info.errores))}</pre></details></div>`:``}
                ${i.map(e=>`
                    <div class="mensaje admin-mensaje ${e.deSoporte?`mensaje-mio`:`mensaje-suyo`}" data-mensaje="${e.id}">
                        <p class="mensaje-texto">${c(e.texto)}</p>
                        <span class="mensaje-hora">${l(e.creadoEn)}</span>
                        <button type="button" class="admin-borrar-mensaje" data-borrar-mensaje aria-label="Borrar este mensaje" title="Borrar este mensaje">${u(`delete`)}</button>
                    </div>
                `).join(``)}
            </div>
            <form class="chat-redactar" id="admin-form">
                <textarea id="admin-texto" rows="1" placeholder="Responder como soporte..." maxlength="4000"></textarea>
                <button type="submit" class="btn-enviar" aria-label="Enviar">${u(`send`)}</button>
            </form>
        </div>
    `;let a=d(`#admin-mensajes`,r),o=d(`#admin-texto`,r),s=()=>g(r);r.addEventListener(`click`,async i=>{let a=i.target;if(a===r||a.closest(`[data-cerrar]`))return s();if(a.closest(`[data-ver-ficha]`))return U(e.usuarioId);if(a.closest(`[data-borrar-consulta]`)){if(!await _(`¿Borrar la consulta «${e.tema}» de @${e.usuario??`?`}? Se van todos sus mensajes, también para esa persona.`,`Borrar`,!0))return;try{await E(e.id),n?.(),b(`Listo, borré la consulta.`),s()}catch(e){b(e instanceof Error?e.message:`No se pudo borrar la consulta.`,`error`)}return}let o=a.closest(`[data-borrar-mensaje]`)?.closest(`[data-mensaje]`);if(o){if(!await _(`¿Borrar este mensaje? Deja de verse también para esa persona.`,`Borrar`,!0))return;try{await D(o.dataset.mensaje),o.remove(),b(`Listo, borré el mensaje.`)}catch(e){b(e instanceof Error?e.message:`No se pudo borrar el mensaje.`,`error`)}return}let c=a.closest(`[data-resolver]`);if(c&&!c.disabled){c.disabled=!0;try{await w(e.id),c.classList.add(`is-hecho`),c.innerHTML=`${u(`check_circle`)} Resuelta`,t?.(`cerrado`),b(`Consulta marcada como resuelta.`),window.setTimeout(s,700)}catch{c.disabled=!1,b(`No se pudo marcar como resuelta. Probá de nuevo.`,`error`)}}}),r.addEventListener(`cancel`,e=>{e.preventDefault(),s()}),d(`#admin-form`,r).addEventListener(`submit`,async t=>{t.preventDefault();let n=o.value.trim();if(n){o.value=``;try{await C(e.id,n),a.insertAdjacentHTML(`beforeend`,`<div class="mensaje mensaje-mio"><p class="mensaje-texto">${c(n)}</p><span class="mensaje-hora">recién</span></div>`),a.scrollTop=a.scrollHeight}catch(e){b(e instanceof Error?e.message:`No se pudo responder.`,`error`)}}}),r.showModal(),a.scrollTop=a.scrollHeight,o.focus()};export{$ as abrirConsultaAdmin,Ze as montarAdmin};