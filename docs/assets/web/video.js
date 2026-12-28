// El video arranca solo y en silencio al llegar, y se frena al irse. En equipos justos, con ahorro de datos o en la vista simple queda la foto con el botón.
(function(){const B=document.body;document.querySelectorAll('.cine').forEach(c=>{const b=c.nextElementSibling.querySelector('.oir');let v=null,oye=false;
 const pone=()=>{if(v)return v;v=document.createElement('video');v.playsInline=true;v.muted=true;v.loop=true;v.preload='auto';v.src=c.dataset.v;v.setAttribute('aria-label',c.querySelector('img').alt);v.style.opacity=0;v.addEventListener('playing',()=>{v.style.opacity=1},{once:true});c.appendChild(v);return v};
 const solo=()=>!B.classList.contains('ahorra')&&!B.classList.contains('quieto')&&!(navigator.connection&&navigator.connection.saveData);
 b.onclick=()=>{pone();oye=true;v.muted=false;v.loop=false;v.controls=true;v.currentTime=0;v.play();b.hidden=true;v.focus()};c.onclick=()=>{if(!oye)b.click()};
 new IntersectionObserver(x=>{const ve=x[x.length-1].isIntersecting;if(ve){if(oye)return;if(solo()){pone().play().catch(()=>{})}}else if(v)v.pause()},{threshold:.35}).observe(c)});
})();
