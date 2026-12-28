(function(){
 const EN=document.documentElement.lang==='en',B=document.body,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
 const q=()=>B.classList.contains('quieto'),cl=v=>Math.min(1,Math.max(0,v)),sua=x=>x*x*(3-2*x);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||/vista=simple/.test(location.search))B.classList.add('quieto');
 const nav=$('#menu'),ab=$('.ab'),menu=v=>{nav.classList.toggle('ver',v);ab.setAttribute('aria-expanded',v)};
 ab.onclick=()=>menu(!nav.classList.contains('ver'));$$('a',nav).forEach(a=>a.onclick=()=>menu(false));addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});document.addEventListener('click',e=>{if(!e.target.closest('.m-b'))menu(false)});
 $('.aa').onclick=e=>{menu(false);const donde=[...document.querySelectorAll('main section')].find(x=>x.getBoundingClientRect().bottom>innerHeight*.5);B.classList.toggle('quieto');e.target.textContent=q()?EN?'Back to the animated view':'Volver a la vista con animaciones':EN?'Simple view, no animations':'Vista simple, sin animaciones';medir();if(donde)window.scrollTo({top:donde.getBoundingClientRect().top+scrollY,behavior:'instant'});tick()};
 /* Para que ande en cualquier equipo: medir la página después de tocarla obliga al navegador a recalcular todo en el momento. Por eso el lugar de cada sección
    se mide una vez (y de nuevo solo si algo cambia de tamaño), y un valor se escribe solo si cambió. */
 let sy=scrollY;addEventListener('scroll',()=>{sy=scrollY},{passive:true,capture:true});
 const geo=new Map(),lugar=e=>{let g=geo.get(e);if(!g){const r=e.getBoundingClientRect();sy=scrollY;geo.set(e,g={y:r.top+sy,h:r.height})}const top=g.y-sy;return{top,bottom:top+g.h,height:g.h}};
 if(window.ResizeObserver){const o=new ResizeObserver(()=>geo.clear());o.observe(B);document.querySelectorAll('main section').forEach(x=>o.observe(x))}
 // lo que flota o gira en una sección que no se ve, se queda quieto
 if(window.IntersectionObserver){const o=new IntersectionObserver(x=>x.forEach(i=>i.target.classList.toggle('lejos',!i.isIntersecting)),{rootMargin:'25% 0px'});document.querySelectorAll('main section').forEach(x=>o.observe(x))}
 const puesto=new WeakMap(),pone=(e,k,v)=>{let m=puesto.get(e);if(!m)puesto.set(e,m={});if(m[k]!==v){m[k]=v;e.style.setProperty(k,v)}};
 const hx=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)/255),mz=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),mzp=(a,b,t)=>a.map((c,i)=>mz(c,b[i],t)),css=c=>'rgb('+c.map(v=>Math.round(v*255)).join(',')+')';
 /* la palabra «teire» dibujada con un solo trazo: cada letra se ensancha según g (0 a 1) */
 const marcas=$$('svg[data-marca]').map(s=>{s.innerHTML='<g fill="none" stroke="'+s.dataset.marca+'" stroke-linecap="round" stroke-linejoin="round"><path/><path/><path/><path/><path/></g><circle fill="'+s.dataset.marca+'"/>';return {s,ps:$$('g path',s),pu:$('circle',s),g:[.5,.5,.5,.5,.5],m:null}});
 function letras(M){
  const cel=innerWidth<=820,ANCHO=cel?560:900,tr=M.g.map((g,i)=>i===1||i===4?10+g*14:11+g*(cel?22:26)),sep=cel?16:22;
  let w=M.g.map((g,i)=>i===2?tr[i]:[46,60,0,38,60][i]+g*(cel?92:[190,130,0,170,130][i]));const libre=ANCHO-sep*4-tr[2],sum=w.reduce((a,b,i)=>i===2?a:a+b,0);w=w.map((v,i)=>i===2?v:v*libre/sum);
  let x=0;M.c=[];
  w.forEach((a,i)=>{const s=tr[i],h=s/2,p=M.ps[i],xl=x+h,xr=x+a-h,rx=(a-s)/2,cx=x+a/2,ry=50-h;let d='';
   if(i===0){const v=x+Math.max(a*.34,s*.9),r=Math.min(26,xr-v);d=`M${v} ${-148+h}V${-h-r}Q${v} ${-h} ${v+r} ${-h}H${xr}M${xl} ${-100+h}H${xr}`;}
   else if(i===1||i===4)d=`M${xl} -50H${xr}A${rx} ${ry} 0 0 0 ${xl} -50A${rx} ${ry} 0 0 0 ${cx+rx*.8} ${-50+ry*.62}`;
   else if(i===2){d=`M${cx} ${-100+h}V${-h}`;M.pu.setAttribute('cx',cx);M.pu.setAttribute('cy',-116-s*.62);M.pu.setAttribute('r',s*.6)}
   else d=`M${xl} ${-100+h}V${-h}M${xl} -46Q${xl+2} ${-100+h} ${xr} ${-100+h}`;
   p.setAttribute('d',d);p.setAttribute('stroke-width',s);M.c.push(cx/ANCHO);x+=a+sep});
  M.s.setAttribute('viewBox',`0 -166 ${ANCHO} 168`);
 }
 let raton=null;addEventListener('pointermove',e=>{if(e.pointerType!=='touch')raton=[e.clientX,e.clientY]},{passive:true});
 let avL=0;
 function mover(t){for(const M of marcas){if(M.sec===undefined)M.sec=M.s.closest('main section');if(M.sec){const l=lugar(M.sec);if(l.bottom<-80||l.top>innerHeight+80)continue;if(M.sec.id==='inicio'&&!q()&&(avL<.31||avL>.57))continue}if(ahorra&&t-(M.t||0)<45)continue;M.t=t;const r=M.s.getBoundingClientRect();if(r.bottom<-80||r.top>innerHeight+80)continue;
  let f=.5+.42*Math.sin(t/1900+sy/520);if(raton&&Math.abs(raton[1]-(r.top+r.height/2))<innerHeight*.42)f=(raton[0]-r.left)/r.width;
  const ini=[.12,.33,.5,.66,.88];M.g=M.g.map((g,i)=>g+((q()?.5:Math.exp(-Math.pow((ini[i]-f)*3.1,2)))-g)*(q()?1:.09));letras(M)}}
 const escs=$$('[data-esc]').map(e=>({e,cond:$$('[data-desde]',e)})),secs=$$('[data-luz]'),isl=$('#isl');
 function islaMide(p){const ab=q()||p>=.16,v=$('.vi.on',isl)||$('.vi',isl),c=innerWidth<=820,an=Math.min(640,isl.parentElement.offsetWidth),b=c?54:64;isl.style.setProperty('--iw-a',an+'px');isl.style.setProperty('--iw',(ab?an:Math.min(c?270:470,an))+'px');isl.style.setProperty('--ih',(ab?b+v.offsetHeight:b)+'px')}
 let pal=null;
 /* H: luz(sección) da los colores, escena(id,p,e,r,vh) mueve, cuadro(t,dt) dibuja, medir() */
 // solo la portada (al empezar) y el final usan --p en sus estilos; avisarle a las demás obligaba a recalcular la sección entera en cada cuadro
 const USA={inicio:p=>Math.min(p,.08),fin:p=>q()?p:Math.max(p,.6)};
 function tick(){const vh=innerHeight;let i=0;secs.forEach((s,k)=>{if(lugar(s).top<vh*.7)i=k});
  pal=H.luz(secs[i]);if(i){const k=cl((vh*.7-lugar(secs[i]).top)/(vh*.3));if(k<1)pal=mzp(H.luz(secs[i-1]),pal,sua(k))}
  for(const {e,cond} of escs){const r=lugar(e);if(!q()&&(r.bottom<-vh||r.top>vh*2))continue;
   const p=q()?parseFloat(e.dataset.quieto||1):cl(-r.top/Math.max(1,r.height-vh));if(USA[e.id])pone(e,'--p',USA[e.id](p).toFixed(4));
   cond.forEach(x=>x.classList.toggle('on',p>=+x.dataset.desde&&p<+x.dataset.hasta));H.escena(e.id,p,e,r,vh)}
  H.fondo&&H.fondo()}
 /* «Agentes de IA» en el celular: primero se acorta la carta que no entra, después el texto, y Pepi usa el lugar que queda */
 const agS=$('#agentes'),agP=$('.pantalla',agS),agT=$('.soles',agS),agF=$('#fan'),agC=$$('.plan',agF),agX=$$('.sol',agT);
 function cartas(){agS.classList.remove('breve');agC.forEach(c=>c.classList.remove('corta'));agP.style.removeProperty('--pz');agF.style.zoom='';window.lugarPepi=0;if(q()||innerWidth>820)return;
  agS.classList.add('mide');const A=agP.offsetHeight,min=Math.max(180,A*.3),pide=i=>agT.getBoundingClientRect().top-agT.parentElement.getBoundingClientRect().top+agX[i].offsetHeight+agC[i].offsetHeight+34,todas=()=>Math.max(...agC.map((c,i)=>pide(i)));
  agC.forEach((c,i)=>c.classList.toggle('corta',A-pide(i)<min));if(A-todas()<min)agS.classList.add('breve');
  const n=todas(),z=Math.min(A*.37+30,Math.max(150,A-n));if(n+z>A+1){const c=Math.max(...agC.map(c=>c.offsetHeight));agF.style.zoom=Math.max(.6,(c-(n+z-A))/c)}
  agS.classList.remove('mide');agP.style.setProperty('--pz',z+'px');window.lugarPepi=z}
 function medir(){geo.clear();marcas.forEach(letras);cartas();H.medir()}
 /* El ritmo: fluido mientras la usás; si no tocás nada por 5 s (o si la compu o el celular van justos) dibuja la mitad de cuadros, y a los 90 s descansa.
    Al mover el mouse, tocar o bajar, vuelve en el acto. Se ve igual y gasta mucho menos. */
 // sin placa de video (o con la placa bloqueada) el navegador dibuja todo con el procesador: ahí el fondo y Pepi van más despacio y el scroll queda libre
 const sinPlaca=(()=>{try{const x=document.createElement('canvas').getContext('webgl',{failIfMajorPerformanceCaveat:true});if(!x)return true;const e=x.getExtension('WEBGL_lose_context');if(e)e.loseContext();return false}catch(e){return true}})();
 let ahorra=sinPlaca,luzT=0;if(sinPlaca)B.classList.add('ahorra','sin-placa');
 let ult=0,toque=performance.now(),costo=0,justa=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4;const usa=()=>{toque=performance.now()};
 ['pointermove','pointerdown','scroll','keydown','touchmove'].forEach(x=>addEventListener(x,usa,{passive:true,capture:true}));
 function bucle(t){requestAnimationFrame(bucle);if(document.hidden||q())return;const quieta=t-toque;if(quieta>9e4)return;
  const paso=justa||quieta>5e3?.031:.012,dt=Math.min(.4,(t-ult)/1000);if(dt<paso)return;ult=t;
  const a=performance.now();mover(t);H.cuadro(t,dt);costo+=(performance.now()-a-costo)*.04;if(costo>9)justa=true;if((justa||g&&g.pesado>2)&&!ahorra){ahorra=true;B.classList.add('ahorra')}}
 let pend=false;addEventListener('scroll',()=>{if(!pend){pend=true;requestAnimationFrame(()=>{pend=false;tick();if(q()&&H.quieto)H.quieto()})}},{passive:true});
 const todo=()=>{medir();tick();if(q()){mover(0);if(H.quieto)H.quieto()}};
 function arrancar(){const piel=$('#piel'),fuera=()=>piel&&piel.classList.add('ya');if(scrollY>innerHeight*.02||q())piel&&piel.remove();else{addEventListener('scroll',fuera,{once:true,passive:true});requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(fuera,1900)))}let anchoV=innerWidth,altoV=innerHeight;addEventListener('resize',()=>{const barra=innerWidth===anchoV&&innerWidth<=820&&Math.abs(innerHeight-altoV)<160;anchoV=innerWidth;if(barra){geo.clear();H.medir();tick();return}altoV=innerHeight;todo()});todo();document.fonts.ready.then(todo);requestAnimationFrame(bucle)}

 const cv=$('#luz'),cielo=$('.cielo');let gl=null,U={};
 try{gl=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:false});
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o},P=gl.createProgram();
  gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`
  // en muchos celulares mediump son 16 bits: el ruido se queda sin decimales y el fondo sale a rayas
#ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
#else
  precision mediump float;
#endif
  uniform vec2 r;uniform float t,s,gr;uniform vec3 a,b,c;
  float h(vec2 p){p=floor(mod(p+.5,289.));vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float f(vec2 p){return n(p)*.55+n(p*2.1+3.)*.3+n(p*4.3)*.15;}
  void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=u*vec2(r.x/r.y,1.)*1.15;p.y+=s*.55;
   float g=f(p*1.3+vec2(t*.05,-t*.03));vec2 w=vec2(g,f(p*1.2-t*.04+7.));
   float k=f(p*1.05+w*2.2+t*.03);float l=f(p*.9-w*1.7+19.);
   float m1=smoothstep(.46,.86,k),m2=smoothstep(.5,.88,l);
   float pl=.86+.14*sin((u.x+w.x*.35)*46.);
   vec3 col=mix(a,b,m1*.85*pl);col=mix(col,c,m2*.8*pl);
   col+=(h(floor(gl_FragCoord.xy)+floor(fract(t)*61.)*vec2(7.,13.))-.5)*gr;gl_FragColor=vec4(col,1.);}`));
  gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const A=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(A);gl.vertexAttribPointer(A,2,gl.FLOAT,false,0,0);
  for(const k of ['r','t','s','a','b','c','gr'])U[k]=gl.getUniformLocation(P,k);
 }catch(e){gl=null;cv.style.display='none'}
 function pintar(t){if(!gl)return;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.r,cv.width,cv.height);gl.uniform1f(U.t,t/1000);gl.uniform1f(U.gr,sinPlaca?.012:.028);gl.uniform1f(U.s,sy/innerHeight*.35);gl.uniform3fv(U.a,pal[0]);gl.uniform3fv(U.b,pal[1]);gl.uniform3fv(U.c,pal[2]);gl.drawArrays(gl.TRIANGLES,0,3)}

 const ruedas=$$('.rueda').map(r=>({r,a:r.parentElement,t:$$('.ta',r)})),nums=$$('.numeros strong'),numS=$('#numeros');
 let nCosa=0;
 // gira la rueda entera, no cada tarjeta: es la misma cuenta, pero el navegador mueve una sola pieza
 const gira=(r,gi)=>{const v='translateY(var(--baja,9svh)) rotateX(-17deg) rotateZ(-8deg) rotateY('+gi.toFixed(2)+'deg)';if(r._g!==v){r._g=v;r.style.transform=v}};
 // cada tarjeta se oscurece al alejarse; en equipos justos, con una sombra encima, que no obliga a redibujarla
 const alumbra=(t,l)=>{if(!ahorra){const v='brightness('+l.toFixed(2)+')';if(t._l!==v){t._l=v;t.style.filter=v}return}
  if(!t._s){t.style.filter='';t._s=document.createElement('i');t._s.className='som';t.appendChild(t._s)}const v=(1-l).toFixed(2);if(t._l!==v){t._l=v;t._s.style.opacity=v}};
 const apaga=()=>ruedas.forEach(o=>{if(o.a.classList.contains('vis'))o.a.classList.remove('vis')});
 function anillo(p,r,vh,min){const f=cl(p)*8,n=Math.min(7,Math.floor(f)),g=n+(n<7?sua(cl((f-n-.7)/.3)):0),en=sua(cl((vh*.5-r.top)/(vh*.5)))*sua(cl((r.bottom-vh*.6)/(vh*.4)));nCosa=Math.min(7,Math.round(g));
  ruedas.forEach((o,a)=>{o.a.classList.toggle('vis',en>.01);pone(o.a,'--en',en.toFixed(3));const gi=-g*45+(1-en)*-70;gira(o.r,gi);
   o.t.forEach((t,k)=>{const c=Math.cos((k*45+gi)*Math.PI/180);t.style.visibility=(c>=0)===!!a?'':'hidden';alumbra(t,min+(1-min)*Math.pow((c+1)/2,1.4))})})}
 function pesos(vh,min,max){if(q())return;const s=lugar(numS);if(s.top>vh||s.bottom<0)return;const pa=justa||cel?40:13;nums.map(n=>{const r=lugar(n);return Math.abs(r.top+r.height/2-vh/2)/(vh*.5)}).forEach((d,i)=>pone(nums[i],'--gr',String(Math.round((max-cl(d)*(max-min))/pa)*pa)))}
 const LUZ={app:['#0B0B0C','#151517','#111113'],noche:['#070B0A','#0E3B2C','#16324F'],verde:['#07110D','#14694A','#1C5E6E'],violeta:['#0D0A18','#4B2F9A','#1E6C74'],crema:['#F4EFE6','#FBE2C4','#D5EBDC'],brasa:['#0E0907','#B24A1E','#6B2447'],
  p0:['#DDF3E4','#F6E9B4','#A9E4CB'],p1:['#FFC24D','#FFE59A','#FF9E7A'],p2:['#FF8F6B','#FFC9A8','#FFE07A'],p3:['#8E7BF0','#C3B5FF','#7FC8F0'],p4:['#141B3A','#33417C','#5B3F86'],
  c0:['#0B1030','#2B3FA8','#7A2E8C'],c1:['#FFD56B','#FFEBB0','#FFB07A'],c2:['#0C5B44','#1C8C68','#0A3F5C'],c3:['#F3C9BC','#FFE6C9','#E8B9DC'],c4:['#1C1140','#5A2FB0','#1E6C94'],c5:['#C9E9DA','#F1F3C4','#A5DCEB'],c6:['#7A1F3A','#D9523C','#5B1C6A'],c7:['#CFE4F6','#E9DCFA','#BFEBDD'],
  u0:['#7FE0B4','#A6ECCB','#5FD4A0'],u1:['#FFCF5A','#FFE08F','#FFBD4A'],u2:['#93CCF6','#B9E0FB','#7DBCF3'],u3:['#FF9E84','#FFBBA5','#FF8A78'],
  lila:['#C3B2FA','#D0C3FC','#B6A3F7'],menta:['#8FE3BF','#A6ECCD','#7CDAB1'],amarillo:['#FFD15C','#FFDC84','#FFC548']};
 const TIN={lona:['#0B0B0C','#0D0D0E','#101012','#141416','#1B1B1E','#232327'],menta:['#8FE6FF','#56E0CF','#3FDA92','#74E86C','#B4EC4E','#E4EC4A'],flor:['#FF8CC6','#FF8F6B','#FFC94A','#D3F24C','#62E58C','#31D3B4'],foco:['#82E6F7','#78AAFF','#8D7BFF','#B66BF6','#EE7BE0','#FFB3C9'],sol:['#FFE34F','#FFC63A','#FF9D3A','#FF7259','#FF62AA','#FFA95E'],
  mar:['#9AF0E0','#45CFD8','#3C9BF0','#5B6BF2','#8E6BF5','#D79BFF'],bosque:['#0F5B45','#117A58','#1C9C74','#3CC893','#7EE6A8','#C9F59A'],frutilla:['#FFB08A','#FF7A66','#F7497A','#C93BA8','#7C4BE0','#4B7BF5'],hondo:['#0E4A3A','#0F5A4A','#125E62','#14506E','#1C4470','#2A3A78'],lava:['#FFE07A','#FFB347','#FF7A3C','#F2453D','#B8285E','#6B2B8C']};
 const paleta=k=>LUZ[k].map(hx),avance=s=>{const r=lugar(s);return cl(-r.top/Math.max(1,r.height-innerHeight))};
 // colores que cambian adentro de una escena: n pasos, con un pase corto entre uno y otro
 const porPasos=(pre,n,f)=>{const i=Math.min(n-1,Math.floor(f)),r=f-i;return r>.84&&i<n-1?mzp(paleta(pre+i),paleta(pre+(i+1)),sua((r-.84)/.16)):paleta(pre+i)};
 // en «Cuatro formas»: primero el título, después los cuatro usos
 const PU=.15,TU=.2125,usoN=p=>p<PU?-1:Math.min(3,Math.floor((p-PU)/TU+1e-6)),luzUsos=p=>{const n=usoN(p),r=n<0?p/PU:(p-PU)/TU-n,A=k=>paleta(k<0?'crema':'u'+k);if(r<=.9||n>2)return A(n);const k=sua((r-.9)/.1);return mzp(mzp(A(n),A(n+1),k),paleta('crema'),2*k*(1-k))}; // pasa por crema para que la mezcla no se ensucie
 const FORMAS=['mouse','tablero','flecha','papel','chat','link','reloj','celu'],TC=['flor','frutilla','sol','mar','foco','frutilla','sol','mar'];
 const g=Gota.crear($('#g'),{sinPlaca}),pasos=$$('#pasos article'),pts=$$('#cosas .puntos i'),frase=$$('#frase span'),lgs=$$('.lg'),fan=$('#fan'),dia=$('.dia'),sis=$('.sis'),usoS=$('#usos'),mesas=$$('.mesa'),notch=$('#notch'),heroe=$('.he'),islaS=$('#isla'),tabs=$$('.tabs>span:not(.pl)'),rat=$('.rat'),palS=$('#pepi .pantalla'),soles=$$('.sol'),hero=$('.hero'),esp=$('#esp'),vit=$('#vitrina'),cg=$('#g'),preT=$('#preguntas>div');
 const ptsU=[];
 // qué se mueve en la portada y entre qué avances: fuera de su tramo no se toca, así no se recalcula todo el Espacio en cada cuadro
 const AV=[['.lona-h',.08,.33],['.pal',.31,.57],['.esp',.89,.98],['.cur',.71,.89],['.esp .pie-l',.71,.81]].flatMap(([s,a,b])=>$$('#inicio '+s).map(x=>[x,a,b])).concat($$('#inicio .pz').map(x=>{const i=parseFloat(x.style.getPropertyValue('--i'))||0;return[x,.49+i*.018,.61+i*.018]}));
 let W=innerWidth,A=innerHeight,cel=false,pq=null,zona='',pp=0,tiempo=0,PA={y:0,f:1,piso:1},IS={est:'fuera',t:0,n:0,aw:780,ah:350},ME={x:0,y:0,f:1};
 const AI=.22,lona=p=>p<AI?0:.09+(p-AI)/(1-AI)*.91; // la portada ocupa hasta AI; ahí empieza la lona
 const PIEL=()=>{const u=cel?A*2.1:Math.max(W*1.5,A*2.1);return{x:W/2,y:A/2-.42*u,u}},lg=(a,b,t)=>Math.exp(Math.log(a)+(Math.log(b)-Math.log(a))*t);
 const claroDe=c=>c[0][0]*.3+c[0][1]*.59+c[0][2]*.11>.5,mez=(a,b,t)=>a+(b-a)*t;
 // en cada zona: qué forma tiene la gota, dónde está (x, y), qué tamaño (s) y con qué colores
 const OBJ={
  // su piel → él entero, en la oscuridad → se hace gota → la gota te traga
  inicio(p){const v=cel?.135:.2;if(p<AI){const a=PIEL(),m=Math.min(A*(cel?.16:.25),W*.3),k=sua(cl((p-.02)/.13)),u=lg(a.u,m,k),f=(a.u-u)/(a.u-m),go=p>.195;return{forma:go?'gota':'pepi',cara:go?[0,-.02,.92]:0,h:go?'sorprendido':'contento',x:W/2,y:mez(a.y,A*(cel?.52:.55),f)*(go?0:1)+(go?A*.5:0),s:go?A*v:u,c:TIN.flor,br:go?.6:0,vel:18}}
   const R=Math.hypot(W,Math.max(A,innerHeight*2-A))/2/.84,q=lona(p);let k=cl((q-.21)/.12),z=cl((q-.89)/.1);k=k*k*k*Math.pow(1-z,3);return{forma:'gota',cara:q<.2?[0,-.02,.92]:0,h:q<.13?'sorprendido':'contento',x:W/2,y:A*.5,s:Math.max(A*v,k*R*1.02),c:q<.13?TIN.flor:q<.2?TIN.menta:TIN.lona,br:q<.2?.9:0,vel:q>.17?16:7}},
  // en el centro del anillo: la gota se vuelve lo que muestra la tarjeta de adelante
  cosas(p){const n=nCosa;return{forma:FORMAS[n],x:cel?W*.5:W*.715,y:cel?A*.265:A*.415,s:cel?Math.min(A*.092,W*.19):Math.min(A*.2,W*.118),gi:[.35,-.38,.25,-.42,.38,-.3,.42,-.5][n],ca:.13,la:[0,0,0,-.06,0,0,0,-.08][n],c:TIN[TC[n]],br:n%2?0:.9}},
  numeros(){return{al:0,forma:'gota',x:cel?W*.86:W*.80,y:A*(cel?.3:.36)+Math.sin(performance.now()/2600)*18,s:cel?W*.34:A*.33,c:TIN.hondo,br:.25}},
  // hace malabares con los seis agentes, parado arriba de la tarjeta
  agentes(p){const Z=window.lugarPepi||A*.37+30,s=cel?Math.min(A*.072,W*.155,(Z-88)/4.45):Math.min(A*.118,W*.085);return{forma:'malabar',h:'contento',x:cel?W*.5:W*.265,y:(cel?Math.min(Math.max(A*.335,74+s*3.35),Z-14-s*1.1):fan.getBoundingClientRect().top-s*.68)-Math.abs(Math.sin(tiempo*5.65))*s*.05,s,ab:1,la:.05*Math.sin(tiempo*2.83),mira:[.35*Math.sin(tiempo*1.9),.95],c:TIN.flor}},
  // Pepi asoma con el título y después es cada cosa: compu, libro, valija y casa
  usos(p,r){const n=usoN(p),dy=Math.max(0,r.top)+Math.min(0,r.bottom-A);if(n<0)return{forma:'pepi',x:cel?W*.68:W*.80,y:dy+(cel?A*.80:A*.60),s:cel?Math.min(W*.24,A*.115):Math.min(A*.24,W*.135),h:'curioso',c:TIN.menta,vel:20};
   return{forma:['compu','libro','valija','casa'][n],cara:[[0,.12,.72],[.04,.10,.72],[0,-.16,.86],[0,-.34,.78]][n],h:['neutro','curioso','contento','contento'][n],x:ME.x,y:ME.y+dy,s:(cel?75:148)*ME.f*[1,1.05,1.08,1][n],gi:[-.30,-.40,.30,-.36][n],ca:.15,c:[TIN.foco,TIN.frutilla,TIN.sol,TIN.mar][n],vel:22}},
  // espera abajo mirando la isla, salta adentro y vive ahí; en Hoy, Música y Foco baja a su tarjeta, como en la app
  isla(p,r){const est=IS.est,n=notch.getBoundingClientRect(),dt=tiempo-IS.t;if(est==='fuera'){const s=Math.min(A*.105,W*.2);return{forma:'pepi',x:W/2,y:Math.max(A*(cel?.36:.34),IS.vt+66+s*1.72)+Math.max(0,r.top)*.9,s,h:p>.5?'contento':'curioso',mira:[Math.sin(tiempo*1.3)*.2,.95],c:p>.5?TIN.flor:TIN.sol,vel:9}}
   const ab=est!=='cerrada',s=cel?12.5:14.5;if(est==='tarjeta'){const h=heroe.getBoundingClientRect(),k=Math.min(h.width*.29,h.height*.25),m=IS.n===3;return{forma:'pepi',x:h.left+h.width/2,y:h.top+(h.height-34)/2+k*.42-(m?Math.abs(Math.sin(tiempo*5.4))*k*.12:0),s:k,h:['','','contento','contento','concentrado'][IS.n],la:m?.12*Math.sin(tiempo*5.4):0,c:[,,TIN.sol,TIN.flor,TIN.foco][IS.n],vel:dt<.6?10:30}}
   return{forma:'pepi',x:n.left+(ab?(cel?26:34):27),y:n.top+(ab?(cel?25:29):27)+s*.47,s,h:'contento',mira:[.5,-.3],c:TIN.sol,vel:dt<.6?9:34}},
  // la palabra entera arriba y él abajo: su tamaño sale del lugar que queda libre
  pepi(){const m=$('#pepi .pal-p .on'),h=m?m.dataset.m:'neutro',d=h==='dormido',b=PA.y+PA.f*(h==='neutro'?1.13:.92),s=Math.min((PA.piso-b)/2.5,cel?W*.24:Math.min(W*.15,A*.205));palS.style.setProperty('--ps',s.toFixed(1)+'px');return{forma:'pepi',humor:h,x:W*.5,y:PA.piso-s*.765,s,la:d?-.10:0,c:Pepi3D.DATOS[h].c,br:0,vel:9}},
  dia(p,r){const k=cl((A-r.top)/(A+r.height));return{forma:'gota',x:cel?W*(.2+.6*Math.abs(Math.sin(k*7))):W*(.08+.84*k),y:cel?A*.5:r.top+r.height*.52,s:cel?W*.42:A*.31,c:k<.5?TIN.flor:TIN.foco,br:.6,vel:14}},
  // un aro que cruzás
  tuyo(p){return{forma:'aro',x:W/2,y:A*.5,s:(cel?W*.17:A*.21)*Math.exp(p*3.2),la:0,al:1-cl((p-.62)*6),c:TIN.frutilla,vel:14}},
  // en Premium el único Pepi es el del guardarropa; este espera arriba, sin verse, y cae hacia Descargar
  premium(){return{forma:'pepi',x:W*(cel?.79:.85),y:-A*.35,s:cel?W*.13:A*.16,al:0,c:TIN.flor,vel:30}},
  // Pepi otra vez, parado en la primera línea de la lista; si pasás por un sistema, se alegra
  descargar(p,r){const u=cel?Math.min(W*.135,A*.063):Math.min(A*.20,W*.112),hv=$('.sis article:hover');return{forma:'pepi',x:W*(cel?.79:.85),y:cel?r.top+A*.2:Math.min(A*.6,sis.getBoundingClientRect().top-u*.8-6)-Math.abs(Math.sin(tiempo*(hv?6:0)))*u*.12,s:u,h:hv?'contento':'neutro',c:TIN.flor,vel:30}},
  // siempre abajo del título, también cuando la sección se termina y el título se va para arriba (antes quedaba atrás de las letras)
  preguntas(p,r){const s=Math.min(A*.135,W*.08);return{forma:'chat',cara:[0,.14,.95],h:'curioso',x:W*.17,y:Math.max(preT.getBoundingClientRect().bottom+A*.03+s*1.28,Math.min(A*.72,r.top+r.height-A*.4)),s,al:cel?0:1,gi:.3,ca:.1,c:TIN.mar,vel:30}},
  fin(p){const a=PIEL(),m=Math.min(A*.24,W*.24),k=sua(cl((p-.12)/.5)),u=lg(m,a.u,k),f=(u-m)/(a.u-m);return{forma:'pepi',x:W/2,y:mez(A*.56,a.y,f),s:u,h:'contento',c:TIN.flor,vel:18}}
 };
 const BASE={cara:0,h:'',cr:0,mira:0,ab:0,ac:0,al:1,br:0,vel:7,gi:0,ca:0,la:0,humor:'neutro'};
 const zonas=['inicio','cosas','numeros','agentes','usos','isla','pepi','dia','tuyo','premium','descargar','preguntas','fin'].map(i=>[i,document.getElementById(i)]);
 function objetivo(dt){let z=zonas[0],zr=lugar(z[1]);for(const k of zonas){const r=lugar(k[1]);if(r.top<A*.56){z=k;zr=r}}
  const p0=cl(-zr.top/Math.max(1,zr.height-A)),o=Object.assign({},BASE,OBJ[z[0]](p0,zr)),c=o.cara;tiempo+=dt;suena(z[0],p0);
  // al cambiar de zona llega con un viaje suave; después queda pegado a su lugar
  if(z[0]!==zona){zona=z[0];pp=0}pp=Math.min(1,pp+dt*1.1);if(o.vel>7&&zona!=='inicio')o.vel=mez(7,o.vel,pp);
  if(o.h)o.humor=o.h;if(reac){if(tiempo<reac.hasta)o.humor=reac.h;else reac=null}Object.assign(o,c?{cx:c[0],cy:c[1],cs:c[2],cw:1}:{cw:o.forma==='pepi'?g.T.cw:0});
  // mira al mouse; sin mouse, pasea la mirada
  o.mx=raton?(raton[0]/W-.5)*2:.6*Math.sin(tiempo*.47)+.25*Math.sin(tiempo*1.13+1);o.my=raton?(.5-raton[1]/A)*2:.3*Math.sin(tiempo*.61+2);if(o.mira)[o.mx,o.my]=o.mira;
  if(zona==='usos'&&!cel){pone(usoS,'--mx',o.mx.toFixed(2));pone(usoS,'--my',(-o.my).toFixed(2))}
  cg.classList.toggle('adel',zona==='pepi'||zona==='isla');g.meta(o)}
 // las flechas de cada mesa: de la primera tarjeta a la segunda por arriba, y de la segunda a la tercera por abajo
 function hilos(){mesas.forEach(m=>{const [a,b,c]=$$('.ca',m).map(e=>({x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight})),P=$$('path',m.firstElementChild),k=cel?.5:1,pu=11*k;
  const x1=a.x+a.w+10*k,y1=a.y+a.h*.30,x2=b.x+b.w*.52,y2=b.y-14*k,x3=b.x+b.w*.5,y3=b.y+b.h+12*k,x4=c.x+c.w+22*k,y4=c.y+c.h*.62;
  P[0].setAttribute('d',`M${x1} ${y1}C${x1+(x2-x1)*.45} ${y1-34*k} ${x2} ${y1-24*k} ${x2} ${y2}`);P[1].setAttribute('d',`M${x2-pu} ${y2-pu*1.1}L${x2} ${y2}L${x2+pu} ${y2-pu*1.1}`);
  P[2].setAttribute('d',`M${x3} ${y3}C${x3} ${y4+16*k} ${x4+(x3-x4)*.5} ${y4+10*k} ${x4} ${y4}`);P[3].setAttribute('d',`M${x4+pu*1.2} ${y4-pu*.8}L${x4} ${y4}L${x4+pu*.9} ${y4+pu*1.1}`);
  const l=P[0].getPointAtLength(P[0].getTotalLength()*.42),e=$('.hl',m);e.style.setProperty('--hx',l.x+'px');e.style.setProperty('--hy',l.y+'px')})}
 // la isla: cae de arriba, entra Pepi, se estira con el aviso, llega el mouse y se abre; al final hace lo mismo al revés
 tabs.forEach((t,i)=>t.style.setProperty('--n',i));
 function islaVa(p){const y=q(),f=(c,v)=>islaS.classList.toggle(c,v),v3=y||p>.135&&p<.93;f('v1',y||p>.018&&p<.978);f('v2',y||p>.085&&p<.955);f('v25',!y&&p>.1&&p<.94);f('v3',v3);
  const n=p<.34?0:p<.5?1:p<.66?2:p<.83?3:4,co=n>1,est=!y&&(p<.05||p>.955)?'fuera':!v3?'cerrada':co&&!cel?'tarjeta':'abierta';if(est!==IS.est){IS.est=est;IS.t=tiempo}IS.n=n;
  notch.classList.toggle('afuera',est==='tarjeta');[0,1,2].forEach(k=>notch.classList.toggle('h'+k,n===k+2));
  pone(notch,'--nw',(v3?IS.aw:islaS.classList.contains('v2')?(cel?238:252):54)+'px');pone(notch,'--nh',(v3?IS.ah:54)+'px');
  const on=tabs.find(t=>t.classList.contains('on'));if(on){pone(notch,'--pi',on.offsetLeft+'px');const x0=W/2-(v3?IS.aw/2:-20),x=v3?x0+on.offsetLeft+on.offsetWidth*.66:W/2+40;pone(rat,'--rx',x.toFixed(0)+'px');pone(rat,'--ry',(v3?33:32)+'px')}
  else{const ce=p>.115;pone(rat,'--rx',(ce?W/2+40:W*.72).toFixed(0)+'px');pone(rat,'--ry',(ce?32:A*.42).toFixed(0)+'px')}}
 // ---- los sonidos de Pepi (?sonido=grave&dormir=nota&volumen=1, las opciones están en sonidos.js): solo cuando él hace algo; suena cuando te quedás un instante, no mientras pasás de largo
 const UR=new URLSearchParams(location.search),FA=UR.get('sonido'),SU=UR.get('dormir'),voz=Voz.crear(Voz.FAMILIAS.includes(FA)?FA:'tarareo',Voz.SUENOS.includes(SU)?SU:'nota'),son=$('.son'),avi=$('.avi');voz.volumen=Math.min(1.6,parseFloat(UR.get('volumen'))||1);let vk='',vt=0,vd='',tiro=0,ultS=0,reac=null,nr=0,pref=null;try{pref=localStorage.getItem('teire-sonido')}catch(e){}
 function sonido(v,guarda=true){voz.prender(v);son.setAttribute('aria-pressed',v);$('.ms',son).dataset.i=v?'volume_up':'volume_off';avi.classList.remove('ver');if(guarda){pref=v?'si':'no';try{localStorage.setItem('teire-sonido',pref)}catch(e){}if(v){voz.sonar('hola');vd=vk}}}
 if(pref==='si')sonido(true,false);son.onclick=()=>sonido(!voz.prendida);avi.onclick=()=>sonido(true);if(!pref&&!q())setTimeout(()=>{if(scrollY<innerHeight*.5&&!voz.prendida)avi.classList.add('ver')},1600);
 addEventListener('scroll',()=>{ultS=tiempo;if(sy>innerHeight*1.6&&avi.classList.contains('ver'))avi.classList.remove('ver')},{passive:true});
 const SON={inicio:p=>p<.15?['a']:p<.195?['b','hola']:lona(p)<.13?['c','cambia']:['d'],cosas:()=>[nCosa,'pasa'],numeros:()=>[''],agentes:()=>[''],usos:p=>{const n=usoN(p);return[n,n<0?'':'cambia']},
  isla:p=>IS.est==='fuera'?[p>.5?'z':'a',p>.5?'cerrar':'']:IS.est==='cerrada'?['b','aviso']:['v'+IS.n,IS.n?'hover':'abrir'],
  pepi:()=>{const m=$('#pepi .pal-p .on'),h=m?m.dataset.m:'neutro';return[h,{neutro:'hola',contento:'tarea',sorprendido:'mensaje',concentrado:'focoini',dormido:'dormir'}[h]]},
  dia:()=>[''],tuyo:()=>[''],premium:()=>[''],descargar:()=>['','hola'],preguntas:()=>[''],fin:p=>p>.1?['b','enamorado']:['a']};
 function suena(z,p){const [k,n]=SON[z](p),c=z+k;if(c!==vk){vk=c;vt=tiempo}else if(vd!==c&&tiempo-vt>.2){vd=c;if(n)voz.sonar(n)}
  if(z==='agentes'&&g.gotas>.8&&g.tiros!==tiro){tiro=g.tiros;if(tiempo-ultS<9)voz.sonar('hover',.7)}}
 // tocarlo: reacciona y suena; si lo molestás mucho, se enoja un poquito
 const REAC=[['contento','guino'],['enamorado','enamorado'],['orgulloso','tarea'],['sorprendido','mareado'],['molesto','molesto']],encima=(x,y)=>g&&!q()&&(g.T.forma==='pepi'||g.T.forma==='malabar')&&g.E.al>.5&&g.E.s<A*.7&&Math.hypot(x-g.E.x,y-g.E.y)<Math.max(22,g.E.s*1.05);
 document.addEventListener('click',e=>{if(e.target.closest('a,button,summary,nav')||!encima(e.clientX,e.clientY))return;const [h,n]=REAC[nr++%REAC.length];reac={h,hasta:tiempo+1.7};g.ola(.95);voz.sonar(n)}); // tocar a Pepi no prende el sonido: solo el botón de arriba o «Escuchá a Pepi»
 addEventListener('pointermove',e=>{B.style.cursor=e.pointerType!=='touch'&&encima(e.clientX,e.clientY)?'pointer':''},{passive:true});
 $$('.sis article').forEach(a=>a.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')voz.sonar('hover')}));$$('.sis .btn').forEach(a=>a.addEventListener('click',()=>voz.sonar('cumple')));
 let coA='',lgV=-1;
 const H={
  luz(s){const k=s.dataset.luz,p=q()?.3:avance(s);return k==='usos'?(q()?paleta('crema'):luzUsos(p)):k==='pepi'?(q()?paleta('p1'):porPasos('p',5,p*5)):k==='cosas'?porPasos('c',8,q()?0:p*8):paleta(k)},
  fondo(){const co=css(pal[0]);if(co!==coA)cielo.style.background=coA=co;pesos(A,240,760)},
  escena(id,p,e,r,vh){
   if(id==='inicio'){const k=q()?1:lona(p);for(const [x,a,b] of AV)pone(x,'--av',Math.min(b,Math.max(a,k)).toFixed(4));avL=k;hero.classList.toggle('fuera',!q()&&p>.05);esp.classList.toggle('vis',q()||k>.48&&k<.985)}
   if(id==='usos'){const n=usoN(p);ptsU.forEach((a,k)=>a.classList.toggle('on',k===n))}
   if(id==='cosas'){if(!q())anillo(p,r,vh,claroDe(H.luz(e))?.74:.32);const n=q()?0:nCosa;pasos.forEach((a,k)=>a.classList.toggle('on',k===n));pts.forEach((a,k)=>a.classList.toggle('on',k===n));e.classList.toggle('claro',claroDe(H.luz(e)))}
   if(id==='isla')islaVa(p);
   if(id==='pepi')e.classList.toggle('claro',claroDe(H.luz(e)));
   if(id==='tuyo')frase.forEach((s,k)=>s.classList.toggle('on',p>.03+k*.075));
  },
  medir(){W=innerWidth;cel=W<=820;
   // en el celular la pantalla crece cuando se esconde la barra de la dirección, pero los textos no se mueven: Pepi usa el mismo alto que ellos
   A=cel&&!q()&&palS.offsetHeight||innerHeight;const lu=sinPlaca?.16:.5;cv.width=Math.max(2,W*lu|0);cv.height=Math.max(2,A*lu|0);if(g)g.medir();
   const mw=cel?400:1180,mh=cel?560:600,fit=q()?Math.min((W*.92-40)/mw,1):Math.min((W-(cel?28:120))/mw,(A-(cel?250:230))/mh);ME.f=cel?Math.min(W/390,A*.48/430):Math.min(W*.57/860,(A-104)/720);ME.x=cel?W/2:W-ME.f*430-W*.022;const baja=cel?66+Math.max(0,(A-760)*.3):0;ME.y=cel?baja+215*ME.f:A*.5+26;usoS.style.setProperty('--fm',ME.f.toFixed(4));usoS.style.setProperty('--mex',ME.x.toFixed(1)+'px');usoS.style.setProperty('--mey',ME.y.toFixed(1)+'px');usoS.style.setProperty('--mt',(baja+18+430*ME.f).toFixed(1)+'px');ME.y+=(cel?-3:10)*ME.f;hilos();
   const an=W>=1300,vt=an?14:cel?80:84;IS.vt=vt;IS.aw=Math.min(780,W-(cel?24:an?2*Math.min(72,W*.044)+540:120));IS.ah=Math.round(Math.min(cel?326:350,A*(cel?(A<720?.48:.43):.465)));islaS.style.setProperty('--vt',vt+'px');islaS.style.setProperty('--aw',IS.aw+'px');islaS.style.setProperty('--ah',IS.ah+'px');
   const cp=getComputedStyle($('.pal-p'));PA.f=parseFloat(cp.fontSize);PA.y=parseFloat(cp.top)||0;const caP=$('.carta',palS);PA.piso=cel?A*.47+22:A*.935;if(cel&&caP&&!q())PA.piso=Math.min(PA.piso,caP.offsetTop-12);palS.style.setProperty('--piso',PA.piso.toFixed(0)+'px');
   esp.style.setProperty('--fit',fit);esp.style.setProperty('--mh',mh*fit+'px')},
  cuadro(t,dt){if(!ahorra||t-luzT>(sinPlaca?330:60)){luzT=t;pintar(t)}const rc=lugar(zonas[1][1]);if(rc.top>A*.6||rc.bottom<A*.5)apaga();if(!g)return;objetivo(dt);g.cuadro(dt);
   const v=g.gotas||0;if(v>=.02||lgV>=.02)lgs.forEach((l,i)=>{const o=g.puntos[i];if(!o)return;l.style.opacity=v<.02?0:v*o.v;l.style.transform=`translate(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px) rotate(${(o.g||0).toFixed(1)}deg) scale(${(o.s*.70/74).toFixed(3)})`});lgV=v},
  quieto(){pintar(9000);
   // la lona de la portada va en su propia hoja, y cada parte lleva los colores de su fondo
   if(!$('.lona-v')){const v=document.createElement('div');v.className='lona-v';let n=$('.lona-h');n.before(v);while(n){const m=n.nextSibling;v.append(n);n=m}}
   $$('main>section,#dia>section').forEach(s=>{const k=s.dataset.luz;LUZ[{cosas:'c0',usos:'crema',pepi:'p1'}[k]||k].forEach((c,i)=>s.style.setProperty('--l'+(i+1),c))});
   if(g){g.meta(Object.assign({},BASE,{mx:0,my:0},OBJ.inicio(0)));g.fijo()}if(!pq&&window.Pepi3D)pq=Pepi3D.crear($('#pepi-q'),{humor:'contento',etiqueta:EN?'Pip':'Pepi'})}
 };
 if(g)g.preparar('pepi,gota,mouse,tablero,flecha,papel,chat,link,reloj,celu,gota,malabar,pepi,compu,libro,valija,casa,pepi,gota,aro,gota,pepi,chat,pepi'.split(','));
 if(!g)hero.style.background='linear-gradient(200deg,#FF8CC6,#FF8F6B 28%,#FFC94A 50%,#D3F24C 70%,#62E58C)';
 arrancar();
})();
// Idioma: quien elige con el menú no vuelve a ser redirigido
document.querySelectorAll('[data-lang]').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('idioma-sitio',a.dataset.lang)}catch(e){}}));
// Guardarropa: cada botón le pone su look a Pepi, en 3D y en vivo; hasta que elegís uno, se cambia solo mientras lo mirás
(function(){
 const c=document.querySelector('.ropa');if(!c)return;const pe=c.querySelector('.perch'),fs=[...pe.querySelectorAll('img')],bs=[...c.querySelectorAll('.looks button')],quieto=()=>document.body.classList.contains('quieto');
 let n=Math.max(0,fs.findIndex(f=>f.classList.contains('on'))),se=false,reloj=0,ve=false,M=null,pedido=false,listo=true,gestos=0;
 // Es siempre el mismo Pepi: mientras se prepara la prenda (la primera vez tarda más de un segundo) sigue con lo que tenía, y se cambia recién cuando está lista.
 const cambio=()=>{d.classList.remove('cambia');void d.offsetWidth;d.classList.add('cambia')};
 const viste=()=>{const l=RopaPepi.looks[n],yo=n;listo=false;M.vestir(l,si=>{if(!si||yo!==n)return;listo=true;if(!puesto)return M.vestir(null);if(nacido)cambio();else nace();M.fijar(l.cara);junta()})};
 // Si llegás de golpe al probador, Pepi se muestra recién vestido; mientras tanto queda la foto.
 let base=false,nacido=false;const nace=()=>{nacido=true;pe.classList.add('vivo');d.classList.add('ya')};
 let d=null,puesto=false,anda=false,X=null,antes=0;
 const pre=c.closest('.pre'),tit=pre.querySelector('.pre-h'),cl=x=>Math.min(1,Math.max(0,x)),sua=x=>x*x*(3-2*x);
 // dónde va: k=0 al lado del título, k=1 en el probador. Lo lleva el scroll, con unos pasitos en el camino
 const lugarP=()=>{const A=innerHeight,cel=innerWidth<=820,o=pre.getBoundingClientRect(),p=pe.getBoundingClientRect(),t=tit.getBoundingClientRect(),h=tit.querySelector('h2').getBoundingClientRect(),S=Math.min(p.height*.86,410),k=sua(cl((A*(cel?1.2:1.02)-p.top-p.height/2)/(A*(cel?.46:.36))));
  const x0=cel?o.width*.83:o.width*.84,y0=cel?h.bottom-o.top-2:c.getBoundingClientRect().top-o.top+4,e0=cel?.36:.72,x1=p.left-o.left+p.width/2,y1=p.bottom-o.top-p.height*.03,sale=sua(cl((A*.98-t.top)/(A*.22)));
  const kx=cel?sua(cl((k-.4)/.6)):sua(cl(k/.7)),ky=cel?k:sua(cl((k-.45)/.55)); // en compu camina por el borde y salta adentro; en celular baja por el costado, sin salir de la vista
  return{S,k,x:x0+(x1-x0)*kx,y:y0+(y1-y0)*ky-Math.abs(Math.sin((cel?ky:kx)*Math.PI*3))*(cel?12:18)*(1-ky),e:(e0+(1-e0)*ky-(cel?0:.2)*Math.sin(Math.PI*Math.min(1,k/.8)))*sale}};
 const camina=t=>{if(!M||!anda)return;const m=lugarP(),q=antes?1-Math.exp(-(t-antes)/70):1;antes=t;if(!X)X=m;for(const v of ['x','y','e'])X[v]+=(m[v]-X[v])*q;
  if(d._s!==m.S){d._s=m.S;d.style.width=d.style.height=m.S+'px'}d.style.transform='translate3d('+(X.x-m.S/2).toFixed(1)+'px,'+(X.y-m.S).toFixed(1)+'px,0) scale('+Math.max(.001,X.e).toFixed(3)+')';
  if(!base);else if(m.k>.97&&!puesto){puesto=true;viste()}else if(m.k<.03&&(puesto||!nacido)){puesto=false;if(!nacido)nace();M.vestir(null,si=>{if(si){cambio();M.fijar('contento')}});listo=true}
  requestAnimationFrame(camina)};
 // Con el primer look puesto y la sección a la vista, las demás prendas se preparan solas: después cada botón responde en el acto.
 const junta=()=>{if(M&&ve&&listo)M.alistar(RopaPepi.looks.map(l=>l.id))};
 const pon=k=>{n=k;fs.forEach((f,i)=>f.classList.toggle('on',i===k));bs.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));if(M&&puesto)viste()};
 const frena=()=>{clearInterval(reloj);reloj=0};
 bs.forEach((b,i)=>b.onclick=()=>{frena();se=true;pon(i)});
 // El 3D se baja recién al acercarse. Si la placa no puede (o lo haría trabando la página), queda la foto.
 const puede=()=>{const g=document.createElement('canvas').getContext('webgl',{failIfMajorPerformanceCaveat:true});if(!g)return false;const si=!!g.getExtension('KHR_parallel_shader_compile');const x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext();return si};
 const trae=()=>{if(pedido||quieto()||document.body.classList.contains('ahorra')||!puede())return;pedido=true;const s=document.createElement('script');s.src=pe.dataset['3d'];
  s.onload=()=>{d=document.createElement('div');d.className='p3d viaja';pre.append(d);
   M=RopaPepi.crear(d,{aparte:true,max:900,humor:'contento',activo:()=>!quieto(),alPerder(){M=null;pe.classList.remove('vivo');d.remove()}});
   if(!M)return d.remove();M.vestir(null,si=>{if(!si||!M)return;base=true;if(lugarP().k>.97){puesto=true;viste()}else nace();M.alistar(RopaPepi.looks.map((l,i,a)=>a[(i+n)%a.length].id))});d.onclick=()=>M&&M.gesto(['salto','festejo','panza','hola'][gestos++%4]);
   new IntersectionObserver(x=>{const v=x[x.length-1].isIntersecting;if(v&&!anda){anda=true;antes=0;X=null;requestAnimationFrame(camina)}else if(!v)anda=false},{rootMargin:'10% 0px'}).observe(pre)};
  document.head.append(s)};
 new IntersectionObserver(x=>{if(x[x.length-1].isIntersecting)trae()},{rootMargin:'120% 0px'}).observe(c);
 new IntersectionObserver(x=>{ve=x[x.length-1].isIntersecting;frena();junta();if(ve&&!se)reloj=setInterval(()=>{const k=(n+1)%fs.length;if(!document.hidden&&!quieto()&&listo&&(!M||puesto)&&fs[k].complete)pon(k)},3600)},{threshold:.35}).observe(c);
})();
// Descargas: el botón grande reconoce tu sistema y baja directo el instalador de la última versión
(function(){
 const EN=document.documentElement.lang==='en',R='https://github.com/codewtato/teire-descargas/releases',ua=navigator.userAgent,nombres={windows:'Windows',linux:'Linux'};
 const so=/iphone|ipad|ipod/i.test(ua)||(/macintosh/i.test(ua)&&navigator.maxTouchPoints>1)?'iphone':/android/i.test(ua)?'android':/windows/i.test(ua)?'windows':/linux|x11|cros/i.test(ua)?'linux':'otro';
 const bs=document.querySelectorAll('[data-descargar]');
 bs.forEach(b=>{if(so==='iphone'){b.textContent=EN?'Install on iPhone':'Instalar en iPhone';b.href=EN?'/en/iphone/':'/iphone/'}
  else if(so==='android'){b.textContent=EN?'Open on Android':'Abrir en Android';b.href='/app/'} // por ahora, en Android se usa como web
  else if(nombres[so]){b.textContent=(EN?'Download for ':'Descargar para ')+nombres[so];b.href=R+'/latest'}
  else b.textContent=EN?'Download for free':'Descargar gratis'});
 fetch('https://api.github.com/repos/codewtato/teire-descargas/releases/latest').then(r=>r.ok?r.json():Promise.reject()).then(v=>{
  const de=f=>((v.assets||[]).find(a=>a.name.toLowerCase().endsWith(f))||{}).browser_download_url,mio=so==='windows'?de('setup.exe'):so==='linux'?de('.appimage'):'';
  if(mio)bs.forEach(b=>b.href=mio);document.querySelectorAll('[data-buscar]').forEach(a=>{const u=de(a.dataset.buscar);if(u)a.href=u})}).catch(()=>{});
})();
