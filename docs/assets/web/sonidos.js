/* Los sonidos de Pepi. No hay archivos de audio: se calculan en el momento.
   const v=Voz.crear('mezcla'); v.prender(true); v.sonar('hola')
   Versiones de la mezcla (quedó grave): mezcla, media, grave, muygrave, suave, osito. Voz.crear('grave','nota'): lo segundo es cómo se duerme.
   Familias: mezcla (vocecita + gotas + madera, y menos momentos), vocecita, gotas, madera, goma,
   y app («Gotita», tal como suena hoy en Teire: mismas notas que src/datos/sonidosPepi.ts). */
(function(){
'use strict';
const RAIZ=293.66,VOZ={ataque:.022,lp:2600,sala:.1},VOLUMEN=.12;
// [semitonos sobre Re, cuándo empieza, cuánto dura, volumen, glissando, vibrato]
const PARTITURAS={hola:[[4,0,.2,.8],[9,.12,.2,.8],[12,.24,.34,.9]],tarea:[[0,0,.16,.8],[7,.1,.16,.8],[12,.2,.45,.9]],habito:[[-3,0,.16,1,12]],racha:[[7,0,.14,.7],[12,.1,.14,.7],[16,.2,.14,.7],[19,.3,.55,.9]],
 aviso:[[9,0,.16,.9],[9,.28,.16,.9],[9,.56,.24,.9]],mensaje:[[12,0,.24,1,-9]],cumple:[[12,0,.14,.7],[16,.1,.14,.7],[19,.2,.14,.7],[24,.3,.5,.8],[28,.42,.4,.5]],pensando:[[4,0,.7,.55,0,[5,.35]]],listo:[[9,0,.2,.8],[16,.12,.4,.9]],
 focoini:[[0,0,.9,.6],[7,.04,.9,.45]],focofin:[[12,0,.3,.8],[9,.26,.3,.8],[4,.52,.8,.9]],dormir:[[9,0,1,.5,-5],[4,.55,1.3,.4]],bostezo:[[9,0,.8,.55,-9]],molesto:[[0,0,.09,.9],[-1,.11,.16,.9]],mareado:[[7,0,.8,.75,0,[7,1.2]]],
 enamorado:[[7,0,.22,.8],[12,.18,.55,.9]],guino:[[16,0,.07,.6],[19,.08,.12,.6]],abrir:[[0,0,.2,.6,7]],cerrar:[[7,0,.2,.6,-7]],hover:[[12,0,.06,.35]],tilde:[[12,0,.1,.7],[19,.09,.26,.8]]};PARTITURAS.cambia=PARTITURAS.listo;
// ---- lo nuevo: cada sonido se dibuja muestra por muestra ----
const R=44100,PI2=Math.PI*2,al=(a,b)=>a+(b-a)*Math.random(),mz=(a,b,t)=>a+(b-a)*t,N=s=>293.66*Math.pow(2,s/12);
// recorrido por puntos: [a,b,c] a lo largo de 0..1, suave
const via=(p,t)=>{if(!p.length)return p;const x=Math.min(.9999,Math.max(0,t))*(p.length-1),i=x|0,f=x-i;return p.length<2?p[0]:mz(p[i],p[i+1],f*f*(3-2*f))};
// Las versiones de la mezcla: cuánto baja cada cosa (semitonos), el tamaño de la boca, cuánto brillo queda (Hz) y el volumen
const VERS={mezcla:{},media:{voz:-3,boca:.94,gota:-3,mad:-3,lp:6500},grave:{voz:-7,boca:.85,gota:-5,mad:-7,lp:4200},muygrave:{voz:-12,boca:.74,gota:-8,mad:-12,lp:3200},suave:{voz:-7,boca:.82,gota:-6,mad:-7,lp:1500,vol:.72,lento:1.12},osito:{voz:-14,boca:.66,gota:-9,mad:-9,lp:2600,lento:1.18},tarareo:{gota:-5,mad:-7,lp:4200}};let Q={};
// MADERA: una tecla de kalimba. El tono, sus modos de barra (que se apagan antes), el golpecito del dedo y la caja
function tecla(o,t0,semi,v=1,largo=1){t0*=Q.lento||1;const f=N(semi+(Q.mad||0))*(1+al(-.0015,.0015)),i0=t0*R|0,M=[[1,1,.52],[2.01,.10,.22],[2.98,.07,.12],[5.4,.13,.05],[8.9,.05,.022]].map(m=>[PI2*f*m[0]/R,m[1],m[2]*largo*Math.pow(440/f,.35)]).filter(m=>m[0]<2.6);
 let lp=0;for(let i=0,n=Math.min(o.length-i0,2.2*largo*R|0);i<n;i++){const t=i/R;let y=0;for(const m of M)y+=m[1]*Math.sin(m[0]*i)*Math.exp(-t/m[2]);lp+=.18*((Math.random()*2-1)-lp);y+=lp*1.1*Math.exp(-t/.006)+.22*Math.sin(PI2*172*t)*Math.exp(-t/.035);o[i0+i]+=y*v*Math.min(1,t/.0016)}}
// GOTA: una burbuja de aire en el agua. El tono sube mientras se apaga; antes, un roce muy bajito
function gota(o,t0,f,v=1,d=.045,sube=1.1){t0*=Q.lento||1;f=Math.max(f*Math.pow(2,(Q.gota||0)/12),Q.gota?125:0);d*=1-(Q.gota||0)*.03;const i0=t0*R|0;let a=0,b=0;for(let i=0,n=Math.min(o.length-i0,d*9*R|0);i<n;i++){const t=i/R,x=t/(d*4);a+=PI2*f*(1+sube*x)/R;b+=.5*((Math.random()*2-1)-b);o[i0+i]+=v*((Math.sin(a)+.16*Math.sin(2*a))*Math.exp(-t/d)*Math.min(1,t/.0022)+b*.10*Math.exp(-t/.007))}}
// GOMA: una pelotita que rebota. El tono baja de golpe y queda temblando
function goma(o,t0,f,v=1,{d=.16,cae=.55,tiembla=.10,hz=15}={}){const i0=t0*R|0;let a=0,b=0;for(let i=0,n=Math.min(o.length-i0,d*7*R|0);i<n;i++){const t=i/R,k=1+cae*Math.exp(-t/.022)+tiembla*Math.exp(-t/(d*1.1))*Math.sin(PI2*hz*t);a+=PI2*f*k/R;b+=.12*((Math.random()*2-1)-b);o[i0+i]+=v*((Math.sin(a)+.28*Math.sin(2*a)*Math.exp(-t/(d*.6))+.10*Math.sin(3*a)*Math.exp(-t/(d*.3)))*Math.exp(-t/d)*Math.min(1,t/.003)+b*.9*Math.exp(-t/.009))}}
// VOCECITA: una garganta (armónicos) y una boca chiquita que cambia de forma (vocales)
const BOCA={m:[290,1200,2600,.34],u:[380,900,2700,.7],o:[560,1050,2900,.9],a:[980,1650,3300,1],e:[620,2250,3300,.95],i:[380,2850,3700,.85]};
function boca(o,t0,d,tonos,letras,v=1,{aire=.05,vib=.012,cola}={}){t0*=Q.lento||1;d*=Q.lento||1;const i0=t0*R|0,n=Math.min(o.length-i0,d*R|0),ch=Q.boca||1,L=[...letras].map(k=>BOCA[k].map((x,j)=>j<3?x*ch:x)),K=30,am=new Float32Array(K+1),ob=new Float32Array(K+1);let a=Math.random()*6,b=0,b2=0,fa=al(0,6);
 for(let i=0;i<n;i++){const t=i/R,x=t/d,f=N(via(tonos,x)+(Q.voz||0))*(1+vib*Math.min(1,t/.18)*Math.sin(PI2*5.6*t+fa));if(i%96===0){const F=[0,1,2,3].map(j=>via(L.map(l=>l[j]),x));for(let k=1;k<=K;k++){const h=k*f;let g=0;for(const[j,w,q]of[[0,150,1],[1,220,.42],[2,340,.16]]){const u=(h-F[j])/w;g+=q/(1+u*u)}ob[k]=h<7500?(g+.05*(k<3))*F[3]/Math.pow(k,.75):0}if(!i)am.set(ob)}
  a+=PI2*f/R;let y=0;for(let k=1;k<=K;k++){am[k]+=(ob[k]-am[k])*.012;y+=am[k]*Math.sin(k*a)}const w=Math.random()*2-1;b+=.35*(w-b);b2+=.08*(b-b2);const e=Math.min(1,t/.028)*Math.min(1,(d-t)/(cola||Math.min(.11,d*.45)));o[i0+i]+=v*(y+(b-b2)*aire)*e*e*(3-2*e)}}
// TARAREO: la voz de la app desde el 27/12/2026 («mm-hm», con la boca cerrada). Mismas cuentas que src/datos/sonidosPepi.ts
const CERRADA=[[275,1140,2470,.34],[285,665,2280,.45],[275,1140,2470,.34]],CANTA=['hola','mensaje','guino','enamorado','molesto','mareado','pensando'];
function tararear(o,t0,largo,tonos,v=1,vib=.012){const d=largo*1.15,i0=t0*1.1*R|0,n=Math.min(o.length-i0,d*R|0),K=12,am=new Float32Array(K+1),ob=new Float32Array(K+1),fa=al(0,6);let a=Math.random()*6,b=0,b2=0;
 for(let i=0;i<n;i++){const t=i/R,x=t/d,f=N(via(tonos,x)-5)*(1+vib*Math.min(1,t/.18)*Math.sin(PI2*5.6*t+fa));if(i%96===0){const F=[0,1,2,3].map(j=>via(CERRADA.map(l=>l[j]),x));for(let k=1;k<=K;k++){let g=k<3?.35:0;for(const[j,w,q]of[[0,150,1],[1,220,.42],[2,340,.16]]){const u=(k*f-F[j])/w;g+=q/(1+u*u)}ob[k]=g*F[3]/Math.pow(k,1.5)}if(!i)am.set(ob)}
  a+=PI2*f/R;let y=0;for(let k=1;k<=K;k++){am[k]+=(ob[k]-am[k])*.012;y+=am[k]*Math.sin(k*a)}b+=.35*(Math.random()*2-1-b);b2+=.08*(b-b2);const e=Math.min(1,t/.045)*Math.min(1,(d-t)/Math.min(.16,d*.45));o[i0+i]+=v*(y+(b-b2)*.03)*e*e*(3-2*e)}}
// Qué toca cada familia en cada momento. i = cuántas veces sonó (para que no se repita igual). Lo que no está, no suena.
const ESC=[0,2,4,7,9,12],MELO=[0,3,1,4,2,5,3,4,1,2],nota5=i=>ESC[MELO[i%10]];
const FAM={
 vocecita:{hola:o=>{boca(o,0,.17,[5,8],'mo',.8);boca(o,.2,.36,[9,13,10],'oa',1)},hover:(o,i)=>boca(o,0,.085,[nota5(i)+2,nota5(i)+4],'mu',.8,{vib:0}),abrir:o=>boca(o,0,.4,[1,5,11],'uoa'),cerrar:o=>boca(o,0,.32,[9,4,1],'aom'),aviso:o=>{boca(o,0,.13,[9,10],'me');boca(o,.19,.24,[12,15],'ei')},
  tarea:o=>{boca(o,0,.12,[4,6],'e');boca(o,.14,.12,[8,9],'e');boca(o,.28,.42,[11,14,11],'iea',1.05)},mensaje:o=>boca(o,0,.3,[8,15,14],'uo'),focoini:o=>boca(o,0,.8,[2,1,-1],'mum',.9,{vib:.006}),dormir:o=>{boca(o,0,.75,[7,3,-1],'oum',.8,{aire:.16});boca(o,.95,.7,[-1,-3,-5],'m',.6,{aire:.2})},
  enamorado:o=>boca(o,0,.75,[7,11,9,4],'moom',1,{vib:.022}),guino:o=>boca(o,0,.13,[9,13],'mi'),molesto:o=>{boca(o,0,.13,[1,-1],'me',1,{vib:0});boca(o,.17,.3,[0,-4],'eum',1.05,{aire:.12,vib:0})},mareado:o=>boca(o,0,.85,[4,10,3,9,1,5],'uoaou',.95,{vib:.03}),cumple:o=>[4,8,11,16].forEach((s,k)=>boca(o,k*.13,k===3?.55:.12,k===3?[s,s+1,s-2]:[s,s+1],k===3?'iaa':'e',.95))},
 gotas:{hola:o=>{gota(o,0,300,.8,.07,1.3);gota(o,.13,470,.9,.055);gota(o,.23,760,.7,.045)},hover:(o,i)=>gota(o,0,430*Math.pow(2,nota5(i)/12),.8,.034,.8),abrir:o=>{gota(o,0,150,1,.12,2.2);[.13,.19,.235,.27,.3].forEach((t,k)=>gota(o,t,520+k*150,.42-.04*k,.03))},cerrar:o=>{[0,.05,.11].forEach((t,k)=>gota(o,t,900-k*200,.4,.03));gota(o,.18,210,1,.1,-.45)},aviso:o=>{gota(o,0,560,.9,.055,.7);gota(o,.21,560,.9,.055,.7)},
  tarea:o=>[0,.09,.18,.3].forEach((t,k)=>gota(o,t,[330,440,560,830][k],.75+.05*k,.06,.8)),mensaje:o=>{gota(o,0,820,.55,.03);gota(o,.075,360,1,.08,1.7)},focoini:o=>{gota(o,0,270,.9,.2,.35);gota(o,.5,360,.4,.16,.3)},dormir:o=>[0,.42,.9,1.45].forEach((t,k)=>gota(o,t,[420,340,270,215][k],.7-.14*k,.1,.35)),
  enamorado:o=>{gota(o,0,300,.7,.09,1.1);gota(o,.14,450,.8,.09,1.1);for(let k=0;k<7;k++)gota(o,.3+k*.045+al(0,.02),700+k*110,.26,.03)},guino:o=>gota(o,0,640,.8,.035,1.4),molesto:o=>{gota(o,0,300,1,.06,-.4);gota(o,.12,240,1,.09,-.42)},mareado:o=>{for(let k=0;k<9;k++)gota(o,k*.085,420+190*Math.sin(k*1.5),.6,.05,.9)},cumple:o=>{for(let k=0;k<16;k++)gota(o,k*.042+al(0,.02),340+k*62,.5,.045);gota(o,.72,420,.9,.1,1.5)}},
 madera:{hola:o=>{tecla(o,0,0,.8);tecla(o,.11,7,.85);tecla(o,.24,12,1)},hover:(o,i)=>tecla(o,0,nota5(i),.8,.6),abrir:o=>[0,4,7,12].forEach((s,k)=>tecla(o,k*.055,s,.6+.1*k)),cerrar:o=>[12,7,0].forEach((s,k)=>tecla(o,k*.07,s,.8-.1*k)),aviso:o=>{tecla(o,0,9,.9);tecla(o,.17,14,1)},
  tarea:o=>{tecla(o,0,4,.8);tecla(o,.1,7,.85);tecla(o,.2,12,1);tecla(o,.2,16,.5)},mensaje:o=>{tecla(o,0,12,.8);tecla(o,.09,9,.95)},focoini:o=>{tecla(o,0,-5,1,1.5);tecla(o,.02,2,.6,1.5);tecla(o,.5,9,.35,1.4)},dormir:o=>[9,7,4,0].forEach((s,k)=>tecla(o,k*(.24+k*.05),s,.75-.13*k,1.3)),
  enamorado:o=>{tecla(o,0,5,.7);tecla(o,.09,9,.7);tecla(o,.18,12,.75);tecla(o,.34,16,.9,1.3)},guino:o=>{tecla(o,0,12,.7,.5);tecla(o,.07,16,.8,.6)},molesto:o=>{tecla(o,0,-2,1,.35);tecla(o,.12,-3,1,.4)},mareado:o=>[0,6,1,7,2,8].forEach((s,k)=>tecla(o,k*.1,s,.7,.6)),cumple:o=>{[0,4,7,12,16,19].forEach((s,k)=>tecla(o,k*.075,s,.65+.04*k));tecla(o,.56,24,.6,1.2);tecla(o,.56,12,.8,1.3)}},
 goma:{hola:o=>{goma(o,0,190,.9);goma(o,.17,255,.85);goma(o,.3,340,.8,{d:.22})},hover:(o,i)=>goma(o,0,200*Math.pow(2,nota5(i)/12),.8,{d:.06}),abrir:o=>goma(o,0,215,1,{d:.3,cae:-.45,tiembla:.2,hz:11}),cerrar:o=>goma(o,0,210,1,{d:.14,cae:.9}),aviso:o=>{goma(o,0,330,.9,{d:.09});goma(o,.19,330,.9,{d:.12})},
  tarea:o=>[0,.11,.22].forEach((t,k)=>goma(o,t,[220,277,370][k],.9,{d:k===2?.26:.09})),mensaje:o=>goma(o,0,300,1,{d:.2,cae:-.4,tiembla:.12}),focoini:o=>goma(o,0,175,1,{d:.45,cae:.3,tiembla:.03,hz:4}),dormir:o=>[0,.38,.86].forEach((t,k)=>goma(o,t,[270,225,185][k],.8-.18*k,{d:.22,cae:.2,tiembla:.05,hz:6})),
  enamorado:o=>{goma(o,0,240,.8,{d:.1});goma(o,.13,320,.9,{d:.42,cae:-.2,tiembla:.09,hz:7})},guino:o=>goma(o,0,390,.8,{d:.07,cae:-.35}),molesto:o=>{goma(o,0,190,1,{d:.08});goma(o,.13,165,1,{d:.13})},mareado:o=>goma(o,0,230,.9,{d:.55,cae:.2,tiembla:.45,hz:5}),cumple:o=>[0,.1,.19,.27,.34,.4].forEach((t,k)=>goma(o,t,185*Math.pow(2,ESC[k]/12),.85,{d:k===5?.35:.09}))}};
// la mezcla: la voz cuando Pepi te habla, la gota cuando se transforma, la madera cuando algo sale bien
const V=FAM.vocecita,G=FAM.gotas,W=FAM.madera;FAM.mezcla={hola:V.hola,mensaje:V.mensaje,guino:V.guino,dormir:V.dormir,enamorado:V.enamorado,molesto:V.molesto,mareado:V.mareado,abrir:G.abrir,cerrar:G.cerrar,hover:W.hover,aviso:W.aviso,tarea:W.tarea,focoini:W.focoini,cumple:W.cumple};
FAM.vocecita.cambia=(o,i)=>boca(o,0,.24,[4+nota5(i)/2,11],'uo',.9);FAM.gotas.cambia=FAM.mezcla.cambia=(o,i)=>{gota(o,0,820+i%4*70,.5,.03);gota(o,.075,300*Math.pow(2,nota5(i)/24),1,.08,1.7)};FAM.madera.cambia=(o,i)=>{tecla(o,0,nota5(i),.7,.7);tecla(o,.08,nota5(i)+7,.9,.8)};FAM.goma.cambia=(o,i)=>goma(o,0,240*Math.pow(2,nota5(i)/24),1,{d:.16,cae:-.4,tiembla:.12});
// PASA: lo único que suena solo al bajar por la página. Una nota de madera corta, apagada y muy bajita (pedido: «uno más chill, que no joda tanto»)
FAM.mezcla.pasa=(o,i)=>{tecla(o,0,nota5(i)-2,.8,.32);let y=0;for(let k=0;k<o.length&&k<R;k++){y+=.11*(o[k]-y);o[k]=y*Math.min(1,k/500)*Math.exp(-Math.max(0,k/R-.05)*7)}};
for(const k in VERS)if(k!=='mezcla')FAM[k]=FAM.mezcla;
for(const k of['vocecita','gotas','madera','goma'])FAM[k].listo=FAM[k].tarea;FAM.mezcla.listo=G.mensaje;
FAM.tarareo={...FAM.mezcla,hola:o=>{tararear(o,0,.17,[5,8],.8);tararear(o,.2,.36,[9,13,10])},mensaje:o=>tararear(o,0,.3,[8,15,14]),guino:o=>tararear(o,0,.13,[9,13]),enamorado:o=>tararear(o,0,.75,[7,11,9,4]),molesto:o=>{tararear(o,0,.13,[1,-1]);tararear(o,.17,.3,[0,-4],1.05)},mareado:o=>tararear(o,0,.85,[4,10,3,9,1,5],.95,.03),pensando:o=>tararear(o,0,.42,[5,7,6],.8)};
// ---- cuando se duerme: opciones aparte, van con cualquier versión ----
// Cortas y con los mismos sonidos de la mezcla. Los soplidos, bostezos y ronquidos hechos por computadora sonaban falsos: no volver.
const SUENO={apaga:o=>[[0,12,.62],[.27,7,.5],[.64,4,.38],[1.16,0,.32]].forEach(([t,s,v])=>tecla(o,t,s,v,1.35)), // el sonido de «contento» al revés, cada vez más lento
 nota:o=>{tecla(o,0,0,.7,1.7);tecla(o,.03,7,.22,1.5)},
 murmullo:o=>boca(o,0,.62,[7,5,1,0],'om',.8,{aire:0,vib:0,cola:.42}),
 murmullonota:o=>{boca(o,0,.5,[7,4,2],'om',.62,{aire:0,vib:0,cola:.34});tecla(o,.42,0,.42,1.6)},
 gotas:o=>[[0,430,.6],[.42,350,.46],[.98,290,.34]].forEach(([t,f,v])=>gota(o,t,f,v,.085,.3)),
 silencio:null};
const PESO={pasa:.2,cambia:.7,hover:.42,guino:.7,cerrar:.7,focoini:.85,dormir:.55,molesto:.85};
// todas quedan igual de fuertes: se mide el pedacito más fuerte (60 ms) de cada una
function dibujar(fam,n,i=0,sueno){const f=n==='dormir'&&sueno in SUENO?SUENO[sueno]:FAM[fam]&&FAM[fam][n];if(!f)return null;Q=VERS[fam]||{};let o=new Float32Array(R*5.6|0);f(o,i);if(Q.lp){const a=1-Math.exp(-PI2*(fam==='tarareo'&&CANTA.includes(n)?2200:Q.lp)/R);let x=0,y=0;for(let k=0;k<o.length;k++){x+=a*(o[k]-x);y+=a*(x-y);o[k]=y}}let fin=o.length-1;while(fin>0&&Math.abs(o[fin])<.0012)fin--;o=o.slice(0,Math.min(o.length,fin+400));const w=R*.06|0;let s=0,mx=1e-6,pk=1e-6;for(let k=0;k<o.length;k++){s+=o[k]*o[k];if(k>=w)s-=o[k-w]*o[k-w];if(s>mx)mx=s;const a=Math.abs(o[k]);if(a>pk)pk=a}
 const g=Math.min(.125*(PESO[n]||1)*(Q.vol||1)/Math.sqrt(mx/w),.8/pk);for(let k=0;k<o.length;k++)o[k]*=g*Math.min(1,(o.length-k)/400);return o}
const st=s=>RAIZ*Math.pow(2,s/12);
function crear(fam='app',sueno){const hechos={},veces={};let volu=1, c=null,sala=null,si=false,dormir=0,final=null,eco=null;
 function armar(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;c=new AC();const l=c.createDynamicsCompressor();l.threshold.value=-14;l.knee.value=8;l.ratio.value=12;l.attack.value=.003;l.release.value=.2;l.connect(c.destination);
  final=c.createGain();final.gain.value=VOLUMEN*1.8;final.connect(l);const n=Math.floor(c.sampleRate*1.2);sala=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=sala.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3)}
  eco=c.createConvolver();eco.buffer=sala;const m=c.createGain();m.gain.value=VOZ.sala;m.connect(eco);eco.connect(final);eco=m;return true}
 function nota([semi,t0,d,vol,gl,vib],cuando,fuerza){const t=cuando+t0,f0=st(semi),g=c.createGain(),lp=c.createBiquadFilter(),o=c.createOscillator();lp.type='lowpass';lp.frequency.value=VOZ.lp;lp.Q.value=.4;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol*.55*fuerza,t+VOZ.ataque);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.type='sine';o.frequency.setValueAtTime(f0,t);if(gl)o.frequency.exponentialRampToValueAtTime(st(semi+gl),t+Math.min(d*.8,.25));
  if(vib){const l=c.createOscillator(),p=c.createGain();l.frequency.value=vib[0];p.gain.value=f0*(Math.pow(2,vib[1]/12)-1)*.35;l.connect(p);p.connect(o.frequency);l.start(t);l.stop(t+d+.1)}
  o.connect(g);o.start(t);o.stop(t+d+.1);g.connect(lp);lp.connect(final);lp.connect(eco)}
 // una salita de madera chica: primeras paredes y una cola corta y tibia
 let cuarto=null;function salaTibia(){if(cuarto)return cuarto;const S=c.sampleRate,n=S*.9|0,b=c.createBuffer(2,n,S);for(let k=0;k<2;k++){const d=b.getChannelData(k);let lp=0;for(let i=0;i<n;i++){const t=i/S;lp+=(.42-.3*Math.min(1,t/.5))*((Math.random()*2-1)-lp);d[i]=lp*Math.exp(-t/.17)*Math.min(1,t/.012)}for(const[t,a]of[[.011,.5],[.019,.36],[.031,.26]])d[(t+k*.0023)*S|0]+=a}
  const v=c.createConvolver();v.buffer=b;const g=c.createGain();g.gain.value=.2;v.connect(g);g.connect(cuarto=c.createGain());cuarto.connect(c.destination);const s=v;cuarto={entra:s};return cuarto}
 let ronda=null;function nuevo(n,fuerza){if(ronda){ronda.gain.setTargetAtTime(0,c.currentTime,.05);ronda=null}const i=veces[n]=(veces[n]??-1)+1,k=fam+n+(n==='dormir'?sueno:i%10);let b=hechos[k];if(!b){const d=dibujar(fam,n,i,sueno);b=hechos[k]=c.createBuffer(1,d.length,R);b.copyToChannel(d,0)}const s=c.createBufferSource(),g=c.createGain();s.buffer=b;if(n!=='hover')s.playbackRate.value=al(.985,1.015);g.gain.value=fuerza*volu;if(n==='dormir')ronda=g;s.connect(g);g.connect(c.destination);g.connect(salaTibia().entra);s.start(c.currentTime+.01)}
 const api={sonadas:[],get familia(){return fam},set familia(v){fam=v},get sueno(){return sueno},set sueno(v){sueno=v},set volumen(v){volu=v},tiene:n=>n==='dormir'&&sueno in SUENO?!!SUENO[sueno]:fam==='app'?!!PARTITURAS[n]:!!FAM[fam][n],get prendida(){return si},prender(v){si=v},
  sonar(n,fuerza=1){if(!si)return;if(!api.tiene(n)){if(ronda){ronda.gain.setTargetAtTime(0,c.currentTime,.05);ronda=null}return}try{if(!c&&!armar())return;if(c.state==='suspended')c.resume();if(fam!=='app'||n==='dormir'&&SUENO[sueno])nuevo(n,fuerza);else{const t=c.currentTime+.02;PARTITURAS[n].forEach(x=>nota(x,t,fuerza))}api.sonadas.push(n);clearTimeout(dormir);dormir=setTimeout(()=>c.suspend().catch(()=>{}),7000)}catch(e){console.error('sonido',n,e)}}};
 return api}
window.Voz={crear,NOMBRES:Object.keys(PARTITURAS),VERSIONES:Object.keys(VERS),SUENOS:Object.keys(SUENO),FAMILIAS:[...Object.keys(VERS),'vocecita','gotas','madera','goma','app'],dibujar};
})();
