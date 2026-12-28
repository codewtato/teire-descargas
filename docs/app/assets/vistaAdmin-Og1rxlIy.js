import{A as e,I as t,R as n,r,z as i}from"./escritorio-qfjuEwKj.js";import{i as a}from"./supabase-BYeod6Iz.js";import{a as o,o as s,s as c,t as l}from"./util-DtIQ8Cdw.js";import{i as u,n as d,t as f}from"./interruptores-DzbHv0Yp.js";import{_ as p,c as m,i as h,l as g,m as _,p as v,t as y}from"./avisos-mZNygWsF.js";import{a as b,c as ee,i as x,l as S,n as C,r as w}from"./soporte-BX2UQZmt.js";import{D as te,E as T,S as E,T as ne,_ as re,a as ie,b as D,c as O,d as ae,f as k,g as oe,h as A,l as j,o as M,p as se,r as ce,t as le,u as ue,v as de,w as fe,x as pe,y as me}from"./regalos-CpPhrJul.js";var he=(e,t)=>new Promise(n=>{let r=!t.tienePin;e.innerHTML=`
            <form class="admin-pin" novalidate>
                <span class="admin-pin-icono">${c(`admin_panel_settings`)}</span>
                <h3>${r?`Creá tu PIN de admin`:`PIN de admin`}</h3>
                <p class="admin-ayuda">${r?`Para entrar al panel (y dar Premium) vas a necesitar este PIN, aunque alguien tenga tu sesión. Mínimo 6 caracteres. Guardalo bien.`:`Ingresá tu PIN para ver el panel. Se vuelve a cerrar solo a los 10 minutos o al salir.`}</p>
                <input type="password" class="campo-simple" id="admin-pin" placeholder="PIN de admin" autocomplete="off" maxlength="64">
                ${r?`<input type="password" class="campo-simple" id="admin-pin-2" placeholder="Repetí el PIN" autocomplete="off" maxlength="64">`:``}
                <p class="form-error" id="admin-pin-error" role="alert">${t.bloqueadoHasta?o(fe(`bloqueado`)):``}</p>
                <button type="submit" class="btn btn-primario">${c(`lock_open`)} ${r?`Crear PIN`:`Entrar`}</button>
            </form>
        `;let i=l(`#admin-pin`,e),a=e.querySelector(`#admin-pin-2`),s=l(`#admin-pin-error`,e);i.focus(),l(`form`,e).addEventListener(`submit`,async t=>{if(t.preventDefault(),s.textContent=``,a&&i.value!==a.value)return s.textContent=`Los PIN no coinciden.`;let o=e.querySelector(`button[type=submit]`);o.disabled=!0;try{let e=r?await O(i.value):await j(i.value);if(e===`ok`)return n(!0);s.textContent=fe(e),i.value=``,a&&(a.value=``),i.focus()}catch(e){s.textContent=e instanceof Error?e.message:`No se pudo comprobar el PIN.`}o.disabled=!1})});E(e=>new Promise(t=>{let n=document.createElement(`dialog`);n.className=`dialogo dialogo-pin`,document.body.appendChild(n),n.innerHTML=`
            <form class="dialogo-cuerpo" novalidate>
                <div class="pin-icono">${c(`admin_panel_settings`)}</div>
                <h3 class="dialogo-titulo">PIN de admin</h3>
                <p class="pin-ayuda">${o(e)}</p>
                <input type="password" class="campo-simple" id="pin-confirmar" placeholder="PIN de admin" autocomplete="off" maxlength="64">
                <div class="dialogo-botones">
                    <button type="button" class="btn btn-fantasma" data-cancelar>Cancelar</button>
                    <button type="submit" class="btn btn-primario">${c(`check`)} Confirmar</button>
                </div>
            </form>
        `;let r=!1,i=e=>{r||(r=!0,m(n),t(e))};n.addEventListener(`cancel`,e=>{e.preventDefault(),i(null)}),n.addEventListener(`click`,e=>{let t=e.target;(t===n||t.closest(`[data-cancelar]`))&&i(null)}),l(`form`,n).addEventListener(`submit`,e=>{e.preventDefault();let t=l(`#pin-confirmar`,n).value;t&&i(t)}),n.showModal(),l(`#pin-confirmar`,n).focus()}));var ge=`#9085e9`,N=[`#3987e5`,`#d95926`,`#199e70`],P=180,F=(e,t)=>e.style.display=t?``:`none`,I={arriba:12,abajo:22,izquierda:30,derecha:10},L=e=>{if(e<=4)return 4;let t=10**Math.floor(Math.log10(e));return[1,2,2.5,5,10].map(e=>e*t).find(t=>t>=e)??e},R=(e,t)=>{let{series:n,etiquetas:r,tipo:i}=t,a=t.alto??P;e.classList.add(`grafico`);let s=()=>{let t=Math.max(240,e.clientWidth),s=L(Math.max(1,...n.flatMap(e=>e.valores))),c=r.length,l=t-I.izquierda-I.derecha,u=a-I.arriba-I.abajo,d=e=>I.izquierda+(i===`barras`?(e+.5)*(l/c):c===1?l/2:e*l/(c-1)),f=e=>I.arriba+u-e/s*u,p=[0,.5,1].map(e=>{let n=Math.round(s*e);return`
                <line x1="${I.izquierda}" x2="${t-I.derecha}" y1="${f(n)}" y2="${f(n)}" class="grafico-grilla"/>
                <text x="${I.izquierda-6}" y="${f(n)+3.5}" class="grafico-eje" text-anchor="end">${n}</text>
            `}).join(``),m=[0,Math.floor((c-1)/2),c-1].filter((e,t,n)=>n.indexOf(e)===t).map(e=>`<text x="${d(e)}" y="${a-6}" class="grafico-eje" text-anchor="${e===0?`start`:e===c-1?`end`:`middle`}">${o(r[e])}</text>`).join(``),h=``;if(i===`barras`){let e=n[0],t=Math.max(2,l/c-2);h=e.valores.map((n,r)=>{if(!n)return``;let i=Math.max(2,f(0)-f(n)),a=Math.min(4,t/2,i),[o,s,c,l]=[d(r)-t/2,f(0)-i,d(r)+t/2,f(0)];return`<path d="M${o},${l} V${s+a} Q${o},${s} ${o+a},${s} H${c-a} Q${c},${s} ${c},${s+a} V${l} Z" fill="${e.color}"/>`}).join(``)}else h=n.map(e=>{let t=e.valores.map((e,t)=>`${d(t)},${f(e)}`).join(` `);return`${n.length===1?`<polygon points="${d(0)},${f(0)} ${t} ${d(c-1)},${f(0)}" fill="${e.color}" opacity="0.12"/>`:``}<polyline points="${t}" fill="none" stroke="${e.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`}).join(``);e.innerHTML=`
            ${n.length>1?`<div class="grafico-leyenda">${n.map(e=>`<span><i style="background:${e.color}"></i>${o(e.nombre)}</span>`).join(``)}</div>`:``}
            <svg viewBox="0 0 ${t} ${a}" width="100%" height="${a}" preserveAspectRatio="none" role="img" aria-label="${o(n.map(e=>e.nombre).join(` y `))}">
                ${p}
                ${h}
                <line class="grafico-guia" y1="${I.arriba}" y2="${f(0)}" x1="0" x2="0" style="display:none"/>
                ${n.map((e,t)=>`<circle class="grafico-punto" data-serie="${t}" r="4.5" fill="${e.color}" style="display:none"/>`).join(``)}
                ${m}
            </svg>
            <div class="grafico-tooltip" hidden></div>
        `;let g=e.querySelector(`svg`),_=g.querySelector(`.grafico-guia`),v=e.querySelector(`.grafico-tooltip`);g.addEventListener(`pointermove`,e=>{let a=g.getBoundingClientRect(),s=(e.clientX-a.left)/a.width*t,u=i===`barras`?Math.floor((s-I.izquierda)/l*c):Math.round((s-I.izquierda)/l*(c-1));u=Math.max(0,Math.min(c-1,u)),F(_,i!==`barras`),_.setAttribute(`x1`,String(d(u))),_.setAttribute(`x2`,String(d(u))),g.querySelectorAll(`.grafico-punto`).forEach(e=>{let t=n[Number(e.dataset.serie)];F(e,i!==`barras`),e.setAttribute(`cx`,String(d(u))),e.setAttribute(`cy`,String(f(t.valores[u])))}),v.hidden=!1,v.innerHTML=`<strong>${o(r[u])}</strong>${n.map(e=>`<span><i style="background:${e.color}"></i>${o(e.nombre)}: <b>${e.valores[u]}</b></span>`).join(``)}`;let p=d(u)/t*a.width;v.style.left=`${Math.min(Math.max(p,70),a.width-70)}px`}),g.addEventListener(`pointerleave`,()=>{v.hidden=!0,F(_,!1),g.querySelectorAll(`.grafico-punto`).forEach(e=>F(e,!1))})};s();let c=e.clientWidth,l=0,u=new ResizeObserver(()=>{cancelAnimationFrame(l),l=requestAnimationFrame(()=>{Math.abs(e.clientWidth-c)<24||(c=e.clientWidth,s())})});return u.observe(e),()=>{cancelAnimationFrame(l),u.disconnect()}},z=(e,t)=>`
    <table class="grafico-tabla">
        <thead><tr><th>${n(`graficos.dia`)}</th>${t.map(e=>`<th>${o(e.nombre)}</th>`).join(``)}</tr></thead>
        <tbody>${e.map((e,n)=>`<tr><td>${o(e)}</td>${t.map(e=>`<td>${e.valores[n]}</td>`).join(``)}</tr>`).join(``)}</tbody>
    </table>
`,B={abierto:`Sin responder`,respondido:`Respondida`,cerrado:`Resuelta`},V={email:`Mail y contraseña`,google:`Google`,discord:`Discord`,github:`GitHub`},H=e=>new Date(e).toLocaleDateString(t(),{day:`numeric`,month:`long`,year:`numeric`}),U=e=>new Date(`${e}T12:00:00`).toLocaleDateString(t(),{day:`numeric`,month:`short`}),_e=async e=>{if(!a)return null;let{data:t}=await a.from(`perfiles`).select(`id`).eq(`usuario`,e).maybeSingle();return t?.id??null},W=(e,t,n=``)=>`
    <div class="ficha-dato">
        <span>${e}</span>
        <strong>${t}</strong>
        ${n?`<small>${n}</small>`:``}
    </div>
`,G=async e=>{let n=document.createElement(`dialog`);n.className=`dialogo dialogo-ficha`,n.innerHTML=`<div class="vacio">${c(`sync`,`girando`)}<p>Cargando...</p></div>`,document.body.appendChild(n),n.showModal();let r=()=>{},i=()=>{r(),m(n)};n.addEventListener(`cancel`,e=>{e.preventDefault(),i()}),n.addEventListener(`click`,e=>{e.target===n&&i()});let a,u;try{[a,u]=await Promise.all([A(e),M().then(t=>t.get(e))])}catch(e){y(e instanceof Error?e.message:`No se pudo cargar el usuario.`,`error`),i();return}let d=()=>{r();let e=_().includes(a.id)||u!==void 0,i=u&&u!==`en-linea`?` · ${{ausente:`Ausente`,"no-molestar":`No molestar`,invisible:`Invisible`}[u]}`:``,d=e?`<span class="ficha-en-linea">En línea ahora${i}</span>`:a.ultimo_dia?`Usó Teire ${a.ultimo_dia===se()?`hoy`:`el ${U(a.ultimo_dia)}`}`:`Todavía no hay registro de uso`;n.innerHTML=`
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
                            <p class="ficha-detalle">${d} · Se unió el ${H(a.creado_en)} · Entra con ${o(V[a.proveedor]??a.proveedor)}</p>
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
                        ${W(`Hoy`,k(a.segundos_hoy))}
                        ${W(`Últimos 7 días`,k(a.segundos_7d))}
                        ${W(`Últimos 30 días`,k(a.segundos_30d),`${a.dias_30d} ${a.dias_30d===1?`día activo`:`días activos`}`)}
                        ${W(`Desde siempre`,k(a.segundos_total),`${a.dias_total} ${a.dias_total===1?`dia`:`dias`} en total`)}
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
                        ${W(`Notas`,String(a.notas),`+${a.notas_30d} en el mes`)}
                        ${W(`Listas`,String(a.listas??0))}
                        ${W(`Pizarrones`,String(a.pizarrones??0))}
                        ${W(`Notas compartidas`,String(a.compartidas))}
                        ${W(`Mensajes del mes`,String(a.mensajes_30d))}
                        ${W(`Amigos`,String(a.amigos),`${a.grupos} ${a.grupos===1?`grupo`:`grupos`}`)}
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
                                    <span class="admin-estado admin-estado-${e.estado}">${B[e.estado]}</span>
                                    <span class="admin-consulta-texto"><strong>${o(e.tema)}</strong><small>${s(e.actualizado_en)}</small></span>
                                    ${c(`chevron_right`)}
                                </button>
                            </li>
                        `).join(``)}</ul>`:`<p class="admin-ayuda">No escribió nunca a soporte.</p>`}

                    ${a.compras.length?`<h3 class="ficha-titulo">Compras</h3>
                           <ul class="admin-lista">${a.compras.map(e=>`<li><span>${o(e.producto)}</span><strong>${e.monto.toLocaleString(t())} ${o(e.moneda)}</strong><small>${s(e.creada_en)}</small></li>`).join(``)}</ul>`:``}
                </div>
            </div>
        `;let f=[{nombre:`Minutos de uso`,color:ge,valores:a.por_dia.map(e=>Math.round(e.segundos/60))}],p=a.por_dia.map(e=>U(e.dia)),m=R(l(`[data-grafico]`,n),{series:f,etiquetas:p,tipo:`barras`,alto:150}),h=[{nombre:`Notas`,color:N[0],valores:a.por_dia.map(e=>e.notas_texto??0)},{nombre:`Listas`,color:N[1],valores:a.por_dia.map(e=>e.listas??0)},{nombre:`Pizarrones`,color:N[2],valores:a.por_dia.map(e=>e.pizarrones??0)}],v=R(l(`[data-grafico-creado]`,n),{series:h,etiquetas:p,tipo:`linea`,alto:150});r=()=>{m(),v()},l(`[data-tabla-creado]`,n).addEventListener(`click`,e=>{let t=l(`[data-tabla-creado-caja]`,n);t.hidden=!t.hidden,t.hidden||(t.innerHTML=z(p,h)),e.currentTarget.textContent=t.hidden?`Ver como tabla`:`Ocultar tabla`}),l(`[data-tabla]`,n).addEventListener(`click`,e=>{let t=l(`[data-tabla-caja]`,n);t.hidden=!t.hidden,t.hidden||(t.innerHTML=z(p,f)),e.currentTarget.textContent=t.hidden?`Ver como tabla`:`Ocultar tabla`})};d();let f=e=>({id:e.id,usuarioId:a.id,usuario:a.usuario,tema:e.tema,estado:e.estado,info:{},creadoEn:e.actualizado_en,actualizadoEn:e.actualizado_en});n.addEventListener(`click`,async e=>{e.stopPropagation();let t=e.target;if(t===n||t.closest(`[data-cerrar]`))return i();if(t.closest(`[data-escribir]`)){let e=l(`[data-form]`,n);e.hidden=!e.hidden,e.hidden||l(`[data-texto]`,n).focus();return}if(t.closest(`[data-cancelar]`)){l(`[data-form]`,n).hidden=!0;return}let r=t.closest(`[data-premium]`);if(r){let e=!a.premium,t=e?`¿Darle Teire Premium a @${a.usuario}?`:`¿Sacarle Teire Premium a @${a.usuario}?`;if(!await h(t,e?`Dar Premium`:`Sacar Premium`,!e))return;r.disabled=!0;try{await pe(a.id,e),a={...a,premium:e},y(e?`@${a.usuario} ya tiene Premium ✨`:`@${a.usuario} ya no tiene Premium.`),d()}catch(e){y(e instanceof Error?e.message:`No se pudo cambiar Premium.`,`error`),r.disabled=!1}return}let o=t.closest(`[data-consulta]`),s=o&&a.consultas.find(e=>e.id===o.dataset.consulta);s&&Pe(f(s),e=>{a={...a,consultas:a.consultas.map(t=>t.id===s.id?{...t,estado:e}:t)},d()},()=>{a={...a,consultas:a.consultas.filter(e=>e.id!==s.id)},d()})}),n.addEventListener(`submit`,async e=>{e.preventDefault();let t=l(`[data-tema]`,n).value.trim()||`Mensaje de Teire`,r=l(`[data-texto]`,n).value.trim();if(!r)return;let i=n.querySelector(`[data-form] [type=submit]`);i.disabled=!0;try{let e=await ue(a.id,t,r);y(`Listo: le llegó a @${a.usuario} en su Ayuda.`),a={...a,consultas:[{id:e,tema:t,estado:`respondido`,actualizado_en:new Date().toISOString()},...a.consultas]},d()}catch(e){y(e instanceof Error?e.message:`No se pudo mandar.`,`error`),i.disabled=!1}})},K={ia:{nombre:`interruptores.ia`,ayuda:`interruptores.iaAyuda`},dictado:{nombre:`interruptores.dictado`,ayuda:`interruptores.dictadoAyuda`},compu:{nombre:`interruptores.compu`,ayuda:`interruptores.compuAyuda`}},ve=()=>`<section class="admin-bloque admin-interruptores" id="admin-interruptores" aria-busy="true"><p class="admin-ayuda">${n(`interruptores.cargando`)}</p></section>`,ye=async e=>{let t=e.querySelector(`#admin-interruptores`);if(!t)return;let r=async()=>{let e=await u();if(t.removeAttribute(`aria-busy`),!e){t.innerHTML=`<header class="admin-bloque-encabezado"><h3>${n(`interruptores.titulo`)}</h3></header><p class="admin-ayuda">${n(`interruptores.sinMigracion`)}</p>`;return}let r=e.estado.some(e=>e.apagado);t.classList.toggle(`hay-apagado`,r),t.innerHTML=`
            <header class="admin-bloque-encabezado"><h3>${c(`power_settings_new`)} ${n(`interruptores.titulo`)}</h3>${r?`<span class="admin-contador admin-pausa">${n(`interruptores.hayEnPausa`)}</span>`:``}</header>
            <p class="admin-ayuda">${n(`interruptores.ayuda`)}</p>
            ${[...e.estado].sort((e,t)=>f.indexOf(e.id)-f.indexOf(t.id)).map(e=>{let t=K[e.id];if(!t)return``;let r=e.por?n(`interruptores.cambiadoPor`,{quien:`@${o(e.por)}`,cuando:s(e.en)}):``;return`<label class="interruptor${e.apagado?` apagado`:``}"><span><span class="admin-interruptor-nombre">${n(t.nombre)} <b class="admin-estado">${n(e.apagado?`interruptores.enPausa`:`interruptores.anda`)}</b></span><small>${n(t.ayuda)}${r?` · ${r}`:``}</small></span><input type="checkbox" role="switch" data-interruptor="${e.id}" ${e.apagado?``:`checked`}></label>`}).join(``)}
            ${e.registro.length?`<details class="admin-interruptores-registro"><summary>${n(`interruptores.registro`)}</summary><ul>${e.registro.map(e=>`<li>${n(e.apagado?`interruptores.registroApago`:`interruptores.registroPrendio`,{quien:e.por?`@${o(e.por)}`:`?`,que:n(K[e.interruptor]?.nombre??`interruptores.ia`)})} <time>${s(e.en)}</time></li>`).join(``)}</ul></details>`:``}`};t.addEventListener(`change`,async e=>{let t=e.target.closest(`[data-interruptor]`);if(!t)return;let i=t.dataset.interruptor,a=!t.checked;if(a&&!await h(n(`interruptores.confirmarApagar`,{que:n(K[i].nombre)}),n(`interruptores.apagar`),!0))t.checked=!0;else{t.disabled=!0;try{await d(i,a),y(n(a?`interruptores.apagado`:`interruptores.prendido`,{que:n(K[i].nombre)}))}catch{t.checked=!a,y(n(`interruptores.noSePudo`),`error`)}await r()}}),await r()},q=e=>e.toLocaleString(t()),J=e=>new Date(e.length>10?e:`${e}T12:00:00`).toLocaleDateString(t(),{day:`numeric`,month:`short`}),be=e=>n({"en-linea":`admin.enLinea`,ausente:`admin.ausente`,"no-molestar":`admin.noMolestar`,invisible:`admin.invisible`}[e]),xe=e=>n({abierto:`admin.sinResponder`,respondido:`admin.respondida`,cerrado:`admin.resuelta`}[e]),Se=async()=>{let e=await M(),t=new Set([..._(),...e.keys()]);return(await T([...t])).map(t=>({...t,estado:e.get(t.id)??p(t.id)}))},Y=e=>{let[n,r,i]=e>=1024**3?[e/1024**3,`GB`,1]:e>=1024**2?[e/1024**2,`MB`,0]:[e/1024,`KB`,0];return`${n.toLocaleString(t(),{maximumFractionDigits:i})} ${r}`},Ce=e=>e>0&&e<.01?n(`admin.menosDeUno`):`${Math.round(e*100)}%`,we={"espacio-archivos":`admin.carpetaEspacio`,imagenes:`admin.carpetaImagenes`,avatares:`admin.carpetaAvatares`,audios:`admin.carpetaAudios`,chat:`admin.carpetaChat`,guardados:`admin.carpetaGuardados`},Te=e=>we[e]?n(we[e]):o(e),Ee=(e,t,r,i,a=``)=>{let o=r?t/r:0;return`
        <div class="adm-medida ${o>=.95?`is-lleno`:o>=.8?`is-casi`:``}">
            <span class="adm-medida-que"><b>${e}</b>${a?`<small>${a}</small>`:``}</span>
            <span class="adm-barra" role="meter" aria-valuemin="0" aria-valuemax="${r}" aria-valuenow="${t}" aria-label="${e}"><i style="width:${Math.max(Math.min(1,o)*100,t?.8:0)}%"></i></span>
            <span class="adm-medida-cuanto"><b>${i(t)}</b><small>${n(`admin.deTope`,{tope:i(r)})} · ${Ce(o)}</small></span>
        </div>
    `},De=e=>{let t=Object.entries(e).filter(([,e])=>e>0).sort((e,t)=>t[1]-e[1]),n=t.reduce((e,[,t])=>e+t,0);return t.map(([e,r])=>`
            <div class="adm-medida is-suave">
                <span class="adm-medida-que"><b>${Te(e)}</b></span>
                <span class="adm-barra"><i style="width:${Math.max(r/t[0][1]*100,.8)}%"></i></span>
                <span class="adm-medida-cuanto"><b>${Y(r)}</b><small>${Ce(r/n)}</small></span>
            </div>`).join(``)},X=(e,t,n=``,r=``)=>`
    <section class="adm-sec"${r?` id="${r}"`:``}>
        <header class="adm-sec-cab"><h3>${e}</h3>${n}</header>
        ${t}
    </section>
`,Z=e=>`<p class="admin-ayuda">${e}</p>`,Q=e=>`<span class="admin-contador">${e}</span>`,$=(e,t,n)=>`<div class="adm-cifra"><span>${e}</span><strong>${t}</strong><small>${n}</small></div>`,Oe=(e,t,n)=>`<li><button type="button" class="adm-fila" data-usuario-id="${e.id}">${g({id:e.id,usuario:e.usuario,avatarV:e.avatar_v,premium:e.premium},`avatar-mini`,!!n,n)}<span class="adm-fila-texto"><b>@${o(e.usuario)}</b><small>${t}</small></span></button></li>`,ke=e=>`
    <header class="adm-sec-cab"><h3>${n(`admin.conectados`)}</h3>${Q(e.length)}</header>
    ${e.length?`<ul class="adm-lista en-columnas">${e.map(e=>Oe(e,be(e.estado),e.estado)).join(``)}</ul>`:Z(n(`admin.nadieConectado`))}
`,Ae=e=>e.length?`<table class="admin-ranking">
            <thead><tr><th>#</th><th>${n(`admin.usuario`)}</th><th>${n(`admin.tiempo`)}</th><th>${n(`admin.dias`)}</th><th>${n(`admin.notas`)}</th><th>${n(`admin.mensajes`)}</th></tr></thead>
            <tbody>${e.map((e,t)=>`<tr class="admin-fila" data-usuario-id="${e.id}" tabindex="0"><td>${t+1}</td><td>@${o(e.usuario)} ${e.premium?c(`workspace_premium`,`admin-premium`):``}</td><td title="${k(e.segundos??0)}">${k(e.segundos??0,!0)}</td><td>${e.dias}</td><td>${e.notas}</td><td>${e.mensajes}</td></tr>`).join(``)}</tbody>
        </table>`:Z(n(`admin.sinActividad`)),je={salida:{nombre:`admin.salida`,ayuda:`admin.salidaAyuda`,formato:Y},cache:{nombre:`admin.cache`,ayuda:`admin.cacheAyuda`,formato:Y},base:{nombre:`admin.base`,ayuda:`admin.baseAyuda`,formato:Y},archivos:{nombre:`admin.archivos`,ayuda:`admin.archivosAyuda`,formato:Y},personas:{nombre:`admin.personasMes`,ayuda:`admin.personasMesAyuda`,formato:q},funciones:{nombre:`admin.funciones`,ayuda:`admin.funcionesAyuda`,formato:q}},Me=async a=>{let u=new AbortController,d=`<div class="vacio">${c(`sync`,`girando`)}<p>${n(`admin.cargando`)}</p></div>`;a.innerHTML=d;try{let e=await ae();if(e.esAdmin&&!e.desbloqueado&&!await he(a,e))return()=>{};a.innerHTML=d}catch{}let f;try{f=await re()}catch{return a.innerHTML=`<div class="vacio">${c(`error`,`vacio-icono`)}<p>${n(`admin.noCargo`)}</p></div>`,()=>{}}let[p,m,g,_,b]=await Promise.all([Se(),ee(!0),ce(),oe(),de()]);m.sort((e,t)=>Number(t.estado===`abierto`)-Number(e.estado===`abierto`));let[x,S,C]=document.documentElement.classList.contains(`modo-claro`)?[`#1f8a62`,`#b26a00`,`#1d7f97`]:[`#5FD4A0`,`#FFC86B`,`#7FD6E8`],w=f.activos_30d||1,T=f.por_dia.map(e=>J(e.dia)),E=(e,t,n)=>({nombre:e,color:t,valores:f.por_dia.map(n)}),D={"graf-activos":{dias:T,tipo:`linea`,series:[E(n(`admin.gActivos`),x,e=>e.activos)]},"graf-nuevos":{dias:T,tipo:`barras`,series:[E(n(`admin.gNuevos`),x,e=>e.nuevos)]},"graf-tiempo":{dias:T,tipo:`barras`,series:[E(n(`admin.gMinutos`),C,e=>Math.round((e.segundos??0)/60))]},"graf-uso":{dias:T,tipo:`linea`,series:[E(n(`admin.gNotasNuevas`),x,e=>e.notas),E(n(`admin.mensajes`),S,e=>e.mensajes)]},"graf-creado":{dias:T,tipo:`linea`,series:[E(n(`admin.notas`),x,e=>e.notas_texto??0),E(n(`admin.listas`),S,e=>e.listas??0),E(n(`admin.pizarrones`),C,e=>e.pizarrones??0)]}};if(_&&(D[`graf-ia`]={dias:_.ia_por_dia.map(e=>J(e.dia)),tipo:`barras`,series:[{nombre:n(`admin.gPedidosIa`),color:x,valores:_.ia_por_dia.map(e=>e.pedidos)}]}),b){let e=(e,t,n,r=`personas`)=>({nombre:t,color:n,valores:b[e].por_dia.map(e=>e[r])}),t=b.isla.por_dia.map(e=>J(e.dia));D[`graf-isla`]={dias:t,tipo:`linea`,series:[e(`isla`,n(`admin.gIsla`),x),e(`isla_guardar`,n(`admin.gIslaGuardar`),S),e(`isla_accion`,n(`admin.gIslaTocar`),C)]},D[`graf-espacio`]={dias:t,tipo:`linea`,series:[e(`espacio`,n(`admin.gEspacio`),x),e(`espacio`,n(`admin.gEspacioVeces`),S,`veces`)]}}let O=(e,t,r,i=``)=>`
        <div class="adm-graf">
            <header class="adm-sec-cab"><h3>${t}</h3><button type="button" class="btn-link" data-tabla="${e}">${n(`admin.verTabla`)}</button></header>
            ${Z(r)}${i}
            <div id="${e}"></div>
            <div class="admin-tabla" id="${e}-tabla" hidden></div>
        </div>`,A=m.filter(e=>e.estado===`abierto`),j=(e,t,n,r)=>`<li><button type="button" class="adm-fila" ${r}>${c(e)}<span class="adm-fila-texto"><b>${t}</b><small>${n}</small></span>${c(`chevron_right`,`adm-ir`)}</button></li>`,M=[...A.map(e=>j(`support_agent`,o(e.tema),`@${o(e.usuario??`?`)} · ${s(e.actualizadoEn)}`,`data-abrir-consulta="${e.id}"`)),...g.map(e=>j(`redeem`,n(`admin.regaloParaEntregar`),`@${o(e.de.usuario)} → @${o(e.para.usuario)} · ${s(e.creadoEn)}`,`data-pestana-ir="pagos"`)),...f.interesados_premium&&!f.compras.length?[j(`workspace_premium`,i(`admin.interesados`,f.interesados_premium),n(`admin.todaviaSinCompras`),`data-pestana-ir="pagos"`)]:[]],se=[$(n(`admin.cuentas`),q(f.usuarios),n(`admin.masEstaSemana`,{n:q(f.nuevos_7d)})),$(n(`admin.activosHoy`),q(f.activos_hoy),n(`admin.activosDetalle`,{semana:q(f.activos_7d),mes:q(f.activos_30d)})),$(`Premium`,q(f.premium),i(`admin.interesadosCorto`,f.interesados_premium)),$(n(`admin.notasMes`),q(f.notas_30d),n(`admin.notasDetalle`,{total:q(f.notas)})),$(n(`admin.mensajesMes`),q(f.mensajes_30d),i(`admin.grupos`,f.grupos)),$(n(`admin.usoPromedio`),k(f.segundos_30d/w,!0),n(`admin.usoDetalle`,{hoy:k(f.segundos_hoy,!0)}))].join(``),ue=e=>n(`admin.parteDelMes`,{p:Math.round(e/w*100)}),fe=e=>`<li><button type="button" class="adm-fila" ${e.usuario_id?`data-usuario-id="${e.usuario_id}"`:`disabled`}><span class="adm-fila-texto"><b>@${o(e.usuario??`?`)}</b><small>${o(e.producto)} · ${s(e.creada_en)}</small></span><span>${q(e.monto)} ${o(e.moneda)}</span></button></li>`,pe=e=>`
        <li><button type="button" class="adm-fila" data-consulta="${e.id}">
            <span class="adm-fila-texto"><b>${o(e.tema)}</b><small>@${o(e.usuario??`?`)} · ${s(e.actualizadoEn)} · ${o(e.info.sistema??``)} ${o(e.info.version??``)}</small></span>
            <span class="admin-estado admin-estado-${e.estado}">${xe(e.estado)}</span>
        </button></li>`,ge=e=>`
        <li class="adm-fila-doble" data-regalo="${e.id}">
            <button type="button" class="adm-fila" data-usuario-id="${e.de.id}"><span class="adm-fila-texto"><b>@${o(e.de.usuario)} → @${o(e.para.usuario)}</b><small>${e.mensaje?`“${o(e.mensaje)}” · `:``}${s(e.creadoEn)}</small></span></button>
            <button type="button" class="btn btn-primario btn-chico" data-entregar="${e.id}">${n(`admin.entregar`)}</button>
        </li>`,N=(e,t,n=0)=>`<button type="button" role="tab" class="adm-pestana" data-pestana="${e}" aria-selected="${e===`resumen`}">${t}${n?`<span class="adm-pestana-cuenta">${n}</span>`:``}</button>`,P=(e,t)=>`<div class="adm-panel" data-panel-admin="${e}" role="tabpanel"${e===`resumen`?``:` hidden`}>${t}</div>`;a.innerHTML=`
        <div class="admin adm">
            <nav class="adm-pestanas" role="tablist" aria-label="${n(`admin.secciones`)}">
                ${N(`resumen`,n(`admin.resumen`))}${N(`personas`,n(`admin.personas`))}${N(`soporte`,n(`admin.soporte`),A.length)}${N(`pagos`,n(`admin.pagos`),g.length)}${N(`supabase`,`Supabase`)}${N(`ia`,n(`admin.pepiIa`))}${N(`funciones`,n(`admin.islaYEspacio`))}${N(`sistema`,n(`admin.sistema`))}
            </nav>

            ${P(`resumen`,`
                <div class="adm-cifras">${se}</div>
                ${M.length?X(n(`admin.paraAtender`),`<ul class="adm-lista">${M.join(``)}</ul>`,Q(M.length)):``}
                <section class="adm-sec">${O(`graf-activos`,n(`admin.activosPorDia`),n(`admin.activosPorDiaAyuda`))}</section>
                <section class="adm-sec" data-supabase-corto></section>
                <section class="adm-sec" id="admin-conectados">${ke(p)}</section>
                ${X(n(`admin.losQueMas`),Ae(f.top.slice(0,5)),`<button type="button" class="btn-link" data-ver-todos>${n(`admin.verTodos`)}</button>`)}
            `)}

            ${P(`personas`,`
                <form class="adm-buscar" id="admin-buscar">
                    ${c(`search`)}<input type="search" id="admin-buscar-texto" placeholder="${n(`admin.buscarPersona`)}" autocomplete="off" maxlength="20" aria-label="${n(`admin.buscarPersona`)}">
                    <button type="submit" class="btn btn-secundario btn-chico">${n(`admin.verFicha`)}</button>
                </form>
                ${X(n(`admin.losQueMasMes`),Ae(f.top),`<button type="button" class="btn-link" data-ver-todos>${n(`admin.verTodos`)}</button>`)}
                <section class="adm-sec adm-grafs">
                    ${O(`graf-tiempo`,n(`admin.tiempoPorDia`),n(`admin.tiempoPorDiaAyuda`))}
                    ${O(`graf-nuevos`,n(`admin.nuevasPorDia`),n(`admin.nuevasPorDiaAyuda`))}
                    ${O(`graf-uso`,n(`admin.notasYMensajes`),n(`admin.notasYMensajesAyuda`))}
                    ${O(`graf-creado`,n(`admin.creadoPorDia`),n(`admin.creadoPorDiaAyuda`))}
                </section>
            `)}

            ${P(`soporte`,X(n(`admin.consultas`),m.length?`<ul class="adm-lista" id="admin-soporte">${m.map(pe).join(``)}</ul>`:Z(n(`admin.sinConsultas`)),Q(i(`admin.sinResponderN`,f.consultas_abiertas))))}

            ${P(`pagos`,`
                ${X(n(`admin.regalos`),g.length?`${Z(n(`admin.regalosAyuda`))}<ul class="adm-lista">${g.map(ge).join(``)}</ul>`:Z(n(`admin.sinRegalos`)),g.length?Q(g.length):``)}
                ${X(n(`admin.compras`),f.compras.length?`<ul class="adm-lista">${f.compras.map(fe).join(``)}</ul>`:Z(n(`admin.sinCompras`)))}
                ${f.interesados.length?X(n(`admin.interesadosTitulo`),`<ul class="adm-lista en-columnas">${f.interesados.map(e=>`<li><button type="button" class="adm-fila" data-usuario-id="${e.usuario_id}"><span class="adm-fila-texto"><b>@${o(e.usuario)}</b><small>${s(e.creado_en)}</small></span></button></li>`).join(``)}</ul>`,Q(f.interesados.length)):``}
            `)}

            ${P(`supabase`,``)}

            ${P(`ia`,_?`
                ${X(n(`admin.iaHoy`),`
                    ${Ee(n(`admin.iaPedidos`),_.ia_hoy,_.ia_cupo,q,i(`admin.personasHoy`,_.ia_personas_hoy))}
                    ${_.voz_cupo?Ee(n(`admin.iaVoz`),_.voz_hoy??0,_.voz_cupo,q,i(`admin.personasHoy`,_.voz_personas_hoy??0)):``}
                    ${Z(n(`admin.iaAyuda`))}`)}
                <section class="adm-sec">${O(`graf-ia`,n(`admin.iaPorDia`),n(`admin.iaPorDiaAyuda`))}</section>
                ${X(n(`admin.iaQuienes`),_.ia_quienes.length?`<ul class="adm-lista en-columnas">${_.ia_quienes.map(e=>Oe(e,n(`admin.iaDeCadaUno`,{hoy:e.hoy,semana:e.semana}))).join(``)}</ul>`:Z(n(`admin.iaNadie`)))}
            `:Z(n(`admin.iaNoCargo`)))}

            ${P(`funciones`,b?`
                <section class="adm-sec">
                    ${O(`graf-isla`,n(`admin.isla`),n(`admin.islaAyuda`),`
                        <div class="adm-cifras">
                            ${$(n(`admin.islaPrendida`),q(b.isla.personas_30d),`${n(`admin.semanaYHoy`,{semana:b.isla.personas_7d,hoy:b.isla.personas_hoy})} · ${ue(b.isla.personas_30d)}`)}
                            ${$(n(`admin.islaGuardaron`),q(b.isla_guardar.personas_30d),i(`admin.vecesMes`,b.isla_guardar.veces_30d))}
                            ${$(n(`admin.islaTocaron`),q(b.isla_accion.personas_30d),i(`admin.vecesMes`,b.isla_accion.veces_30d))}
                        </div>`)}
                </section>
                <section class="adm-sec">
                    ${O(`graf-espacio`,n(`admin.espacio`),n(`admin.espacioAyuda`),`
                        <div class="adm-cifras">
                            ${$(n(`admin.espacioEntraron`),q(b.espacio.personas_30d),ue(b.espacio.personas_30d))}
                            ${$(n(`admin.estaSemana`),q(b.espacio.personas_7d),n(`admin.nHoy`,{n:b.espacio.personas_hoy}))}
                            ${$(n(`admin.espacioVeces`),q(b.espacio.veces_30d),b.espacio.personas_30d?n(`admin.porPersona`,{n:(b.espacio.veces_30d/b.espacio.personas_30d).toLocaleString(t(),{maximumFractionDigits:1})}):``)}
                        </div>`)}
                </section>
            `:Z(n(`admin.funcionesNoCargo`)))}

            ${P(`sistema`,`
                ${ve()}
                ${e.admin?.length?X(n(`admin.novedades`,{version:o(e.version)}),`<ul class="adm-novedades">${e.admin.map(e=>`<li>${o(e)}</li>`).join(``)}</ul>`):``}
            `)}
        </div>
    `,ye(a);let F=new Map,I=e=>{F.get(e)?.();let t=a.querySelector(`#${e}`);t&&F.set(e,R(t,{series:D[e].series,etiquetas:D[e].dias,tipo:D[e].tipo}))};Object.keys(D).forEach(I);let L=null,B=!0,V=()=>{let e=l(`[data-supabase-corto]`,a),t=l(`[data-panel-admin="supabase"]`,a);if(!e||!t)return;let r=L?.plan??ne(),u=!!L?.mes.dias,d=te(r,{base:_?.db_bytes,archivos:_?.archivos_bytes,personas:f.activos_30d,salida:u?L.mes.salida:null,cache:u?L.mes.cache:null,funciones:u?L.mes.funciones:null}).map(e=>Ee(n(je[e.cosa].nombre),e.valor,e.tope,je[e.cosa].formato,n(je[e.cosa].ayuda))),p=n(r===`free`?`admin.planGratis`:`admin.planPro`);if(e.innerHTML=`
            <header class="adm-sec-cab"><h3>Supabase</h3>${Q(p)}<button type="button" class="btn-link" data-pestana-ir="supabase">${n(`admin.verTodo`)}</button></header>
            ${d.slice(0,3).join(``)}`,t.innerHTML=`
            <section class="adm-sec">
                <header class="adm-sec-cab">
                    <h3 class="adm-plan">${p}</h3><span class="admin-contador">${B?n(`admin.leyendo`):L?n(`admin.leidoHace`,{cuando:s(L.leido)}):n(`admin.sinConectar`)}</span>
                    ${L?`<button type="button" class="btn-link" data-releer ${B?`disabled`:``}>${n(`admin.actualizar`)}</button>`:``}
                    <button type="button" class="btn-link" data-pagina-supabase>${n(`admin.verEnSupabase`)}</button>
                </header>
                ${Z(n(r===`free`?`admin.planGratisAyuda`:`admin.planProAyuda`))}
                ${d.join(``)}
                ${!B&&!L?`<div class="adm-falta">${c(`link_off`)}<span><b>${n(`admin.faltaConectar`)}</b><small>${n(`admin.faltaConectarAyuda`)}</small></span></div>`:``}
            </section>
            ${u?`
                <section class="adm-sec">${O(`graf-salida`,n(`admin.salidaPorDia`),n(`admin.salidaPorDiaAyuda`))}</section>
                ${X(n(`admin.queSeBaja`),De(L.porCarpeta)||Z(n(`admin.nadaBajado`)),Q(i(`admin.ultimosDias`,L.mes.dias)))}
            `:``}
            ${_?X(n(`admin.queOcupa`),De(_.archivos_por_carpeta),Q(Y(_.archivos_bytes))):``}
            ${L?.fallas.length?`<details class="adm-fallas"><summary>${n(`admin.partesSinLeer`)}</summary><ul>${L.fallas.map(e=>`<li>${o(e)}</li>`).join(``)}</ul></details>`:``}`,u){let e=L.dias.filter(e=>e.pedidos>0),t=e=>Math.round(e/1024**2);D[`graf-salida`]={dias:e.map(e=>J(e.hasta)),tipo:e.length>1?`linea`:`barras`,series:[{nombre:n(`admin.gArchivos`),color:x,valores:e.map(e=>t(e.archivos))},{nombre:n(`admin.gBase`),color:S,valores:e.map(e=>t(e.api??0))},{nombre:n(`admin.gCache`),color:C,valores:e.map(e=>t(e.cache))}]},I(`graf-salida`)}},H=async(e=!1)=>{B=!0,V(),L=await me(e).catch(()=>null)??L,B=!1,!u.signal.aborted&&a.querySelector(`.adm`)&&V()};H();let U=e=>{a.querySelectorAll(`[data-pestana]`).forEach(t=>t.setAttribute(`aria-selected`,String(t.dataset.pestana===e))),a.querySelectorAll(`[data-panel-admin]`).forEach(t=>t.hidden=t.dataset.panelAdmin!==e),a.querySelector(`[data-pestana="${e}"]`)?.scrollIntoView({block:`nearest`,inline:`nearest`})};l(`#admin-buscar`,a).addEventListener(`submit`,async e=>{e.preventDefault();let t=l(`#admin-buscar-texto`,a).value.trim().replace(/^@/,``).toLowerCase();if(!t)return;let r=await _e(t);r?G(r):y(n(`admin.nadieConUsuario`,{usuario:t}),`error`)}),a.addEventListener(`keydown`,e=>{let t=e.target.closest(`tr[data-usuario-id]`);t&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),G(t.dataset.usuarioId))},{signal:u.signal}),a.addEventListener(`click`,async e=>{let t=e.target,i=t.closest(`[data-tabla]`);if(i){let e=i.dataset.tabla,t=l(`#${e}-tabla`,a);t.hidden=!t.hidden,t.hidden||(t.innerHTML=z(D[e].dias,D[e].series)),i.textContent=n(t.hidden?`admin.verTabla`:`admin.ocultarTabla`);return}let o=t.closest(`[data-entregar]`);if(o){let e=g.find(e=>e.id===o.dataset.entregar);if(!e||!await h(n(`admin.entregarPregunta`,{usuario:e.para.usuario}),n(`admin.entregar`)))return;o.disabled=!0;try{await le(e.id),o.textContent=n(`admin.entregado`),y(n(`admin.yaEsPremium`,{usuario:e.para.usuario}))}catch(e){o.disabled=!1,y(e instanceof Error?e.message:n(`admin.noSePudoEntregar`),`error`)}return}if(t.closest(`[data-ver-todos]`))return void Ne();if(t.closest(`[data-releer]`))return void H(!0);if(t.closest(`[data-pagina-supabase]`))return void r(L?.pagina??`https://supabase.com/dashboard/org/_/usage`);let s=t.closest(`[data-pestana], [data-pestana-ir]`);if(s)return U(s.dataset.pestana??s.dataset.pestanaIr);let c=t.closest(`[data-abrir-consulta]`);if(c)return a.querySelector(`#admin-soporte [data-consulta="${c.dataset.abrirConsulta}"]`)?.click();let u=t.closest(`[data-usuario-id]`);if(u)return G(u.dataset.usuarioId);let d=t.closest(`[data-consulta]`),f=d&&m.find(e=>e.id===d.dataset.consulta);f&&Pe(f,e=>{f.estado=e;let t=d.querySelector(`.admin-estado`);t&&(t.className=`admin-estado admin-estado-${e}`,t.textContent=xe(e))},()=>{m.splice(m.indexOf(f),1),d.closest(`li`)?.remove()})},{signal:u.signal});let W=0,K=v(async()=>{let e=++W,t=await Se(),n=a.querySelector(`#admin-conectados`);n&&e===W&&(n.innerHTML=ke(t))}),be=window.setInterval(()=>{let e=++W;Se().then(t=>{let n=a.querySelector(`#admin-conectados`);n&&e===W&&(n.innerHTML=ke(t))})},2e4);return()=>{u.abort(),F.forEach(e=>e()),K(),window.clearInterval(be),ie()}},Ne=async()=>{let e;try{e=await D()}catch(e){return y(e instanceof Error?e.message:`No se pudo cargar la lista de usuarios.`,`error`)}let t=document.createElement(`dialog`);t.className=`dialogo admin-todos`,t.innerHTML=`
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
            <tr class="admin-fila" data-usuario-id="${e.id}" tabindex="0"><td>${t+1}</td><td>@${o(e.usuario)} ${e.premium?c(`workspace_premium`,`admin-premium`):``}</td><td title="${k(e.segundos??0)}">${k(e.segundos??0,!0)}</td><td>${e.dias}</td><td>${e.notas}</td><td>${e.mensajes}</td><td>${s(e.creado_en)}</td><td>${e.ultima_conexion?s(e.ultima_conexion):`—`}</td></tr>`).join(``)||`<tr><td colspan="8" class="admin-ayuda">No hay nadie con ese nombre.</td></tr>`};i(),n.addEventListener(`input`,i),r.addEventListener(`change`,i);let a=()=>m(t);t.addEventListener(`click`,e=>{let n=e.target;if(n===t||n.closest(`[data-cerrar]`))return a();let r=n.closest(`[data-usuario-id]`);r&&G(r.dataset.usuarioId)}),t.addEventListener(`keydown`,e=>{let t=e.target.closest(`[data-usuario-id]`);t&&e.key===`Enter`&&G(t.dataset.usuarioId)}),t.addEventListener(`cancel`,e=>{e.preventDefault(),a()}),t.showModal(),n.focus()},Pe=async(e,t,n)=>{let r=document.createElement(`dialog`);r.className=`dialogo dialogo-chat dialogo-ayuda`,document.body.appendChild(r);let i=await S(e.id);r.innerHTML=`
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
    `;let a=l(`#admin-mensajes`,r),u=l(`#admin-texto`,r),d=()=>m(r);r.addEventListener(`click`,async i=>{let a=i.target;if(a===r||a.closest(`[data-cerrar]`))return d();if(a.closest(`[data-ver-ficha]`))return G(e.usuarioId);if(a.closest(`[data-borrar-consulta]`)){if(!await h(`¿Borrar la consulta «${e.tema}» de @${e.usuario??`?`}? Se van todos sus mensajes, también para esa persona.`,`Borrar`,!0))return;try{await C(e.id),n?.(),y(`Listo, borré la consulta.`),d()}catch(e){y(e instanceof Error?e.message:`No se pudo borrar la consulta.`,`error`)}return}let o=a.closest(`[data-borrar-mensaje]`)?.closest(`[data-mensaje]`);if(o){if(!await h(`¿Borrar este mensaje? Deja de verse también para esa persona.`,`Borrar`,!0))return;try{await w(o.dataset.mensaje),o.remove(),y(`Listo, borré el mensaje.`)}catch(e){y(e instanceof Error?e.message:`No se pudo borrar el mensaje.`,`error`)}return}let s=a.closest(`[data-resolver]`);if(s&&!s.disabled){s.disabled=!0;try{await x(e.id),s.classList.add(`is-hecho`),s.innerHTML=`${c(`check_circle`)} Resuelta`,t?.(`cerrado`),y(`Consulta marcada como resuelta.`),window.setTimeout(d,700)}catch{s.disabled=!1,y(`No se pudo marcar como resuelta. Probá de nuevo.`,`error`)}}}),r.addEventListener(`cancel`,e=>{e.preventDefault(),d()}),l(`#admin-form`,r).addEventListener(`submit`,async t=>{t.preventDefault();let n=u.value.trim();if(n){u.value=``;try{await b(e.id,n),a.insertAdjacentHTML(`beforeend`,`<div class="mensaje mensaje-mio"><p class="mensaje-texto">${o(n)}</p><span class="mensaje-hora">recién</span></div>`),a.scrollTop=a.scrollHeight}catch(e){y(e instanceof Error?e.message:`No se pudo responder.`,`error`)}}}),r.showModal(),a.scrollTop=a.scrollHeight,u.focus()};export{Pe as abrirConsultaAdmin,Me as montarAdmin};