import{c as e,l as t,m as n,o as r,p as i}from"./idioma-DzsBqVSN.js";import{A as a,n as o}from"./escritorio-yyo4wmmY.js";import{i as s}from"./supabase-DRClEBgc.js";import{a as c,c as l,o as u,s as d,t as f}from"./util-Bru5SS1H.js";import{a as p,n as m,t as h}from"./interruptores-BrVGMG0k.js";import{_ as g,c as _,i as v,l as y,m as b,p as ee,t as x}from"./avisos-CF8G-0Pb.js";import{t as S}from"./patron-DeDiY0Vm.js";import{t as C}from"./patronPin-B73Zul0w.js";import{a as te,c as ne,i as w,l as T,n as E,r as D}from"./soporte-2nWXV_Le.js";import{A as re,C as O,D as ie,E as k,O as ae,S as oe,_ as se,a as ce,b as le,c as A,d as ue,f as j,g as M,h as de,k as fe,l as pe,o as me,p as N,r as he,t as ge,u as P,v as _e,w as F,x as I,y as ve}from"./regalos-CJ6eScR1.js";var ye=(e,t)=>new Promise(n=>{let r=!t.tienePin;e.innerHTML=`
            <form class="admin-pin" novalidate>
                <span class="admin-pin-icono">${l(`admin_panel_settings`)}</span>
                <h3>${r?`Creá tu PIN de admin`:`PIN de admin`}</h3>
                <p class="admin-ayuda">${r?`Para entrar al panel (y dar Premium) vas a necesitar este PIN, aunque alguien tenga tu sesión. Mínimo 6 caracteres. Guardalo bien.`:`Ingresá tu PIN para ver el panel. Se vuelve a cerrar solo a los 10 minutos o al salir.`}</p>
                <input type="password" class="campo-simple" id="admin-pin" placeholder="PIN de admin" autocomplete="off" maxlength="64">
                ${r?`<input type="password" class="campo-simple" id="admin-pin-2" placeholder="Repetí el PIN" autocomplete="off" maxlength="64">`:``}
                <p class="form-error" id="admin-pin-error" role="alert">${t.bloqueadoHasta?c(k(`bloqueado`)):``}</p>
                <button type="submit" class="btn btn-primario">${l(`lock_open`)} ${r?`Crear PIN`:`Entrar`}</button>
            </form>
        `;let i=f(`#admin-pin`,e),a=e.querySelector(`#admin-pin-2`),o=f(`#admin-pin-error`,e),s=f(`form`,e),u=C({id:`admin`,cuerpo:s,despuesDe:f(`button[type=submit]`,e),quedan:`.admin-pin-icono, h3`,campo:i,error:o,probar:async e=>{if(r)return!1;let t=await pe(e).catch(e=>Promise.reject(new S(e instanceof Error?e.message:`No se pudo comprobar el PIN.`)));if(t!==`ok`&&t!==`incorrecto`)throw new S(k(t));return t===`ok`},alAbrir:()=>n(!0)});u.muestra||i.focus(),f(`form`,e).addEventListener(`submit`,async t=>{if(t.preventDefault(),o.textContent=``,a&&i.value!==a.value)return o.textContent=`Los PIN no coinciden.`;let s=e.querySelector(`button[type=submit]`);s.disabled=!0;try{let e=r?await A(i.value):await pe(i.value);if(e===`ok`)return await u.alAcertar(i.value),n(!0);o.textContent=k(e),i.value=``,a&&(a.value=``),i.focus()}catch(e){o.textContent=e instanceof Error?e.message:`No se pudo comprobar el PIN.`}s.disabled=!1})});F(e=>new Promise(t=>{let n=document.createElement(`dialog`);n.className=`dialogo dialogo-pin`,document.body.appendChild(n),n.innerHTML=`
            <form class="dialogo-cuerpo" novalidate>
                <div class="pin-icono">${l(`admin_panel_settings`)}</div>
                <h3 class="dialogo-titulo">PIN de admin</h3>
                <p class="pin-ayuda">${c(e)}</p>
                <input type="password" class="campo-simple" id="pin-confirmar" placeholder="PIN de admin" autocomplete="off" maxlength="64">
                <p class="form-error" id="pin-confirmar-error" role="alert"></p>
                <div class="dialogo-botones">
                    <button type="button" class="btn btn-fantasma" data-cancelar>Cancelar</button>
                    <button type="submit" class="btn btn-primario">${l(`check`)} Confirmar</button>
                </div>
            </form>
        `;let r=!1,i=e=>{r||(r=!0,_(n),t(e))};n.addEventListener(`cancel`,e=>{e.preventDefault(),i(null)}),n.addEventListener(`click`,e=>{let t=e.target;(t===n||t.closest(`[data-cancelar]`))&&i(null)}),f(`form`,n).addEventListener(`submit`,e=>{e.preventDefault();let t=f(`#pin-confirmar`,n).value;t&&i(t)});let a=``,o=f(`#pin-confirmar`,n),s=C({id:`admin`,cuerpo:f(`.dialogo-cuerpo`,n),despuesDe:f(`.dialogo-botones`,n),quedan:`.pin-icono, .dialogo-titulo, .pin-ayuda`,campo:o,error:f(`#pin-confirmar-error`,n),probar:async e=>!!(a=e),alAbrir:()=>i(a),soloAbrir:!0});n.showModal(),s.muestra||o.focus()}));var L=`#9085e9`,R=[`#3987e5`,`#d95926`,`#199e70`],z=180,B=(e,t)=>e.style.display=t?``:`none`,V={arriba:12,abajo:22,izquierda:30,derecha:10},be=e=>{if(e<=4)return 4;let t=10**Math.floor(Math.log10(e));return[1,2,2.5,5,10].map(e=>e*t).find(t=>t>=e)??e},xe=(e,t)=>{let{series:n,etiquetas:r,tipo:i}=t,a=t.alto??z;e.classList.add(`grafico`);let o=()=>{let t=Math.max(240,e.clientWidth),o=be(Math.max(1,...n.flatMap(e=>e.valores))),s=r.length,l=t-V.izquierda-V.derecha,u=a-V.arriba-V.abajo,d=e=>V.izquierda+(i===`barras`?(e+.5)*(l/s):s===1?l/2:e*l/(s-1)),f=e=>V.arriba+u-e/o*u,p=[0,.5,1].map(e=>{let n=Math.round(o*e);return`
                <line x1="${V.izquierda}" x2="${t-V.derecha}" y1="${f(n)}" y2="${f(n)}" class="grafico-grilla"/>
                <text x="${V.izquierda-6}" y="${f(n)+3.5}" class="grafico-eje" text-anchor="end">${n}</text>
            `}).join(``),m=[0,Math.floor((s-1)/2),s-1].filter((e,t,n)=>n.indexOf(e)===t).map(e=>`<text x="${d(e)}" y="${a-6}" class="grafico-eje" text-anchor="${e===0?`start`:e===s-1?`end`:`middle`}">${c(r[e])}</text>`).join(``),h=``;if(i===`barras`){let e=n[0],t=Math.max(2,l/s-2);h=e.valores.map((n,r)=>{if(!n)return``;let i=Math.max(2,f(0)-f(n)),a=Math.min(4,t/2,i),[o,s,c,l]=[d(r)-t/2,f(0)-i,d(r)+t/2,f(0)];return`<path d="M${o},${l} V${s+a} Q${o},${s} ${o+a},${s} H${c-a} Q${c},${s} ${c},${s+a} V${l} Z" fill="${e.color}"/>`}).join(``)}else h=n.map(e=>{let t=e.valores.map((e,t)=>`${d(t)},${f(e)}`).join(` `);return`${n.length===1?`<polygon points="${d(0)},${f(0)} ${t} ${d(s-1)},${f(0)}" fill="${e.color}" opacity="0.12"/>`:``}<polyline points="${t}" fill="none" stroke="${e.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`}).join(``);e.innerHTML=`
            ${n.length>1?`<div class="grafico-leyenda">${n.map(e=>`<span><i style="background:${e.color}"></i>${c(e.nombre)}</span>`).join(``)}</div>`:``}
            <svg viewBox="0 0 ${t} ${a}" width="100%" height="${a}" preserveAspectRatio="none" role="img" aria-label="${c(n.map(e=>e.nombre).join(` y `))}">
                ${p}
                ${h}
                <line class="grafico-guia" y1="${V.arriba}" y2="${f(0)}" x1="0" x2="0" style="display:none"/>
                ${n.map((e,t)=>`<circle class="grafico-punto" data-serie="${t}" r="4.5" fill="${e.color}" style="display:none"/>`).join(``)}
                ${m}
            </svg>
            <div class="grafico-tooltip" hidden></div>
        `;let g=e.querySelector(`svg`),_=g.querySelector(`.grafico-guia`),v=e.querySelector(`.grafico-tooltip`);g.addEventListener(`pointermove`,e=>{let a=g.getBoundingClientRect(),o=(e.clientX-a.left)/a.width*t,u=i===`barras`?Math.floor((o-V.izquierda)/l*s):Math.round((o-V.izquierda)/l*(s-1));u=Math.max(0,Math.min(s-1,u)),B(_,i!==`barras`),_.setAttribute(`x1`,String(d(u))),_.setAttribute(`x2`,String(d(u))),g.querySelectorAll(`.grafico-punto`).forEach(e=>{let t=n[Number(e.dataset.serie)];B(e,i!==`barras`),e.setAttribute(`cx`,String(d(u))),e.setAttribute(`cy`,String(f(t.valores[u])))}),v.hidden=!1,v.innerHTML=`<strong>${c(r[u])}</strong>${n.map(e=>`<span><i style="background:${e.color}"></i>${c(e.nombre)}: <b>${e.valores[u]}</b></span>`).join(``)}`;let p=d(u)/t*a.width;v.style.left=`${Math.min(Math.max(p,70),a.width-70)}px`}),g.addEventListener(`pointerleave`,()=>{v.hidden=!0,B(_,!1),g.querySelectorAll(`.grafico-punto`).forEach(e=>B(e,!1))})};o();let s=e.clientWidth,l=0,u=new ResizeObserver(()=>{cancelAnimationFrame(l),l=requestAnimationFrame(()=>{Math.abs(e.clientWidth-s)<24||(s=e.clientWidth,o())})});return u.observe(e),()=>{cancelAnimationFrame(l),u.disconnect()}},H=(t,n)=>`
    <table class="grafico-tabla">
        <thead><tr><th>${e(`graficos.dia`)}</th>${n.map(e=>`<th>${c(e.nombre)}</th>`).join(``)}</tr></thead>
        <tbody>${t.map((e,t)=>`<tr><td>${c(e)}</td>${n.map(e=>`<td>${e.valores[t]}</td>`).join(``)}</tr>`).join(``)}</tbody>
    </table>
`,Se={abierto:`Sin responder`,respondido:`Respondida`,cerrado:`Resuelta`},Ce={email:`Mail y contraseña`,google:`Google`,discord:`Discord`,github:`GitHub`},we=e=>new Date(e).toLocaleDateString(r(),{day:`numeric`,month:`long`,year:`numeric`}),U=e=>new Date(`${e}T12:00:00`).toLocaleDateString(r(),{day:`numeric`,month:`short`}),Te=async e=>{if(!s)return null;let{data:t}=await s.from(`perfiles`).select(`id`).eq(`usuario`,e).maybeSingle();return t?.id??null},W=(e,t,n=``)=>`
    <div class="ficha-dato">
        <span>${e}</span>
        <strong>${t}</strong>
        ${n?`<small>${n}</small>`:``}
    </div>
`,Ee=n=>{if(!n)return`<p class="admin-ayuda">${e(`admin.espaciosNoCargo`)}</p>`;let r=n.de_otros?`<p class="admin-ayuda">${t(`admin.espaciosDeOtros`,n.de_otros)}</p>`:``;return n.creados?`
        <ul class="admin-lista">${n.espacios.map(n=>`
            <li>
                <span>${e(`admin.espacioNumero`,{n:n.numero})}<br><small>${e(`admin.espacioCreado`,{fecha:U(n.creado_en.slice(0,10))})}${n.ultimo_cambio?` · ${e(`admin.espacioCambio`,{cuando:u(n.ultimo_cambio)})}`:``}</small></span>
                <strong>${t(`admin.espacioCosas`,n.cosas)}${n.invitados?` · ${t(`admin.espacioInvitados`,n.invitados)}`:``}</strong>
            </li>`).join(``)}</ul>
        ${r}
        <p class="admin-ayuda">${e(`admin.espaciosPrivados`)}</p>`:`<p class="admin-ayuda">${e(`admin.espaciosNinguno`)}</p>${r}`},G=async t=>{let n=document.createElement(`dialog`);n.className=`dialogo dialogo-ficha`,n.innerHTML=`<div class="vacio">${l(`sync`,`girando`)}<p>Cargando...</p></div>`,document.body.appendChild(n),n.showModal();let i=()=>{},a=()=>{i(),_(n)};n.addEventListener(`cancel`,e=>{e.preventDefault(),a()}),n.addEventListener(`click`,e=>{e.target===n&&a()});let o,s,d,p=async()=>{[o,s,d]=await Promise.all([M(t),me().then(e=>e.get(t)),de(t)])};try{await p()}catch(e){x(e instanceof Error?e.message:`No se pudo cargar el usuario.`,`error`),a();return}let m=()=>{i();let t=b().includes(o.id)||s!==void 0,a=s&&s!==`en-linea`?` · ${{ausente:`Ausente`,"no-molestar":`No molestar`,invisible:`Invisible`}[s]}`:``,p=t?`<span class="ficha-en-linea">En línea ahora${a}</span>`:o.ultimo_dia?`Usó Teire ${o.ultimo_dia===N()?`hoy`:`el ${U(o.ultimo_dia)}`}`:`Todavía no hay registro de uso`;n.innerHTML=`
            <div class="ficha">
                <header class="ficha-encabezado">
                    <button type="button" class="btn-icono" data-cerrar aria-label="Cerrar">${l(`arrow_back`)}</button>
                    <span>Ficha de usuario</span>
                    <button type="button" class="btn-icono ficha-actualizar" data-actualizar aria-label="${e(`admin.actualizar`)}" title="${e(`admin.actualizar`)}">${l(`sync`)}</button>
                </header>
                <div class="ficha-cuerpo">
                    <section class="ficha-quien">
                        ${y({id:o.id,usuario:o.usuario,avatarV:o.avatar_v,premium:o.premium},`avatar-grande`,t,s)}
                        <div class="ficha-nombre">
                            <h2>@${c(o.usuario)}</h2>
                            <p>${c(o.email??`sin mail`)}</p>
                            <p class="ficha-insignias">
                                ${o.premium?`<span class="ficha-insignia ficha-premium">${l(`workspace_premium`)} Premium</span>`:``}
                                ${o.admin?`<span class="ficha-insignia">${l(`admin_panel_settings`)} Admin</span>`:``}
                                ${o.interes_premium&&!o.premium?`<span class="ficha-insignia">${l(`star`)} Le interesa Premium</span>`:``}
                            </p>
                            <p class="ficha-detalle">${p} · Se unió el ${we(o.creado_en)} · Entra con ${c(Ce[o.proveedor]??o.proveedor)}</p>
                        </div>
                    </section>

                    <div class="ficha-acciones">
                        <button type="button" class="btn btn-primario btn-chico" data-escribir>${l(`chat`)} Escribirle</button>
                        <button type="button" class="btn btn-secundario btn-chico" data-premium>${l(`workspace_premium`)} ${o.premium?`Sacar Premium`:`Dar Premium`}</button>
                    </div>
                    <form class="ficha-escribir" data-form hidden>
                        <input type="text" data-tema maxlength="80" placeholder="Asunto (ej: Sobre Teire Premium)" value="${o.interes_premium&&!o.premium?`Sobre Teire Premium`:`Mensaje de Teire`}">
                        <textarea data-texto rows="3" maxlength="4000" placeholder="Escribile... Le llega a su sección de Ayuda y te puede responder."></textarea>
                        <div class="dialogo-botones">
                            <button type="button" class="btn btn-fantasma btn-chico" data-cancelar>Cancelar</button>
                            <button type="submit" class="btn btn-primario btn-chico">${l(`send`)} Mandar</button>
                        </div>
                    </form>

                    <h3 class="ficha-titulo">Tiempo usando Teire</h3>
                    <div class="ficha-datos">
                        ${W(`Hoy`,j(o.segundos_hoy))}
                        ${W(`Últimos 7 días`,j(o.segundos_7d))}
                        ${W(`Últimos 30 días`,j(o.segundos_30d),`${o.dias_30d} ${o.dias_30d===1?`día activo`:`días activos`}`)}
                        ${W(`Desde siempre`,j(o.segundos_total),`${o.dias_total} ${o.dias_total===1?`dia`:`dias`} en total`)}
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
                        ${W(`Notas`,String(o.notas),`+${o.notas_30d} en el mes`)}
                        ${W(`Listas`,String(o.listas??0))}
                        ${W(`Pizarrones`,String(o.pizarrones??0))}
                        ${W(`Notas compartidas`,String(o.compartidas))}
                        ${W(`Mensajes del mes`,String(o.mensajes_30d))}
                        ${W(`Amigos`,String(o.amigos),`${o.grupos} ${o.grupos===1?`grupo`:`grupos`}`)}
                    </div>

                    <h3 class="ficha-titulo">${e(`admin.espaciosTitulo`)}${d?.creados?` · ${d.creados}`:``}</h3>
                    ${Ee(d)}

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
                                    <span class="admin-estado admin-estado-${e.estado}">${Se[e.estado]}</span>
                                    <span class="admin-consulta-texto"><strong>${c(e.tema)}</strong><small>${u(e.actualizado_en)}</small></span>
                                    ${l(`chevron_right`)}
                                </button>
                            </li>
                        `).join(``)}</ul>`:`<p class="admin-ayuda">No escribió nunca a soporte.</p>`}

                    ${o.compras.length?`<h3 class="ficha-titulo">Compras</h3>
                           <ul class="admin-lista">${o.compras.map(e=>`<li><span>${c(e.producto)}</span><strong>${e.monto.toLocaleString(r())} ${c(e.moneda)}</strong><small>${u(e.creada_en)}</small></li>`).join(``)}</ul>`:``}
                </div>
            </div>
        `;let m=[{nombre:`Minutos de uso`,color:L,valores:o.por_dia.map(e=>Math.round(e.segundos/60))}],h=o.por_dia.map(e=>U(e.dia)),g=xe(f(`[data-grafico]`,n),{series:m,etiquetas:h,tipo:`barras`,alto:150}),_=[{nombre:`Notas`,color:R[0],valores:o.por_dia.map(e=>e.notas_texto??0)},{nombre:`Listas`,color:R[1],valores:o.por_dia.map(e=>e.listas??0)},{nombre:`Pizarrones`,color:R[2],valores:o.por_dia.map(e=>e.pizarrones??0)}],v=xe(f(`[data-grafico-creado]`,n),{series:_,etiquetas:h,tipo:`linea`,alto:150});i=()=>{g(),v()},f(`[data-tabla-creado]`,n).addEventListener(`click`,e=>{let t=f(`[data-tabla-creado-caja]`,n);t.hidden=!t.hidden,t.hidden||(t.innerHTML=H(h,_)),e.currentTarget.textContent=t.hidden?`Ver como tabla`:`Ocultar tabla`}),f(`[data-tabla]`,n).addEventListener(`click`,e=>{let t=f(`[data-tabla-caja]`,n);t.hidden=!t.hidden,t.hidden||(t.innerHTML=H(h,m)),e.currentTarget.textContent=t.hidden?`Ver como tabla`:`Ocultar tabla`})};m();let h=async t=>{t.disabled=!0,t.innerHTML=l(`sync`,`girando`);try{await p()}catch(n){x(n instanceof Error?n.message:e(`admin.fichaNoActualizo`),`error`),t.disabled=!1,t.innerHTML=l(`sync`);return}if(!n.isConnected)return;let r=()=>({cuerpo:f(`[data-form]`,n),tema:f(`[data-tema]`,n),texto:f(`[data-texto]`,n)}),{cuerpo:i,tema:a,texto:o}=r(),s=f(`.ficha-cuerpo`,n).scrollTop,c={cerrado:i.hidden,tema:a.value,texto:o.value};m();let u=r();u.cuerpo.hidden=c.cerrado,c.cerrado||(u.tema.value=c.tema),u.texto.value=c.texto,f(`.ficha-cuerpo`,n).scrollTop=s,x(e(`admin.fichaActualizada`))},g=e=>({id:e.id,usuarioId:o.id,usuario:o.usuario,tema:e.tema,estado:e.estado,info:{},creadoEn:e.actualizado_en,actualizadoEn:e.actualizado_en});n.addEventListener(`click`,async e=>{e.stopPropagation();let t=e.target;if(t===n||t.closest(`[data-cerrar]`))return a();let r=t.closest(`[data-actualizar]`);if(r)return void h(r);if(t.closest(`[data-escribir]`)){let e=f(`[data-form]`,n);e.hidden=!e.hidden,e.hidden||f(`[data-texto]`,n).focus();return}if(t.closest(`[data-cancelar]`)){f(`[data-form]`,n).hidden=!0;return}let i=t.closest(`[data-premium]`);if(i){let e=!o.premium,t=e?`¿Darle Teire Premium a @${o.usuario}?`:`¿Sacarle Teire Premium a @${o.usuario}?`;if(!await v(t,e?`Dar Premium`:`Sacar Premium`,!e))return;i.disabled=!0;try{await O(o.id,e),o={...o,premium:e},x(e?`@${o.usuario} ya tiene Premium ✨`:`@${o.usuario} ya no tiene Premium.`),m()}catch(e){x(e instanceof Error?e.message:`No se pudo cambiar Premium.`,`error`),i.disabled=!1}return}let s=t.closest(`[data-consulta]`),c=s&&o.consultas.find(e=>e.id===s.dataset.consulta);c&&$e(g(c),e=>{o={...o,consultas:o.consultas.map(t=>t.id===c.id?{...t,estado:e}:t)},m()},()=>{o={...o,consultas:o.consultas.filter(e=>e.id!==c.id)},m()})}),n.addEventListener(`submit`,async e=>{e.preventDefault();let t=f(`[data-tema]`,n).value.trim()||`Mensaje de Teire`,r=f(`[data-texto]`,n).value.trim();if(!r)return;let i=n.querySelector(`[data-form] [type=submit]`);i.disabled=!0;try{let e=await P(o.id,t,r);x(`Listo: le llegó a @${o.usuario} en su Ayuda.`),o={...o,consultas:[{id:e,tema:t,estado:`respondido`,actualizado_en:new Date().toISOString()},...o.consultas]},m()}catch(e){x(e instanceof Error?e.message:`No se pudo mandar.`,`error`),i.disabled=!1}})},K={ia:{nombre:`interruptores.ia`,ayuda:`interruptores.iaAyuda`},dictado:{nombre:`interruptores.dictado`,ayuda:`interruptores.dictadoAyuda`},dictado_vivo:{nombre:`interruptores.dictadoVivo`,ayuda:`interruptores.dictadoVivoAyuda`},compu:{nombre:`interruptores.compu`,ayuda:`interruptores.compuAyuda`}},De=()=>`<section class="admin-bloque admin-interruptores" id="admin-interruptores" aria-busy="true"><p class="admin-ayuda">${e(`interruptores.cargando`)}</p></section>`,Oe=async t=>{let n=t.querySelector(`#admin-interruptores`);if(!n)return;let r=async()=>{let t=await p();if(n.removeAttribute(`aria-busy`),!t){n.innerHTML=`<header class="admin-bloque-encabezado"><h3>${e(`interruptores.titulo`)}</h3></header><p class="admin-ayuda">${e(`interruptores.sinMigracion`)}</p>`;return}let r=t.estado.some(e=>e.apagado);n.classList.toggle(`hay-apagado`,r),n.innerHTML=`
            <header class="admin-bloque-encabezado"><h3>${l(`power_settings_new`)} ${e(`interruptores.titulo`)}</h3>${r?`<span class="admin-contador admin-pausa">${e(`interruptores.hayEnPausa`)}</span>`:``}</header>
            <p class="admin-ayuda">${e(`interruptores.ayuda`)}</p>
            ${[...t.estado].sort((e,t)=>h.indexOf(e.id)-h.indexOf(t.id)).map(t=>{let n=K[t.id];if(!n)return``;let r=t.por?e(`interruptores.cambiadoPor`,{quien:`@${c(t.por)}`,cuando:u(t.en)}):``;return`<label class="interruptor${t.apagado?` apagado`:``}"><span><span class="admin-interruptor-nombre">${e(n.nombre)} <b class="admin-estado">${e(t.apagado?`interruptores.enPausa`:`interruptores.anda`)}</b></span><small>${e(n.ayuda)}${r?` · ${r}`:``}</small></span><input type="checkbox" role="switch" data-interruptor="${t.id}" ${t.apagado?``:`checked`}></label>`}).join(``)}
            ${t.registro.length?`<details class="admin-interruptores-registro"><summary>${e(`interruptores.registro`)}</summary><ul>${t.registro.map(t=>`<li>${e(t.apagado?`interruptores.registroApago`:`interruptores.registroPrendio`,{quien:t.por?`@${c(t.por)}`:`?`,que:e(K[t.interruptor]?.nombre??`interruptores.ia`)})} <time>${u(t.en)}</time></li>`).join(``)}</ul></details>`:``}`};n.addEventListener(`change`,async t=>{let n=t.target.closest(`[data-interruptor]`);if(!n)return;let i=n.dataset.interruptor,a=!n.checked;if(a&&!await v(e(`interruptores.confirmarApagar`,{que:e(K[i].nombre)}),e(`interruptores.apagar`),!0))n.checked=!0;else{n.disabled=!0;try{await m(i,a),x(e(a?`interruptores.apagado`:`interruptores.prendido`,{que:e(K[i].nombre)}))}catch{n.checked=!a,x(e(`interruptores.noSePudo`),`error`)}await r()}}),await r()},ke=20,Ae=6e4,je=`teire:admin:ultimo-nuevo`,Me=1100,Ne=5e3,Pe=t=>{let n=document.createElement(`li`);return n.innerHTML=`<button type="button" class="adm-nuevo" data-usuario-id="${c(t.id)}" title="${c(e(`admin.verFichaDe`,{usuario:t.usuario}))}">${y({id:t.id,usuario:t.usuario,avatarV:t.avatar_v,premium:!1})}<span><b>@${c(t.usuario)}</b><small>${u(t.creado_en)}</small></span></button>`,n},Fe=r=>{let a=!0,o=!1,s=0,c=``,l=new Set,d=(e,t)=>{let n=window.setTimeout(()=>(l.delete(n),e()),t);l.add(n)},f=new Map,p=[];r.innerHTML=`<header class="adm-sec-cab"><h3>${e(`admin.nuevos`)}</h3><span class="admin-contador" role="status"></span></header><ul class="adm-nuevos-fila"></ul>`;let m=r.querySelector(`ul`),h=r.querySelector(`.admin-contador`),g=()=>{s=0;let t=p.shift();if(!t||!a)return;let n=Pe(t),r=n.querySelector(`.adm-nuevo`),o=n.querySelector(`small`);if(o.textContent=e(`admin.seSumo`),r.classList.add(`is-recien`),m.prepend(n),i(je,t.creado_en),!matchMedia(`(prefers-reduced-motion: reduce)`).matches&&m.scrollLeft<8){let e=n.getBoundingClientRect().width;n.animate([{width:`0px`,paddingRight:`0px`},{width:`${e}px`,paddingRight:`6px`}],{duration:420,easing:`cubic-bezier(0.2, 0.8, 0.2, 1)`}),r.animate([{transform:`scale(0.3)`,opacity:0},{transform:`scale(1.08)`,opacity:1,offset:.65},{transform:`none`,opacity:1}],{duration:560,easing:`ease-out`})}for(d(()=>{r.classList.remove(`is-recien`),o.textContent=u(t.creado_en)},Ne);m.children.length>ke;)f.delete(m.lastElementChild.querySelector(`[data-usuario-id]`).dataset.usuarioId),m.lastElementChild.remove();p.length&&(s=window.setTimeout(g,Me))},_=async(e=!1)=>{if(o||!e&&document.hidden)return;o=!0;let l=await ae(ke).catch(()=>null);if(o=!1,!a||!l?.length)return;r.hidden=!1;let d=e?n(je,``):``,_=l.filter(e=>!f.has(e.id)).reverse(),v=e?_.filter(e=>!d||new Date(e.creado_en)<=new Date(d)):[],y=_.filter(e=>!v.includes(e)&&(!c||new Date(e.creado_en)>new Date(c)));c=l[0].creado_en;for(let e of v)m.prepend(Pe(e));for(let e of[...v,...y])f.set(e.id,e);e&&!d&&i(je,l[0].creado_en),e&&y.length&&d&&(h.textContent=t(`admin.nuevosDesde`,y.length));for(let e of m.querySelectorAll(`.adm-nuevo:not(.is-recien)`)){let t=f.get(e.dataset.usuarioId);t&&(e.querySelector(`small`).textContent=u(t.creado_en))}p.push(...y),p.length&&!s&&(s=window.setTimeout(g,e?700:0))};_(!0);let v=window.setInterval(()=>void _(),Ae);return()=>{a=!1,window.clearInterval(v),window.clearTimeout(s),l.forEach(e=>window.clearTimeout(e))}},q=e=>e.toLocaleString(r()),J=e=>new Date(e.length>10?e:`${e}T12:00:00`).toLocaleDateString(r(),{day:`numeric`,month:`short`}),Ie=t=>e({"en-linea":`admin.enLinea`,ausente:`admin.ausente`,"no-molestar":`admin.noMolestar`,invisible:`admin.invisible`}[t]),Le=t=>e({abierto:`admin.sinResponder`,respondido:`admin.respondida`,cerrado:`admin.resuelta`}[t]),Re=async()=>{let e=await me(),t=new Set([...b(),...e.keys()]);return(await fe([...t])).map(t=>({...t,estado:e.get(t.id)??g(t.id)}))},Y=e=>{let[t,n,i]=e>=1024**3?[e/1024**3,`GB`,1]:e>=1024**2?[e/1024**2,`MB`,0]:[e/1024,`KB`,0];return`${t.toLocaleString(r(),{maximumFractionDigits:i})} ${n}`},ze=t=>t>0&&t<.01?e(`admin.menosDeUno`):`${Math.round(t*100)}%`,Be={"espacio-archivos":`admin.carpetaEspacio`,imagenes:`admin.carpetaImagenes`,avatares:`admin.carpetaAvatares`,audios:`admin.carpetaAudios`,chat:`admin.carpetaChat`,guardados:`admin.carpetaGuardados`},Ve=t=>Be[t]?e(Be[t]):c(t),He=(t,n,r,i,a=``)=>{let o=r?n/r:0;return`
        <div class="adm-medida ${o>=.95?`is-lleno`:o>=.8?`is-casi`:``}">
            <span class="adm-medida-que"><b>${t}</b>${a?`<small>${a}</small>`:``}</span>
            <span class="adm-barra" role="meter" aria-valuemin="0" aria-valuemax="${r}" aria-valuenow="${n}" aria-label="${t}"><i style="width:${Math.max(Math.min(1,o)*100,n?.8:0)}%"></i></span>
            <span class="adm-medida-cuanto"><b>${i(n)}</b><small>${e(`admin.deTope`,{tope:i(r)})} · ${ze(o)}</small></span>
        </div>
    `},Ue=e=>{let t=Object.entries(e).filter(([,e])=>e>0).sort((e,t)=>t[1]-e[1]),n=t.reduce((e,[,t])=>e+t,0);return t.map(([e,r])=>`
            <div class="adm-medida is-suave">
                <span class="adm-medida-que"><b>${Ve(e)}</b></span>
                <span class="adm-barra"><i style="width:${Math.max(r/t[0][1]*100,.8)}%"></i></span>
                <span class="adm-medida-cuanto"><b>${Y(r)}</b><small>${ze(r/n)}</small></span>
            </div>`).join(``)},We={tiktok:`TikTok`,instagram:`Instagram`,youtube:`YouTube`,facebook:`Facebook`,x:`X`,reddit:`Reddit`,discord:`Discord`,github:`GitHub`,google:`Google`},Ge=t=>We[t]??e({buscador:`admin.origenBuscador`,ia:`admin.origenIa`,directo:`admin.origenDirecto`}[t]??`admin.origenOtro`),Ke=(t,n)=>{let r=(e,n=30)=>t.por_dia.slice(-n).reduce((t,n)=>t+n[e],0),i=t=>e(`admin.semanaYHoy`,{semana:q(r(t,7)),hoy:q(r(t,1))}),a=r(`visitas`),o=Math.max(...t.origenes.map(e=>e.visitas),1);return`
        <section class="adm-sec">
            ${n(`graf-sitio`,e(`admin.sitioTitulo`),e(`admin.sitioAyuda`),`
                <div class="adm-cifras">
                    ${$(e(`admin.sitioVisitas`),q(a),`${i(`visitas`)}${a?` · ${e(`admin.sitioDesdeCelu`,{p:ze(r(`celu`)/a)})}`:``}`)}
                    ${$(e(`admin.sitioDescargar`),q(r(`descargar`)),i(`descargar`))}
                    ${$(e(`admin.sitioAbrir`),q(r(`abrir_web`)),i(`abrir_web`))}
                    ${$(e(`admin.sitioLink`),q(r(`link_compu`)),i(`link_compu`))}
                </div>`)}
        </section>
        ${X(e(`admin.sitioOrigenes`),t.origenes.length?t.origenes.map(t=>`
                <div class="adm-medida is-suave">
                    <span class="adm-medida-que"><b>${Ge(t.origen)}</b><small>${e(`admin.sitioDeCadaUno`,{bajar:q(t.descargar),abrir:q(t.abrir_web)})}</small></span>
                    <span class="adm-barra"><i style="width:${t.visitas?Math.max(t.visitas/o*100,.8):0}%"></i></span>
                    <span class="adm-medida-cuanto"><b>${q(t.visitas)}</b><small>${ze(a?t.visitas/a:0)}</small></span>
                </div>`).join(``):Z(e(`admin.sitioVacio`)))}
    `},X=(e,t,n=``,r=``)=>`
    <section class="adm-sec"${r?` id="${r}"`:``}>
        <header class="adm-sec-cab"><h3>${e}</h3>${n}</header>
        ${t}
    </section>
`,Z=e=>`<p class="admin-ayuda">${e}</p>`,Q=e=>`<span class="admin-contador">${e}</span>`,$=(e,t,n)=>`<div class="adm-cifra"><span>${e}</span><strong>${t}</strong><small>${n}</small></div>`,qe=(e,t,n)=>`<li><button type="button" class="adm-fila" data-usuario-id="${e.id}">${y({id:e.id,usuario:e.usuario,avatarV:e.avatar_v,premium:e.premium},`avatar-mini`,!!n,n)}<span class="adm-fila-texto"><b>@${c(e.usuario)}</b><small>${t}</small></span></button></li>`,Je=t=>`
    <header class="adm-sec-cab"><h3>${e(`admin.conectados`)}</h3>${Q(t.length)}</header>
    ${t.length?`<ul class="adm-lista en-columnas">${t.map(e=>qe(e,Ie(e.estado),e.estado)).join(``)}</ul>`:Z(e(`admin.nadieConectado`))}
`,Ye=t=>t.length?`<table class="admin-ranking">
            <thead><tr><th>#</th><th>${e(`admin.usuario`)}</th><th>${e(`admin.tiempo`)}</th><th>${e(`admin.dias`)}</th><th>${e(`admin.notas`)}</th><th>${e(`admin.mensajes`)}</th></tr></thead>
            <tbody>${t.map((e,t)=>`<tr class="admin-fila" data-usuario-id="${e.id}" tabindex="0"><td>${t+1}</td><td>@${c(e.usuario)} ${e.premium?l(`workspace_premium`,`admin-premium`):``}</td><td title="${j(e.segundos??0)}">${j(e.segundos??0,!0)}</td><td>${e.dias}</td><td>${e.notas}</td><td>${e.mensajes}</td></tr>`).join(``)}</tbody>
        </table>`:Z(e(`admin.sinActividad`)),Xe={salida:{nombre:`admin.salida`,ayuda:`admin.salidaAyuda`,formato:Y},cache:{nombre:`admin.cache`,ayuda:`admin.cacheAyuda`,formato:Y},base:{nombre:`admin.base`,ayuda:`admin.baseAyuda`,formato:Y},archivos:{nombre:`admin.archivos`,ayuda:`admin.archivosAyuda`,formato:Y},personas:{nombre:`admin.personasMes`,ayuda:`admin.personasMesAyuda`,formato:q},funciones:{nombre:`admin.funciones`,ayuda:`admin.funcionesAyuda`,formato:q}},Ze=async n=>{let i=new AbortController,s=`<div class="vacio">${l(`sync`,`girando`)}<p>${e(`admin.cargando`)}</p></div>`;n.innerHTML=s;try{let e=await ue();if(e.esAdmin&&!e.desbloqueado&&!await ye(n,e))return()=>{};n.innerHTML=s}catch{}let d;try{d=await _e()}catch{return n.innerHTML=`<div class="vacio">${l(`error`,`vacio-icono`)}<p>${e(`admin.noCargo`)}</p></div>`,()=>{}}let[p,m,h,g,_,y]=await Promise.all([Re(),ne(!0),he(),se(),ve(),oe()]);m.sort((e,t)=>Number(t.estado===`abierto`)-Number(e.estado===`abierto`));let[b,S,C]=document.documentElement.classList.contains(`modo-claro`)?[`#1f8a62`,`#b26a00`,`#1d7f97`]:[`#5FD4A0`,`#FFC86B`,`#7FD6E8`],te=d.activos_30d||1,w=d.por_dia.map(e=>J(e.dia)),T=(e,t,n)=>({nombre:e,color:t,valores:d.por_dia.map(n)}),E={"graf-creado":{dias:w,tipo:`linea`,series:[T(e(`admin.notas`),b,e=>e.notas_texto??0),T(e(`admin.listas`),S,e=>e.listas??0),T(e(`admin.pizarrones`),C,e=>e.pizarrones??0)]}};if(g&&(E[`graf-ia`]={dias:g.ia_por_dia.map(e=>J(e.dia)),tipo:`barras`,series:[{nombre:e(`admin.gPedidosIa`),color:b,valores:g.ia_por_dia.map(e=>e.pedidos)}]}),_){let t=(e,t,n,r=`personas`)=>({nombre:t,color:n,valores:_[e].por_dia.map(e=>e[r])}),n=_.isla.por_dia.map(e=>J(e.dia));E[`graf-isla`]={dias:n,tipo:`linea`,series:[t(`isla`,e(`admin.gIsla`),b),t(`isla_guardar`,e(`admin.gIslaGuardar`),S),t(`isla_accion`,e(`admin.gIslaTocar`),C)]},E[`graf-espacio`]={dias:n,tipo:`linea`,series:[t(`espacio`,e(`admin.gEspacio`),b),t(`espacio`,e(`admin.gEspacioVeces`),S,`veces`)]}}if(y){let t=(e,t,n)=>({nombre:e,color:t,valores:y.por_dia.map(n)});E[`graf-sitio`]={dias:y.por_dia.map(e=>J(e.dia)),tipo:`linea`,series:[t(e(`admin.sitioVisitas`),b,e=>e.visitas),t(e(`admin.sitioDescargar`),S,e=>e.descargar),t(e(`admin.sitioAbrir`),C,e=>e.abrir_web)]}}let D=(t,n,r,i=``)=>`
        <div class="adm-graf">
            <header class="adm-sec-cab"><h3>${n}</h3><button type="button" class="btn-link" data-tabla="${t}">${e(`admin.verTabla`)}</button></header>
            ${Z(r)}${i}
            <div id="${t}"></div>
            <div class="admin-tabla" id="${t}-tabla" hidden></div>
        </div>`,O=()=>m.filter(e=>e.estado===`abierto`),k=p.length,ae=()=>{let n=(e,t,n,r,i=``)=>`<li><button type="button" class="adm-fila adm-pendiente" ${r}><i class="adm-punto ${i}"></i><span class="adm-fila-texto"><b>${e}</b><small>${t}</small></span><span class="adm-hacer">${n}</span>${l(`chevron_right`,`adm-ir`)}</button></li>`,r=[...O().map(t=>n(c(t.tema),e(`admin.consultaDe`,{usuario:c(t.usuario??`?`),cuando:u(t.actualizadoEn)}),e(`admin.responder`),`data-abrir-consulta="${t.id}"`,`is-urgente`)),...h.map(t=>n(e(`admin.regaloParaEntregar`),`@${c(t.de.usuario)} → @${c(t.para.usuario)} · ${u(t.creadoEn)}`,e(`admin.entregar`),`data-pestana-ir="pagos"`))];return`
            <h2>${r.length?t(`admin.hayParaAtender`,r.length):e(`admin.nadaParaAtender`)}</h2>
            <button type="button" class="btn-link" data-pestana-ir="personas">${k?t(`admin.conectadosAhora`,k):e(`admin.nadieConectado`)}</button>
            ${r.length?`<ul class="adm-lista">${r.slice(0,5).join(``)}</ul>`:``}
            ${r.length>5?`<button type="button" class="btn-link" data-pestana-ir="soporte">${e(`admin.verTodos`)}</button>`:``}`},A=()=>{let e=n.querySelector(`#admin-atender`);e&&(e.innerHTML=ae());for(let[e,t]of[[`soporte`,O().length],[`pagos`,h.length]]){let r=n.querySelector(`[data-pestana="${e}"] .adm-pestana-cuenta`);r&&([r.hidden,r.textContent]=[!t,String(t)])}},M=[{id:`activos`,titulo:e(`admin.activosHoy`),valor:q(d.activos_hoy),detalle:e(`admin.activosDetalle`,{semana:q(d.activos_7d),mes:q(d.activos_30d)}),grafico:e(`admin.activosPorDia`),ayuda:e(`admin.activosPorDiaAyuda`),dibujo:{dias:w,tipo:`linea`,series:[T(e(`admin.gActivos`),b,e=>e.activos)]}},{id:`cuentas`,titulo:e(`admin.cuentas`),valor:q(d.usuarios),detalle:e(`admin.masEstaSemana`,{n:q(d.nuevos_7d)}),grafico:e(`admin.nuevasPorDia`),ayuda:e(`admin.nuevasPorDiaAyuda`),dibujo:{dias:w,tipo:`barras`,series:[T(e(`admin.gNuevos`),b,e=>e.nuevos)]}},{id:`notas`,titulo:e(`admin.notasMes`),valor:q(d.notas_30d),detalle:e(`admin.notasDetalle`,{total:q(d.notas)}),grafico:e(`admin.notasPorDia`),ayuda:e(`admin.notasPorDiaAyuda`),dibujo:{dias:w,tipo:`linea`,series:[T(e(`admin.gNotasNuevas`),b,e=>e.notas)]}},{id:`mensajes`,titulo:e(`admin.mensajesMes`),valor:q(d.mensajes_30d),detalle:t(`admin.grupos`,d.grupos),grafico:e(`admin.mensajesPorDia`),ayuda:e(`admin.mensajesPorDiaAyuda`),dibujo:{dias:w,tipo:`linea`,series:[T(e(`admin.mensajes`),b,e=>e.mensajes)]}},{id:`tiempo`,titulo:e(`admin.usoPromedio`),valor:j(d.segundos_30d/te,!0),detalle:e(`admin.usoDetalle`,{hoy:j(d.segundos_hoy,!0)}),grafico:e(`admin.tiempoPorDia`),ayuda:e(`admin.tiempoPorDiaAyuda`),dibujo:{dias:w,tipo:`barras`,series:[T(e(`admin.gMinutos`),b,e=>Math.round((e.segundos??0)/60))]}}];E[`graf-resumen`]=M[0].dibujo;let de=t=>e(`admin.parteDelMes`,{p:Math.round(t/te*100)}),fe=e=>`<li><button type="button" class="adm-fila" ${e.usuario_id?`data-usuario-id="${e.usuario_id}"`:`disabled`}><span class="adm-fila-texto"><b>@${c(e.usuario??`?`)}</b><small>${c(e.producto)} · ${u(e.creada_en)}</small></span><span>${q(e.monto)} ${c(e.moneda)}</span></button></li>`,pe=e=>`
        <li><button type="button" class="adm-fila" data-consulta="${e.id}">
            <span class="adm-fila-texto"><b>${c(e.tema)}</b><small>@${c(e.usuario??`?`)} · ${u(e.actualizadoEn)} · ${c(e.info.sistema??``)} ${c(e.info.version??``)}</small></span>
            <span class="admin-estado admin-estado-${e.estado}">${Le(e.estado)}</span>
        </button></li>`,me=t=>`
        <li class="adm-fila-doble" data-regalo="${t.id}">
            <button type="button" class="adm-fila" data-usuario-id="${t.de.id}"><span class="adm-fila-texto"><b>@${c(t.de.usuario)} → @${c(t.para.usuario)}</b><small>${t.mensaje?`“${c(t.mensaje)}” · `:``}${u(t.creadoEn)}</small></span></button>
            <button type="button" class="btn btn-primario btn-chico" data-entregar="${t.id}">${e(`admin.entregar`)}</button>
        </li>`,N=(e,t,n=0)=>`<button type="button" role="tab" class="adm-pestana" data-pestana="${e}" aria-selected="${e===`resumen`}">${t}<span class="adm-pestana-cuenta" ${n?``:`hidden`}>${n}</span></button>`,P=(e,t)=>`<div class="adm-grupo"><h2>${e}</h2>${t}</div>`,F=(e,t)=>`<div class="adm-panel" data-panel-admin="${e}" role="tabpanel"${e===`resumen`?``:` hidden`}>${t}</div>`;n.innerHTML=`
        <div class="admin adm">
            <nav class="adm-pestanas" role="tablist" aria-label="${e(`admin.secciones`)}">
                ${N(`resumen`,e(`admin.resumen`))}${N(`personas`,e(`admin.personas`))}${N(`soporte`,e(`admin.soporte`),O().length)}${N(`pagos`,e(`admin.pagos`),h.length)}${N(`uso`,e(`admin.uso`))}${N(`sistema`,e(`admin.sistema`))}
            </nav>

            ${F(`resumen`,`
                <section class="adm-atender" id="admin-atender">${ae()}</section>
                <section class="adm-sec">
                    <div class="adm-figuras">${M.map((e,t)=>`<button type="button" class="adm-figura" data-figura="${e.id}" aria-pressed="${!t}"><span>${e.titulo}</span><strong>${e.valor}</strong><small>${e.detalle}</small></button>`).join(``)}</div>
                    ${D(`graf-resumen`,M[0].grafico,M[0].ayuda)}
                </section>
                <section class="adm-sec" data-supabase-corto></section>
            `)}

            ${F(`personas`,`
                <form class="adm-buscar" id="admin-buscar">
                    ${l(`search`)}<input type="search" id="admin-buscar-texto" placeholder="${e(`admin.buscarPersona`)}" autocomplete="off" maxlength="20" aria-label="${e(`admin.buscarPersona`)}">
                    <button type="submit" class="btn btn-secundario btn-chico">${e(`admin.verFicha`)}</button>
                </form>
                <section class="adm-nuevos" id="admin-nuevos" hidden></section>
                <section class="adm-sec" id="admin-conectados">${Je(p)}</section>
                ${X(e(`admin.losQueMasMes`),Ye(d.top),`<button type="button" class="btn-link" data-ver-todos>${e(`admin.verTodos`)}</button>`)}
            `)}

            ${F(`soporte`,X(e(`admin.consultas`),m.length?`<ul class="adm-lista" id="admin-soporte">${m.map(pe).join(``)}</ul>`:Z(e(`admin.sinConsultas`)),Q(t(`admin.sinResponderN`,d.consultas_abiertas))))}

            ${F(`pagos`,`
                <div class="adm-cifras">${$(`Premium`,q(d.premium),t(`admin.interesadosCorto`,d.interesados_premium))}</div>
                ${X(e(`admin.regalos`),h.length?`${Z(e(`admin.regalosAyuda`))}<ul class="adm-lista">${h.map(me).join(``)}</ul>`:Z(e(`admin.sinRegalos`)),h.length?Q(h.length):``)}
                ${X(e(`admin.compras`),d.compras.length?`<ul class="adm-lista">${d.compras.map(fe).join(``)}</ul>`:Z(e(`admin.sinCompras`)))}
                ${d.interesados.length?X(e(`admin.interesadosTitulo`),`<ul class="adm-lista en-columnas">${d.interesados.map(e=>`<li><button type="button" class="adm-fila" data-usuario-id="${e.usuario_id}"><span class="adm-fila-texto"><b>@${c(e.usuario)}</b><small>${u(e.creado_en)}</small></span></button></li>`).join(``)}</ul>`,Q(d.interesados.length)):``}
            `)}

            ${F(`uso`,`
                <section class="adm-sec">${D(`graf-creado`,e(`admin.creadoPorDia`),e(`admin.creadoPorDiaAyuda`))}</section>
                ${P(e(`admin.pepiIa`),g?`
                ${X(e(`admin.iaHoy`),`
                    ${He(e(`admin.iaPedidos`),g.ia_hoy,g.ia_cupo,q,t(`admin.personasHoy`,g.ia_personas_hoy))}
                    ${g.voz_cupo?He(e(`admin.iaVoz`),g.voz_hoy??0,g.voz_cupo,q,t(`admin.personasHoy`,g.voz_personas_hoy??0)):``}
                    ${Z(e(`admin.iaAyuda`))}`)}
                <section class="adm-sec">${D(`graf-ia`,e(`admin.iaPorDia`),e(`admin.iaPorDiaAyuda`))}</section>
                ${X(e(`admin.iaQuienes`),g.ia_quienes.length?`<ul class="adm-lista en-columnas">${g.ia_quienes.map(t=>qe(t,e(`admin.iaDeCadaUno`,{hoy:t.hoy,semana:t.semana}))).join(``)}</ul>`:Z(e(`admin.iaNadie`)))}
            `:Z(e(`admin.iaNoCargo`)))}
                ${P(e(`admin.islaYEspacio`),_?`
                <section class="adm-sec">
                    ${D(`graf-isla`,e(`admin.isla`),e(`admin.islaAyuda`),`
                        <div class="adm-cifras">
                            ${$(e(`admin.islaPrendida`),q(_.isla.personas_30d),`${e(`admin.semanaYHoy`,{semana:_.isla.personas_7d,hoy:_.isla.personas_hoy})} · ${de(_.isla.personas_30d)}`)}
                            ${$(e(`admin.islaGuardaron`),q(_.isla_guardar.personas_30d),t(`admin.vecesMes`,_.isla_guardar.veces_30d))}
                            ${$(e(`admin.islaTocaron`),q(_.isla_accion.personas_30d),t(`admin.vecesMes`,_.isla_accion.veces_30d))}
                        </div>`)}
                </section>
                <section class="adm-sec">
                    ${D(`graf-espacio`,e(`admin.espacio`),e(`admin.espacioAyuda`),`
                        <div class="adm-cifras">
                            ${$(e(`admin.espacioEntraron`),q(_.espacio.personas_30d),de(_.espacio.personas_30d))}
                            ${$(e(`admin.estaSemana`),q(_.espacio.personas_7d),e(`admin.nHoy`,{n:_.espacio.personas_hoy}))}
                            ${$(e(`admin.espacioVeces`),q(_.espacio.veces_30d),_.espacio.personas_30d?e(`admin.porPersona`,{n:(_.espacio.veces_30d/_.espacio.personas_30d).toLocaleString(r(),{maximumFractionDigits:1})}):``)}
                        </div>`)}
                </section>
            `:Z(e(`admin.funcionesNoCargo`)))}
                ${P(e(`admin.sitio`),y?Ke(y,D):Z(e(`admin.sitioNoCargo`)))}
            `)}

            ${F(`sistema`,`
                <div class="adm-grupo" data-supabase-entero></div>
                ${De()}
                ${a.admin?.length?X(e(`admin.novedades`,{version:c(a.version)}),`<ul class="adm-novedades">${a.admin.map(e=>`<li>${c(e)}</li>`).join(``)}</ul>`):``}
            `)}
        </div>
    `,Oe(n);let I=new Map,L=e=>{I.get(e)?.();let t=n.querySelector(`#${e}`);t&&I.set(e,xe(t,{series:E[e].series,etiquetas:E[e].dias,tipo:E[e].tipo}))};Object.keys(E).forEach(L);let R=null,z=!0,B=()=>{let r=f(`[data-supabase-corto]`,n),i=f(`[data-supabase-entero]`,n);if(!r||!i)return;let a=R?.plan??ie(),o=!!R?.mes.dias,s=re(a,{base:g?.db_bytes,archivos:g?.archivos_bytes,personas:d.activos_30d,salida:o?R.mes.salida:null,cache:o?R.mes.cache:null,funciones:o?R.mes.funciones:null}).map(t=>He(e(Xe[t.cosa].nombre),t.valor,t.tope,Xe[t.cosa].formato,e(Xe[t.cosa].ayuda))),p=e(a===`free`?`admin.planGratis`:`admin.planPro`);if(r.innerHTML=`
            <header class="adm-sec-cab"><h3>Supabase</h3>${Q(`${p} · ${e(`admin.masCercaDelTope`)}`)}<button type="button" class="btn-link" data-pestana-ir="sistema">${e(`admin.verTodo`)}</button></header>
            ${s.slice(0,3).join(``)}`,i.innerHTML=`
            <section class="adm-sec">
                <header class="adm-sec-cab">
                    <h3>Supabase · ${p}</h3><span class="admin-contador">${z?e(`admin.leyendo`):R?e(`admin.leidoHace`,{cuando:u(R.leido)}):e(`admin.sinConectar`)}</span>
                    ${R?`<button type="button" class="btn-link" data-releer ${z?`disabled`:``}>${e(`admin.actualizar`)}</button>`:``}
                    <button type="button" class="btn-link" data-pagina-supabase>${e(`admin.verEnSupabase`)}</button>
                </header>
                ${Z(e(a===`free`?`admin.planGratisAyuda`:`admin.planProAyuda`))}
                ${s.join(``)}
                ${!z&&!R?`<div class="adm-falta">${l(`link_off`)}<span><b>${e(`admin.faltaConectar`)}</b><small>${e(`admin.faltaConectarAyuda`)}</small></span></div>`:``}
            </section>
            ${o?`
                <section class="adm-sec">${D(`graf-salida`,e(`admin.salidaPorDia`),e(`admin.salidaPorDiaAyuda`))}</section>
                ${X(e(`admin.queSeBaja`),Ue(R.porCarpeta)||Z(e(`admin.nadaBajado`)),Q(t(`admin.ultimosDias`,R.mes.dias)))}
            `:``}
            ${g?X(e(`admin.queOcupa`),Ue(g.archivos_por_carpeta),Q(Y(g.archivos_bytes))):``}
            ${R?.fallas.length?`<details class="adm-fallas"><summary>${e(`admin.partesSinLeer`)}</summary><ul>${R.fallas.map(e=>`<li>${c(e)}</li>`).join(``)}</ul></details>`:``}`,o){let t=R.dias.filter(e=>e.pedidos>0),n=e=>Math.round(e/1024**2);E[`graf-salida`]={dias:t.map(e=>J(e.hasta)),tipo:t.length>1?`linea`:`barras`,series:[{nombre:e(`admin.gArchivos`),color:b,valores:t.map(e=>n(e.archivos))},{nombre:e(`admin.gBase`),color:S,valores:t.map(e=>n(e.api??0))},{nombre:e(`admin.gCache`),color:C,valores:t.map(e=>n(e.cache))}]},L(`graf-salida`)}},V=async(e=!1)=>{z=!0,B(),R=await le(e).catch(()=>null)??R,z=!1,!i.signal.aborted&&n.querySelector(`.adm`)&&B()};V();let be=e=>{n.querySelectorAll(`[data-pestana]`).forEach(t=>t.setAttribute(`aria-selected`,String(t.dataset.pestana===e))),n.querySelectorAll(`[data-panel-admin]`).forEach(t=>t.hidden=t.dataset.panelAdmin!==e),n.querySelector(`[data-pestana="${e}"]`)?.scrollIntoView({block:`nearest`,inline:`nearest`})};f(`#admin-buscar`,n).addEventListener(`submit`,async t=>{t.preventDefault();let r=f(`#admin-buscar-texto`,n).value.trim().replace(/^@/,``).toLowerCase();if(!r)return;let i=await Te(r);i?G(i):x(e(`admin.nadieConUsuario`,{usuario:r}),`error`)}),n.addEventListener(`keydown`,e=>{let t=e.target.closest(`tr[data-usuario-id]`);t&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),G(t.dataset.usuarioId))},{signal:i.signal}),n.addEventListener(`click`,async t=>{let r=t.target,i=r.closest(`[data-tabla]`);if(i){let t=i.dataset.tabla,r=f(`#${t}-tabla`,n);r.hidden=!r.hidden,r.hidden||(r.innerHTML=H(E[t].dias,E[t].series)),i.textContent=e(r.hidden?`admin.verTabla`:`admin.ocultarTabla`);return}let a=r.closest(`[data-entregar]`);if(a){let t=h.find(e=>e.id===a.dataset.entregar);if(!t||!await v(e(`admin.entregarPregunta`,{usuario:t.para.usuario}),e(`admin.entregar`)))return;a.disabled=!0;try{await ge(t.id),a.textContent=e(`admin.entregado`),h.splice(h.indexOf(t),1),A(),x(e(`admin.yaEsPremium`,{usuario:t.para.usuario}))}catch(t){a.disabled=!1,x(t instanceof Error?t.message:e(`admin.noSePudoEntregar`),`error`)}return}let s=M.find(e=>e.id===r.closest(`[data-figura]`)?.dataset.figura);if(s){n.querySelectorAll(`[data-figura]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.figura===s.id))),E[`graf-resumen`]=s.dibujo;let e=f(`#graf-resumen`,n).closest(`.adm-graf`);f(`h3`,e).textContent=s.grafico,f(`.admin-ayuda`,e).textContent=s.ayuda,L(`graf-resumen`);let t=f(`#graf-resumen-tabla`,n);t.hidden||(t.innerHTML=H(s.dibujo.dias,s.dibujo.series));return}if(r.closest(`[data-ver-todos]`))return void Qe();if(r.closest(`[data-releer]`))return void V(!0);if(r.closest(`[data-pagina-supabase]`))return void o(R?.pagina??`https://supabase.com/dashboard/org/_/usage`);let c=r.closest(`[data-pestana], [data-pestana-ir]`);if(c)return be(c.dataset.pestana??c.dataset.pestanaIr);let l=r.closest(`[data-abrir-consulta]`);if(l)return n.querySelector(`#admin-soporte [data-consulta="${l.dataset.abrirConsulta}"]`)?.click();let u=r.closest(`[data-usuario-id]`);if(u)return G(u.dataset.usuarioId);let d=r.closest(`[data-consulta]`),p=d&&m.find(e=>e.id===d.dataset.consulta);p&&$e(p,e=>{p.estado=e;let t=d.querySelector(`.admin-estado`);t&&(t.className=`admin-estado admin-estado-${e}`,t.textContent=Le(e)),A()},()=>{m.splice(m.indexOf(p),1),d.closest(`li`)?.remove(),A()})},{signal:i.signal});let Se=Fe(f(`#admin-nuevos`,n)),Ce=0,we=async()=>{let e=++Ce,t=await Re(),r=n.querySelector(`#admin-conectados`);r&&e===Ce&&(r.innerHTML=Je(t),k!==t.length&&(k=t.length,A()))},U=ee(we),W=window.setInterval(()=>void we(),6e4);return()=>{i.abort(),I.forEach(e=>e()),Se(),U(),window.clearInterval(W),ce()}},Qe=async()=>{let e;try{e=await I()}catch(e){return x(e instanceof Error?e.message:`No se pudo cargar la lista de usuarios.`,`error`)}let t=document.createElement(`dialog`);t.className=`dialogo admin-todos`,t.innerHTML=`
        <div class="dialogo-cuerpo">
            <header class="admin-todos-cab">
                <h3 class="dialogo-titulo">Uso de los últimos 30 días</h3>
                <button type="button" class="btn-icono" data-cerrar aria-label="Cerrar">${l(`close`)}</button>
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
        </div>`,document.body.appendChild(t);let n=f(`[data-filtro]`,t),r=f(`[data-solo-activos]`,t),i=()=>{let i=n.value.trim().replace(/^@/,``).toLowerCase(),a=e.filter(e=>(!i||e.usuario.toLowerCase().includes(i))&&(!r.checked||e.dias>0||e.notas>0||e.mensajes>0));f(`[data-cuenta]`,t).textContent=`${a.length} de ${e.length} usuarios. Tocá uno para ver su ficha.`,f(`[data-filas]`,t).innerHTML=a.map((e,t)=>`
            <tr class="admin-fila" data-usuario-id="${e.id}" tabindex="0"><td>${t+1}</td><td>@${c(e.usuario)} ${e.premium?l(`workspace_premium`,`admin-premium`):``}</td><td title="${j(e.segundos??0)}">${j(e.segundos??0,!0)}</td><td>${e.dias}</td><td>${e.notas}</td><td>${e.mensajes}</td><td>${u(e.creado_en)}</td><td>${e.ultima_conexion?u(e.ultima_conexion):`—`}</td></tr>`).join(``)||`<tr><td colspan="8" class="admin-ayuda">No hay nadie con ese nombre.</td></tr>`};i(),n.addEventListener(`input`,i),r.addEventListener(`change`,i);let a=()=>_(t);t.addEventListener(`click`,e=>{let n=e.target;if(n===t||n.closest(`[data-cerrar]`))return a();let r=n.closest(`[data-usuario-id]`);r&&G(r.dataset.usuarioId)}),t.addEventListener(`keydown`,e=>{let t=e.target.closest(`[data-usuario-id]`);t&&e.key===`Enter`&&G(t.dataset.usuarioId)}),t.addEventListener(`cancel`,e=>{e.preventDefault(),a()}),t.showModal(),n.focus()},$e=async(e,t,n)=>{let r=document.createElement(`dialog`);r.className=`dialogo dialogo-chat dialogo-ayuda`,document.body.appendChild(r);let i=await T(e.id);r.innerHTML=`
        <div class="chat">
            <header class="chat-encabezado">
                <button type="button" class="btn-icono" data-cerrar aria-label="Volver">${l(`arrow_back`)}</button>
                <div class="chat-quien">
                    <p class="chat-nombre">@${c(e.usuario??`?`)}</p>
                    <p class="chat-estado">${c(e.tema)} · ${c(Object.entries(e.info).filter(([e])=>e!==`errores`).map(([,e])=>e).join(` · `))}</p>
                </div>
                <button type="button" class="btn-icono" data-ver-ficha aria-label="Ver su ficha" title="Ver su ficha">${l(`person`)}</button>
                <button type="button" class="btn btn-fantasma btn-chico" data-resolver>${l(`task_alt`)} Resuelta</button>
                <button type="button" class="btn-icono" data-borrar-consulta aria-label="Borrar la consulta" title="Borrar la consulta">${l(`delete`)}</button>
            </header>
            <div class="chat-mensajes" id="admin-mensajes">
                ${e.info.errores?`<div class="ayuda-informe"><details open><summary>Informe de errores</summary><pre>${c(String(e.info.errores))}</pre></details></div>`:``}
                ${i.map(e=>`
                    <div class="mensaje admin-mensaje ${e.deSoporte?`mensaje-mio`:`mensaje-suyo`}" data-mensaje="${e.id}">
                        <p class="mensaje-texto">${c(e.texto)}</p>
                        <span class="mensaje-hora">${u(e.creadoEn)}</span>
                        <button type="button" class="admin-borrar-mensaje" data-borrar-mensaje aria-label="Borrar este mensaje" title="Borrar este mensaje">${l(`delete`)}</button>
                    </div>
                `).join(``)}
            </div>
            <form class="chat-redactar" id="admin-form">
                <textarea id="admin-texto" rows="1" placeholder="Responder como soporte..." maxlength="4000"></textarea>
                <button type="submit" class="btn-enviar" aria-label="Enviar">${d()}</button>
            </form>
        </div>
    `;let a=f(`#admin-mensajes`,r),o=f(`#admin-texto`,r),s=()=>_(r);r.addEventListener(`click`,async i=>{let a=i.target;if(a===r||a.closest(`[data-cerrar]`))return s();if(a.closest(`[data-ver-ficha]`))return G(e.usuarioId);if(a.closest(`[data-borrar-consulta]`)){if(!await v(`¿Borrar la consulta «${e.tema}» de @${e.usuario??`?`}? Se van todos sus mensajes, también para esa persona.`,`Borrar`,!0))return;try{await E(e.id),n?.(),x(`Listo, borré la consulta.`),s()}catch(e){x(e instanceof Error?e.message:`No se pudo borrar la consulta.`,`error`)}return}let o=a.closest(`[data-borrar-mensaje]`)?.closest(`[data-mensaje]`);if(o){if(!await v(`¿Borrar este mensaje? Deja de verse también para esa persona.`,`Borrar`,!0))return;try{await D(o.dataset.mensaje),o.remove(),x(`Listo, borré el mensaje.`)}catch(e){x(e instanceof Error?e.message:`No se pudo borrar el mensaje.`,`error`)}return}let c=a.closest(`[data-resolver]`);if(c&&!c.disabled){c.disabled=!0;try{await w(e.id),c.classList.add(`is-hecho`),c.innerHTML=`${l(`check_circle`)} Resuelta`,t?.(`cerrado`),x(`Consulta marcada como resuelta.`),window.setTimeout(s,700)}catch{c.disabled=!1,x(`No se pudo marcar como resuelta. Probá de nuevo.`,`error`)}}}),r.addEventListener(`cancel`,e=>{e.preventDefault(),s()}),f(`#admin-form`,r).addEventListener(`submit`,async t=>{t.preventDefault();let n=o.value.trim();if(n){o.value=``;try{await te(e.id,n),a.insertAdjacentHTML(`beforeend`,`<div class="mensaje mensaje-mio"><p class="mensaje-texto">${c(n)}</p><span class="mensaje-hora">recién</span></div>`),a.scrollTop=a.scrollHeight}catch(e){x(e instanceof Error?e.message:`No se pudo responder.`,`error`)}}}),r.showModal(),a.scrollTop=a.scrollHeight,o.focus()};export{$e as abrirConsultaAdmin,Ze as montarAdmin};