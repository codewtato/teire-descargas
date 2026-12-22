import{I as e}from"./escritorio-CkYdi52Q.js";import{c as t,r as n,t as r}from"./pepi-MIguq4ff.js";import{s as i}from"./util-DIg6D4Fo.js";import{t as a}from"./pepiVacios-Ds_1dpy7.js";var o=o=>{document.body.style.background=`#0B0B0C`,document.body.style.color=`#F4EFE6`,o.innerHTML=`<main class="pepi-galeria">
        <h1>${e(`pepi.galeria.titulo`)}</h1>
        <p>${e(`pepi.galeria.ayuda`)}</p>
        <h2>${e(`pepi.galeria.tamanos`)}</h2>
        <div class="pepi-fila"><div class="pepi-grande" data-grande></div><div class="pepi-grande" data-brillo></div><div class="pepi-mini" data-mini></div></div>
        <h2>${e(`pepi.galeria.caras`)}</h2><div class="pepi-grilla" data-caras></div>
        <h2>${e(`pepi.galeria.gestos`)}</h2><div class="pepi-grilla" data-gestos></div>
        <p class="inicio-sub" data-pepi="atento">${e(`pepi.galeria.vacio`)}</p>
        <h2>${e(`pepi.galeria.vacios`)}</h2>
        <div class="pepi-vacios">
            <div class="vacio">${i(`bookmarks`,`vacio-icono`)}<p>${e(`pepi.galeria.vacio`)}</p></div>
            <div class="vacio">${i(`search`,`vacio-icono`)}<p>${e(`pepi.galeria.vacioBusqueda`)}</p></div>
            <div class="vacio">${i(`group_add`,`vacio-icono`)}<p>${e(`pepi.galeria.vacioAmigos`)}</p></div>
        </div>
    </main>`,a();let s=e=>o.querySelector(e),c=e(`pepi.etiqueta`),l=[t(s(`[data-grande]`),{etiqueta:c,sonidos:!0}),t(s(`[data-brillo]`),{brillo:!0,etiqueta:c}),t(s(`[data-mini]`),{chico:!0,etiqueta:c})],u=(e,n,r)=>{let i=document.createElement(`button`);i.type=`button`,i.className=`pepi-ficha`,i.innerHTML=`<div></div><span>${n}</span>`,s(e).appendChild(i);let a=t(i.firstElementChild,{estatico:!0});return i.addEventListener(`click`,r),a};for(let t of r)u(`[data-caras]`,e(`pepi.cara.${t}`),()=>l.forEach(e=>e.temp(t,3500))).fijar(t);for(let t of n)u(`[data-gestos]`,e(`pepi.gesto.${t}`),()=>l.forEach(e=>e.gesto(t)));let d=new URLSearchParams(location.search),f=n.find(e=>e===d.get(`gesto`)),p=r.find(e=>e===d.get(`cara`));f?l.forEach(e=>e.gesto(f,6e5)):p&&l.forEach(e=>e.fijar(p))};export{o as pantallaPepi};