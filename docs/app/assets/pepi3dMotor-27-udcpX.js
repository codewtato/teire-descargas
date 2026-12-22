var e={ow:.15,oh:.185,oc:0,oi:0,ot:1,od:0,ob:.35,pa1:2,pa2:0,pb1:2,pb2:0,ru:.12,mx:0,my:0,gi:0,ca:0,la:0,es:1,al:0,ac:0,hc:0,hl:0,re:.016,rv:1.5,fl:1,bi:1,te:0,gz:0,ba:0,vx:.5,vy:.6,vg:.5},t={neutro:{c:`#8FE6FF,#56E0CF,#3FDA92,#74E86C,#B4EC4E,#E4EC4A`.split(`,`),vx:.5,vy:.6,vg:.55},contento:{c:`#FF8CC6,#FF8F6B,#FFC94A,#D3F24C,#62E58C,#31D3B4`.split(`,`),ow:.205,oh:.21,oi:0,ob:0,pb1:.3,pb2:.02,ru:.18,vx:.8,vy:1.3,vg:1.15,re:.028,rv:2.6,fl:2,es:1.02,hl:-.06,al2:1,entra:`salto`,ola:1},sorprendido:{c:`#FFE34F,#FFC63A,#FF9D3A,#FF7259,#FF62AA,#FFA95E`.split(`,`),ow:.19,oh:.225,ot:1.16,ob:.1,ru:.2,vx:.3,vy:1.6,vg:.5,es:1.09,hl:-.16,fl:2.4,re:.014,rv:3.4,entra:`susto`,ola:1,signo:`!`},concentrado:{c:`#82E6F7,#78AAFF,#8D7BFF,#B66BF6,#EE7BE0,#FFB3C9`.split(`,`),ow:.175,oh:.15,ob:.8,pa1:.1,pa2:-.04,ru:.05,vx:.5,vy:.25,vg:.9,ca:.09,es:.975,re:.012,rv:1.1,fl:.7,entra:`si`},dormido:{c:`#8FA8EC,#7C90DA,#78B2C8,#86C5AA,#B2D3A4,#9D9AD6`.split(`,`),ow:.15,oh:.024,oc:-.075,ob:0,ru:.25,vx:.3,vy:.35,vg:.3,ca:.16,la:.1,es:.93,hl:.05,hc:.55,re:.045,rv:.85,fl:.25,signo:`z`},curioso:{c:`#B98AFA,#8A90FC,#55B6FC,#4DE2E2,#74EDB0,#D8F76E`.split(`,`),ow:.155,oh:.185,od:.32,ob:.1,oi:.06,vx:1.4,vy:.4,vg:.6,la:-.2,ac:.05,gi:.12,mx:.06,my:.05,hl:.14,fl:1.6,entra:`ladear`},enamorado:{c:`#C99BFF,#F68AE2,#FF7DB6,#FF7A90,#FF9C5A,#FFCB50`.split(`,`),ow:.2,oh:.2,oi:-.06,ob:0,pb1:.16,pb2:0,ru:.8,vx:.4,vy:.8,vg:.8,la:.1,re:.03,rv:2,fl:1.2,entra:`acercarse`,signo:`♥`},molesto:{c:`#FFD045,#FF8C2B,#FB4C2A,#E82B3C,#C6205E,#8F1F70`.split(`,`),ow:.19,oh:.17,oi:0,ob:.1,pa1:.3,pa2:.55,ru:.05,vx:.35,vy:1.7,vg:.45,ca:.07,es:.92,hl:.1,hc:.12,te:.6,fl:2.2,re:.022,rv:4,entra:`no`},triste:{c:`#6C8AEC,#76A8F8,#8CCBFC,#ABDCEA,#B9C4F3,#9898EA`.split(`,`),ow:.15,oh:.165,oi:0,ob:.2,pa1:.42,pa2:-.5,ru:.2,vx:.2,vy:-.5,vg:.3,my:-.07,ca:.13,es:.95,hc:.75,re:.02,rv:1,fl:.4},orgulloso:{c:`#FFCF45,#FFB53F,#EBD93C,#A6EA60,#4DDB9A,#3EC6D8`.split(`,`),ow:.19,oh:.175,oi:.05,ob:.1,pa1:.62,pa2:.05,pb1:.52,pb2:.12,ru:.12,vx:.6,vy:.9,vg:.9,ca:-.13,es:1.06,hl:-.05,ac:.02,entra:`pecho`,ola:1,signo:`✦`},sereno:{c:`#9BE8E4,#6FDDC4,#58D3A0,#7FDE8C,#A9E486,#CFE88A`.split(`,`),ow:.165,oh:.026,oc:-.085,ob:0,ru:.22,vx:.35,vy:.4,vg:.35,re:.034,rv:1.05,fl:.5,ca:.03},guino:{c:`#8FE6FF,#56E0CF,#3FDA92,#74E86C,#B4EC4E,#E4EC4A`.split(`,`),ow:.165,oh:.195,gz:1,la:.1,ru:.3,vx:.6,vy:.8,vg:.7,fl:1.4,entra:`ladear`},mareado:{c:`#FF9AD1,#E58CF0,#B79BFF,#8FC0FF,#8FEFD6,#FFE08A`.split(`,`),ow:.15,oh:.175,od:.38,oi:.55,ob:0,ba:.17,ru:.35,vx:1.3,vy:1.3,vg:2.4,fl:3.6,hl:.2,re:.02,rv:3},cansado:{c:`#FFD49A,#FFB877,#F7A06A,#EFA58C,#E9BC9C,#D9CBA6`.split(`,`),ow:.18,oh:.16,ob:.2,pa1:.02,pa2:-.16,ru:.15,vx:.25,vy:.3,vg:.3,my:-.04,ca:.12,es:.94,hc:.6,hl:.06,re:.036,rv:1,fl:.35},pensando:{c:`#B7A0FF,#9A8CFF,#7FA5FF,#7CCBFA,#93E6DC,#D5C2FF`.split(`,`),ow:.15,oh:.185,ob:.2,pa1:.75,pa2:0,mx:.1,my:.095,la:-.12,gi:.1,ca:-.06,vx:.9,vy:.35,vg:.8,fl:1,hl:.12,signo:`…`},bostezo:{c:`#A9CBB4,#94BFA9,#86B8A6,#9CC7A2,#BCD5A6,#A7B9C9`.split(`,`),ow:.15,oh:.024,oc:.05,ob:0,ru:.25,vx:.3,vy:.3,vg:.3,es:1.09,ca:-.12,hc:.2,re:.02,rv:1,fl:.3},ilusionado:{c:`#FF8CC6,#FFA35E,#FFE04A,#8BEB62,#4DDCC8,#8AA6FF`.split(`,`),ow:.195,oh:.22,ot:1.12,ob:.1,pb1:.55,pb2:.04,ru:.5,vx:1,vy:1.5,vg:1.3,re:.03,rv:3.2,fl:2.6,es:1.04,hl:-.1,entra:`festejo`,ola:1,signo:`✦`},nervioso:{c:`#FFE07A,#FFC46B,#FFA66B,#F7977F,#F0A0A8,#FFD08A`.split(`,`),ow:.125,oh:.155,ob:.1,pa1:.72,pa2:-.3,ru:.2,te:.75,vx:.5,vy:1.4,vg:.5,es:.97,re:.02,rv:4.4,fl:1.8,hc:.15,mx:-.03}};t.atento=Object.assign({},t.sorprendido,{ot:1.05,entra:`mirar`});var n={salto:{d:1.15,feliz:1,k:[[0,`es`,-.2],[0,`hc`,.25],[.17,`es`,.17],[.17,`al`,1],[.17,`hc`,-.3],[.42,`al`,0],[.42,`es`,.05],[.66,`es`,-.16],[.66,`hc`,.45],[.84,`es`,.05],[.95,`es`,0],[.95,`hc`,0]]},si:{d:1.1,k:[[0,`ca`,-.05],[.13,`ca`,.22],[.13,`es`,-.04],[.34,`ca`,-.02],[.5,`ca`,.15],[.72,`ca`,0],[.72,`es`,0]]},no:{d:1.1,k:[[0,`gi`,`L`,.45],[.17,`gi`,`L`,-.48],[.36,`gi`,`L`,.38],[.55,`gi`,`L`,-.22],[.75,`gi`,0]]},ladear:{d:1.7,k:[[0,`mx`,`L`,.05],[.08,`la`,`L`,.24],[.08,`hl`,`L`,-.22],[1.1,`la`,0],[1.1,`hl`,0],[1.1,`mx`,0]]},susto:{d:1.2,k:[[0,`es`,-.12],[.09,`es`,.22],[.09,`al`,.28],[.09,`ot`,.25],[.09,`hl`,-.3],[.3,`al`,0],[.44,`es`,-.07],[.62,`es`,0],[.7,`ot`,0],[.7,`hl`,0]]},acercarse:{d:1.8,k:[[0,`ac`,.13],[0,`ca`,.1],[0,`la`,`L`,.09],[1.2,`ac`,0],[1.2,`ca`,0],[1.2,`la`,0]]},pecho:{d:1.4,k:[[0,`es`,-.08],[.18,`es`,.12],[.18,`ca`,-.12],[.95,`es`,0],[.95,`ca`,0]]},mirar:{d:1.6,k:[[0,`mx`,`L`,.13],[.1,`gi`,`L`,.42],[.95,`mx`,0],[1,`gi`,0]]},guino:{d:.8,k:[[0,`gu`,1],[.05,`la`,`L`,.13],[.42,`gu`,0],[.5,`la`,0]]},panza:{d:1.3,k:[[0,`pa`,`L`,.22],[.16,`pa`,`L`,-.19],[.34,`pa`,`L`,.13],[.52,`pa`,`L`,-.07],[.7,`pa`,0],[0,`la`,`L`,.07],[.18,`la`,`L`,-.07],[.36,`la`,`L`,.04],[.56,`la`,0],[0,`es`,-.04],[.3,`es`,0]]},hola:{d:2,feliz:1,mano:`saludar`,k:[[0,`la`,.1],[.1,`es`,.03],[1.55,`la`,0],[1.55,`es`,0]]},festejo:{d:2.1,feliz:1,mano:`festejar`,k:[[0,`es`,-.16],[.15,`es`,.1],[.15,`al`,.62],[.36,`al`,0],[.52,`es`,-.12],[.68,`es`,.08],[.68,`al`,.62],[.89,`al`,0],[1.05,`es`,-.1],[1.25,`es`,0]],conf:1},aplauso:{d:1.9,feliz:1,mano:`aplaudir`,k:[[0,`ca`,.05],[1.5,`ca`,0]]},malabares:{d:2.9,feliz:1,mano:`malabar`,k:[[0,`es`,.04],[.6,`es`,-.03],[1.2,`es`,.04],[1.8,`es`,-.03],[2.3,`es`,0]]},taparse:{d:2,mano:`tapar`,k:[[0,`ca`,.08],[0,`es`,-.04],[1.4,`ca`,0],[1.4,`es`,.05],[1.7,`es`,0]]},vuelta:{d:1.2,feliz:1,k:[[0,`es`,-.14],[.14,`es`,.1],[.14,`al`,.55],[.14,`vu`,1],[.4,`al`,0],[.62,`es`,-.1],[.8,`es`,0]]}},r={gi:[2.3,.8],ca:[2.4,.72],la:[1.9,.62],es:[3,.42],al:[2.6,.92],ac:[1.6,.85],pa:[2.7,.36],mx:[5,.95],my:[5,.95],hl:[1.75,.26],hc:[1.6,.34],ot:[4,.5],gu:[7,1]},i={nada:[[-.8,-.1,.2,0],[.8,-.1,.2,0]],saludar:[[-.8,-.1,.2,0],[1.13,.66,.18,.175]],festejar:[[-.96,.86,.16,.17],[.96,.86,.16,.17]],aplaudir:[[-.15,-.36,1.02,.155],[.15,-.36,1.02,.155]],malabar:[[-1.12,.12,.3,.17],[1.12,.12,.3,.17]],tapar:[[-.33,.15,1,.235],[.33,.15,1,.235]]},a=e=>[1,3,5].map(t=>parseInt(e.substr(t,2),16)/255),o=(e,t,n)=>Math.min(n,Math.max(t,e)),s=(e,t)=>{let[n,r,i]=e,a=.299*n+.587*r+.114*i,s=.596*n-.274*r-.322*i,c=.211*n-.523*r+.312*i,l=t*Math.PI/180,ee=Math.cos(l),u=Math.sin(l),d=ee*s-u*c,f=u*s+ee*c;return[o(a+.956*d+.621*f,0,1),o(a-.272*d-.647*f,0,1),o(a-1.106*d+1.703*f,0,1)]},c=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,l=!1;function ee(){if(l)return;l=!0;let e=document.createElement(`style`);e.textContent=`
.p3{position:absolute;left:-25%;bottom:-25%;width:150%;height:200%;display:block;pointer-events:none}
.p3-l{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
.p3-s{position:absolute;pointer-events:none;font:italic 700 calc(var(--u)*.12)/1 'Playfair Display',Georgia,serif;opacity:0;animation:p3-s var(--d,2.4s) ease-out forwards}
.p3-c{position:absolute;pointer-events:none;width:calc(var(--u)*.028);height:calc(var(--u)*.046);border-radius:2px;opacity:0;animation:p3-c var(--d,1.4s) cubic-bezier(.2,.7,.4,1) forwards}
@keyframes p3-s{0%{opacity:0;transform:translate(0,30%) scale(.5)}18%{opacity:1;transform:none}100%{opacity:0;transform:translate(var(--dx,30%),-150%) rotate(var(--r,14deg)) scale(1.15)}}
@keyframes p3-c{0%{opacity:0;transform:none}8%{opacity:1}45%{opacity:1;transform:translate(var(--dx),var(--dy)) rotate(var(--r))}100%{opacity:0;transform:translate(calc(var(--dx)*1.25),calc(var(--dy) + var(--u)*.55)) rotate(calc(var(--r)*2.4))}}`,document.head.append(e)}function u(l,u={}){let f=document.createElement(`canvas`);f.className=u.libre?`p3-l`:`p3`;let p={x:0,y:0,u:100,no:0};f.setAttribute(`aria-hidden`,`true`);let m=f.getContext(`webgl`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:`low-power`}),te=m&&d(m);if(!te)return null;ee(),getComputedStyle(l).position===`static`&&(l.style.position=`relative`),(u.libre||l).append(f);let h={};[`uR`,`uCe`,`uU`,`uT`,`uPose`,`uPos`,`uOjo`,`uOjo2`,`uOjo3`,`uPar`,`uHoja`,`uMI`,`uMD`,`uC`,`uFl`,`uVa`,`uOla`,`uNo`,`uSin`].forEach(e=>h[e]=m.getUniformLocation(te,e));let g=t[u.humor]?u.humor:`neutro`,_=Object.assign({},e,t[g]),v=Object.assign({},_),y=_.c.map(a),b=_.c.map(a),x={};for(let e in r)x[e]={v:0,s:0,m:0};let S=[0,1].map(e=>i.nada[e].slice()),C=`nada`,w=0,T=0,ne=0,E=[],D=1,O=0,k=0,A=[0,0],re=null,j=null,M=0,N=2.2,P=1.5+Math.random()*2,F=0,I=[1,1],L=[0,0,0],R=-9,z=0,B=!1,V=0,ie=.8,H=!0,U=!0,ae=``,oe=9,se=0,ce=1.5,le=1,W=new Float32Array(18),ue=t.contento,G=(e,t,n,i)=>{let[a,o]=r[t],s=6.2832*a;e.s+=(s*s*(n-e.v)-2*o*s*e.s)*i,e.v+=e.s*i};function de(e,t){let r=n[e];r&&!c()&&(oe=t?.09:9,D=-D,ae=e,E=E.filter(e=>!r.k.some(t=>t[1]===e[1])),r.k.forEach(e=>E.push([O+e[0],e[1],e[2]===`L`?D*e[3]:e[2]])),r.mano&&(C=r.mano,w=O+r.d-.35),r.conf&&he(),r.feliz&&g===`neutro`&&(se=O+r.d),N=O+r.d+2.6+Math.random()*3)}function fe(n){t[n]&&n!==g&&(g=n,_=Object.assign({},e,t[n]),_.c.map(a).forEach((e,t)=>b[t]=e),H=!0,ie=O+.35,c()?(Object.assign(v,_),b.forEach((e,t)=>y[t]=e.slice()),q(0)):(F=O+.13,_.entra&&de(_.entra),R=-1.2,le=1,z=_.ola?1:.8))}let K=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r);function pe(t){O+=t,E=E.filter(e=>O<e[0]||(e[1]===`vu`?ne+=D:x[e[1]].m=e[2],!1));for(let n in e){let e=n[0]===`o`||n===`ru`||n[0]===`p`;v[n]=K(v[n],e&&O<se&&n in ue?ue[n]:_[n],t,e?13:5.5)}for(let e=0;e<6;e++)for(let n=0;n<3;n++)y[e][n]=K(y[e][n],b[e][n],t,4.6);M=Math.max(0,M-t*.16);let n=re;if(!n){let e=g===`dormido`?0:1;n=j&&M>.02?[j[0]*e,j[1]*e]:[e*(.34*Math.sin(O*.47)+.2*Math.sin(O*1.13+1)),e*.18*Math.sin(O*.61+2)]}A[0]=K(A[0],n[0],t,9),A[1]=K(A[1],n[1],t,9);let r=t/3;for(let e=0;e<3;e++){let e=o((A[0]*.62-x.gi.v)*.3,-.12,.12),t=o((A[1]*.24+x.ca.v)*.34,-.085,.085);G(x.mx,`mx`,x.mx.m+e,r),G(x.my,`my`,x.my.m+t,r),G(x.gi,`gi`,x.gi.m+A[0]*.62,r),G(x.ca,`ca`,x.ca.m-A[1]*.24,r),G(x.la,`la`,x.la.m-A[0]*.045,r);for(let e of[`es`,`al`,`ac`,`pa`,`ot`,`gu`])G(x[e],e,x[e].m,r);G(x.hl,`hl`,x.hl.m-o(x.la.s*.1+x.gi.s*.035+x.pa.s*.05,-.6,.6),r),G(x.hc,`hc`,x.hc.m+o(x.al.s*.075-x.es.s*.05,-.55,.7),r)}x.al.v<0&&(x.al.v=0,x.al.s<0&&(x.al.s=0)),T=K(T,ne*6.2832,t,6.5),O>P&&(F=O+.11,P=O+1.6+Math.random()*3.2,Math.random()<.18&&(P=O+.28));let a=O<F?0:1,s=1-o(x.gu.v+v.gz,0,1);I[0]=K(I[0],a,t,a?17:38),I[1]=K(I[1],Math.min(a,s),t,a&&s>.5?17:38),C!==`nada`&&O>w&&(C=`nada`),i[C].forEach((e,n)=>{let r=n?1:-1,i=e[0],a=e[1],o=e[2];C===`saludar`&&n&&(i+=.12*Math.sin(O*13),a+=.05*Math.cos(O*13)),C===`festejar`&&(a+=.1*Math.sin(O*15+n*.6)),C===`malabar`&&(a+=.13*Math.sin(O*9+n*3.1)),C===`aplaudir`&&(i+=r*(.1+.12*Math.abs(Math.sin(O*10))));let s=C===`nada`?9:15;S[n][0]=K(S[n][0],i,t,s),S[n][1]=K(S[n][1],a,t,s),S[n][2]=K(S[n][2],o,t,s),S[n][3]=K(S[n][3],e[3],t,C===`nada`?11:14)});let c=(.35+.32*v.fl+.9*Math.min(1.5,Math.abs(x.es.s)*.25+Math.abs(x.gi.s)*.12))*t;if(L[0]+=c*v.vx,L[1]+=c*v.vy,L[2]+=c*(.4+v.vg),R>-5?(R+=t*1.7,R>2.4&&(R=-9,ce=O+1.2+Math.random()*2.6)):O>ce&&B&&(R=-1.2,z=g===`dormido`?.35:.7,le=Math.random()<.65?1:-1),O>N&&B){let e=({neutro:[`mirar`,`guino`,`ladear`,`panza`,`hola`],contento:[`salto`,`festejo`,`panza`,`vuelta`],sorprendido:[`mirar`,`susto`,`acercarse`],concentrado:[`si`,`mirar`],dormido:[],curioso:[`ladear`,`acercarse`,`mirar`],enamorado:[`panza`,`acercarse`,`guino`],molesto:[`no`,`panza`],triste:[`si`,`mirar`],orgulloso:[`pecho`,`aplauso`,`guino`],atento:[`mirar`,`ladear`],sereno:[`mirar`],guino:[`ladear`,`mirar`],cansado:[`mirar`],pensando:[`ladear`],ilusionado:[`salto`,`aplauso`,`vuelta`],nervioso:[`mirar`,`susto`]}[g]||[]).filter(e=>e!==ae);e.length?de(e[Math.random()*e.length|0],!0):N=O+4}_.signo&&O>ie&&B&&(me(_.signo),ie=O+(_.signo===`z`?1.5:_.signo===`!`?5:1.9))}function q(e){let t=Math.sin(O*v.rv*2)*v.re,n=v.te*.012*Math.sin(O*47),r=f.width/4.41,a=f.width/2,c=1.545*r;if(u.libre){let e=f.width/innerWidth;r=p.u*e,a=p.x*e,c=f.height-p.y*e,m.disable(m.SCISSOR_TEST),m.clearColor(0,0,0,0),m.clear(m.COLOR_BUFFER_BIT);let t=Math.max(0,a-2.6*r|0),n=Math.max(0,c-1.3*r|0),i=Math.min(f.width,a+2.6*r+1|0),o=Math.min(f.height,c+3*r+1|0);if(i<=t||o<=n)return;m.enable(m.SCISSOR_TEST),m.scissor(t,n,i-t,o-n)}m.uniform2f(h.uR,f.width,f.height),m.uniform2f(h.uCe,a,c),m.uniform1f(h.uU,r),m.uniform4f(h.uPose,v.gi+(e?x.gi.v+T+v.ba*1.4*Math.cos(O*4.2):0),v.ca+(e?x.ca.v:0),-(v.la+(e?x.la.v+v.ba*Math.sin(O*4.2):0)),o(v.es+(e?(x.es.v>0?oe*Math.tanh(x.es.v/oe):x.es.v)+t:0),.6,1.5)),m.uniform4f(h.uPos,e?n:0,e?Math.min(x.al.v,1.15)*.72*(u.libre?Math.min(1,.24*innerHeight/p.u):u.salto||1):0,v.ac+(e?x.ac.v:0),e?x.pa.v:0),m.uniform4f(h.uOjo,v.ow,v.oh,v.oc,v.oi),m.uniform4f(h.uOjo2,v.mx+(e?x.mx.v:0),v.my+(e?x.my.v:0),e?I[0]:1,e?I[1]:1),m.uniform4f(h.uOjo3,v.ot+(e?x.ot.v:0),v.od,v.ob,v.ru),m.uniform4f(h.uPar,v.pa1,v.pa2,v.pb1,v.pb2),m.uniform4f(h.uHoja,-(v.hl+(e?x.hl.v:0)),v.hc+(e?x.hc.v+t*.8:0),e?Math.sin(O*2.1):0,0),m.uniform4fv(h.uMI,e?S[0]:i.nada[0]),m.uniform4fv(h.uMD,e?S[1]:i.nada[1]);let l=e?20*Math.sin(O*.31)*(g===`molesto`?.3:1):0;y.forEach((e,t)=>{let n=s(e,l);W[t*3]=n[0],W[t*3+1]=n[1],W[t*3+2]=n[2]}),m.uniform3fv(h.uC,W),m.uniform3f(h.uVa,v.vx,v.vy,v.vg),m.uniform1f(h.uNo,p.no),m.uniform3f(h.uFl,L[0],L[1],L[2]),m.uniform3f(h.uOla,R,R>-5?z:0,le),m.drawArrays(m.TRIANGLES,0,3)}function me(e){if(c())return;let t=document.createElement(`i`);t.className=`p3-s`,t.textContent=e,t.style.cssText=`--u:${l.clientWidth}px;left:${e===`!`?84:64+Math.random()*12}%;top:${e===`!`?30:16+Math.random()*8}%;color:${e===`♥`?`#FF4F6E`:e===`✦`?`#FFC86B`:e===`z`?`#F4EFE6`:`#17201B`};--dx:${20+Math.random()*50}%;--r:${e===`!`?8:18}deg;--d:${e===`!`?1.7:2.4}s`,l.append(t),setTimeout(()=>t.remove(),2500)}function he(){let e=[`#FFC86B`,`#FF7A66`,`#8FB8FF`,`#F4EFE6`,`#C79BFF`,`#5FD4A0`],t=l.clientWidth;for(let n=0;n<26;n++){let r=document.createElement(`i`);r.className=`p3-c`;let i=-Math.PI*(.12+.76*Math.random()),a=t*(.28+.34*Math.random());r.style.cssText=`--u:${t}px;left:50%;top:44%;background:${e[n%6]};--dx:${Math.cos(i)*a}px;--dy:${Math.sin(i)*a}px;--r:${Math.random()*500-250}deg;--d:${1.2+Math.random()*.7}s;animation-delay:${Math.random()*.12}s`,l.append(r),setTimeout(()=>r.remove(),2200)}}function J(){if(u.libre){let e=Math.min(devicePixelRatio||1,innerWidth<=820?1.5:1.25)*Y,t=Math.round(innerWidth*e),n=Math.round(innerHeight*e);(t!==f.width||n!==f.height)&&(f.width=t,f.height=n,m.viewport(0,0,t,n),H=!0);return}let e=l.clientWidth*1.5,t=Math.round(o(e*Math.min(devicePixelRatio||1,e>620?1.25:2),64,u.max||860)*Y);t&&t!==f.width&&(f.width=t,f.height=Math.round(t*4/3),m.viewport(0,0,t,f.height),H=!0)}let Y=1,X=0,Z=0,Q=0;function ge(e){k=e,Q=0,clearTimeout(Z),Z=setTimeout(()=>{U&&B&&!V&&(k=performance.now(),V=requestAnimationFrame($))},300)}function $(e){if(V=0,!U||!B)return;if(c()){H&&=(Object.assign(v,_),b.forEach((e,t)=>y[t]=e.slice()),q(0),!1),ge(e);return}if(u.activo&&!u.activo()){ge(e);return}let t=!E.length&&C===`nada`&&O>w+.6&&I[0]>.95&&I[1]>.6&&!H;if(u.descansa&&u.descansa()&&(t||g===`dormido`)){ge(e);return}let n=e-Q;Q=e;let r=(t&&M<.05&&R<-5&&O>se?document.hasFocus()?30:48:12)-(e-k);if(r>14){Q=0,clearTimeout(Z),Z=setTimeout(()=>{U&&B&&!V&&(V=requestAnimationFrame($))},r-12);return}if(r>0){V=requestAnimationFrame($);return}let i=o((e-k)/1e3,0,.05);k=e,n>30&&n<500&&document.hasFocus()?X++:X=Math.max(0,X-1),X>40&&Y>.45&&(Y*=.8,X=0,J());let a=i;for(;a>1e-4;){let e=Math.min(a,1/90);pe(e),a-=e}q(1),V=requestAnimationFrame($)}let _e=e=>{if(e.pointerType===`touch`&&!e.isPrimary)return;let t=l.getBoundingClientRect(),n=Math.max(innerWidth,innerHeight)*.42,r=[o((e.clientX-t.left-t.width/2)/n,-1,1),o((t.top+t.height*.6-e.clientY)/n,-1,1)];j&&(M=Math.min(1,M+Math.hypot(r[0]-j[0],r[1]-j[1])*6)),j=r},ve=()=>{R=-1.1,z=.8,u.alTocar&&u.alTocar()};addEventListener(`pointermove`,_e,{passive:!0}),l.addEventListener(`click`,ve);let ye=new IntersectionObserver(e=>{B=u.libre?!0:e[e.length-1].isIntersecting,B&&!V&&(k=performance.now(),J(),H=!0,V=requestAnimationFrame($))},{rootMargin:`60px`});ye.observe(l);let be=new ResizeObserver(J);return be.observe(l),J(),f.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),U=!1,f.style.display=`none`,u.alPerder&&u.alPerder()}),{lienzo:f,camara(e,t,n){p.x=e,p.y=t,p.u=n;let r=2.94*n;l.style.width=l.style.height=r+`px`,l.style.transform=`translate(${e-r/2}px,${t-r*.725}px)`},noche(e){p.no=e},cara(){return{x:v.mx+x.mx.v,y:.1+v.my+x.my.v,g:v.gi+x.gi.v}},fijar:fe,gesto:de,mirar:(e,t)=>{re=e==null?null:[e,t]},es3D:!0,get humor(){return g},adelantar(e){B=!0;for(let t=0;t<e*90;t++)pe(1/90);q(1)},retratar(e,t){f.width=e,f.height=t,m.viewport(0,0,e,t),m.uniform1f(h.uSin,1),q(0)},destruir(){U=!1,clearTimeout(Z),cancelAnimationFrame(V),ye.disconnect(),be.disconnect(),removeEventListener(`pointermove`,_e),l.removeEventListener(`click`,ve);let e=m.getExtension(`WEBGL_lose_context`);f.addEventListener(`webglcontextlost`,e=>e.stopImmediatePropagation(),!0),e&&e.loseContext(),f.remove()}}}function d(e){let t=(t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.error(`Pepi3D`,e.getShaderInfoLog(r)),null)},n=t(e.VERTEX_SHADER,`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`),r=t(e.FRAGMENT_SHADER,`precision highp float;
uniform vec2 uR,uCe;uniform float uU,uT;
uniform vec4 uPose;   // giro, cabeceo, ladeo, estirado
uniform vec4 uPos;    // x, altura, acercarse, panza (se corre de costado)
uniform vec4 uOjo;    // ancho, alto, curva, inclinación
uniform vec4 uOjo2;   // mirada x, mirada y, abierto izq, abierto der
uniform vec4 uOjo3;   // tamaño, desparejos, redondo o píldora, rubor
uniform vec4 uPar;    // párpado de arriba: altura e inclinación; de abajo: lo mismo
uniform vec4 uHoja;   // costado, caída, temblor, -
uniform vec4 uMI,uMD; // manitos: x,y,z,radio
uniform vec3 uC[6];uniform vec3 uFl;uniform vec3 uVa; // seis colores de arriba a abajo; lo que viajaron; hacia dónde van y cuánto giran
uniform float uSin,uNo; // 1 = a oscuras: solo se ven los ojos y el brote
uniform vec3 uOla;    // dónde va la ola, cuánto se ve, hacia dónde (1 sube)
const float BASE=-.76;
mat3 G;int gM;float gH;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
vec3 local(vec3 p){
  p-=vec3(uPos.x,uPos.y+BASE,0.);p=G*p;
  float s=uPose.w;p.y/=s;p.xz*=sqrt(s);
  p.x-=uPos.w*p.y*p.y*.22;
  p.y+=BASE;return p;}
// el mochi: mismo perfil que el dibujo (lo más ancho a tres quintos de la altura, base más chata)
float cuerpo(vec3 p){
  float y=p.y>0.?p.y/1.075:p.y/.765,n=p.y>0.?2.06:2.5,r=length(p.xz);
  float g=pow(pow(r,n)+pow(abs(y),n),1./n);
  float d=(g-1.)*mix(.98,.74,smoothstep(.2,1.,abs(y)/max(g,.001)));
  return d;}
vec3 tallo(float t){return vec3(.05*t*t+uHoja.x*.22*t*t,1.0+.40*t,0.);}
float hoja(vec3 p,out float along){
  vec3 q=p-tallo(1.);
  q.xy=rot(.42-uHoja.x*.75-uHoja.y*.95)*q.xy;
  q.yz=rot(-.42)*q.yz;
  float L=.60,u=clamp(q.x/L,0.,1.);along=u;
  q.y-=.17*u*(1.-u)*1.6-uHoja.y*.12*u*u;
  q.z-=.05*sin(u*3.1)+uHoja.z*.03*u;
  float an=.205*pow(max(4.*u*(1.-u),0.),.62)*mix(1.12,.86,u);
  vec2 e=vec2(q.y/max(an,.02),q.z/.040);
  float d=(length(e)-1.)*min(.040,max(an,.02));
  d=max(d,abs(q.y)-an-.004);
  float fuera=max(-q.x,q.x-L);
  return fuera>0.?length(vec2(fuera,max(length(q.yz)-.012,0.))):max(d*.8,length(q.yz)-an-.05);}
float mano(vec3 p,vec4 m){vec3 q=(p-m.xyz)/vec3(1.18,1.,1.);return length(q)-m.w;}
float mapa(vec3 w){
  vec3 p=local(w);float d=cuerpo(p);gM=0;
  if(uMD.w>.012){float m=mano(p,uMD);if(uMI.w>.012)m=min(m,mano(p,uMI));if(m<d){d=m;gM=3;}}
  if(p.y>.8){
    float t=clamp((p.y-1.)/.40,0.,1.);float s=length(p-tallo(t))-mix(.046,.033,t);
    float a;float h=hoja(p,a);
    if(s<d){d=s;gM=1;}if(h<d){d=h;gM=2;gH=a;}
  }
  return d*.82;}
vec3 normal(vec3 p,float e){vec2 k=vec2(1.,-1.);
  return normalize(k.xyy*mapa(p+k.xyy*e)+k.yyx*mapa(p+k.yyx*e)+k.yxy*mapa(p+k.yxy*e)+k.xxx*mapa(p+k.xxx*e));}
vec3 rampa(float t){t=clamp(t,0.,1.)*5.;vec3 c=uC[0];for(int i=1;i<6;i++)c=mix(c,uC[i],clamp(t-float(i)+1.,0.,1.));return c;}
// dónde cae cada punto en la rampa: bandas que ondulan y un remolino que las tuerce (adaptado de visi, colour-glsl.ts)
vec3 color(vec3 p){
  vec2 at=vec2(p.x*1.02,(p.y-.15)*1.08);
  float g=uVa.z*.95*sin(uFl.z*1.7-2.4*length(at));at=rot(-g)*at;
  float d=.21*(uVa.x*sin(3.1*at.x-3.*uFl.x+1.3*at.y)+uVa.y*sin(3.1*at.y-3.*uFl.y+1.1*at.x)+.35*sin(uFl.z*1.3+2.*at.x));
  return rampa((1.-at.y)*.5+d);}
float azar(vec2 v){return fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453);}
// cuánto levanta la ola un puntito (o un pelito del borde)
float ola(vec2 f,float ru){float fr=uOla.x-(uOla.z*f.y+.22*sin(f.x*1.9+uFl.z)+.20*(ru-.5));return smoothstep(0.,.12,fr)*(1.-smoothstep(.28,.95,fr));}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
// un ojo que alumbra: x = blanco, y = resplandor. Los párpados lo recortan (idea de visi); afuera = +1 en la punta de afuera
vec2 ojo(vec2 at,float lado,float ab,float aa){
  float s=uOjo3.x*(1.+uOjo3.y*(lado>0.?1.:-.4));at/=s;
  float de=smoothstep(.2,.8,ab);
  at=rot(lado*uOjo.w*ab)*at;
  float w=uOjo.x*mix(1.12,1.,ab),h=mix(.024,uOjo.y,ab),c=uOjo.z;
  float k=at.x/w,kc=clamp(k,-1.25,1.25),y=at.y+c*(kc*kc-.45),pend=2.*c*kc/w;
  vec2 b=vec2(w,h),q=abs(vec2(at.x,y));float r=min(w,h);
  vec2 e=q-b+r;float caja=length(max(e,0.))+min(max(e.x,e.y),0.)-r;
  float oval=(length(q/b)-1.)*r;
  float d=mix(caja,mix(oval,caja,uOjo3.z),de*step(.0,h-.06))/sqrt(1.+pend*pend);
  float af=lado*k,bl=.24*r;
  float ar=y-uOjo.y*(mix(3.,uPar.x,de)+uPar.y*af),abj=uOjo.y*(uPar.w*af+.42*max(1.-af*af,-.6)-mix(3.,uPar.z,de))-y;
  d=smax(smax(d,ar,bl),abj,bl);
  return vec2(1.-smoothstep(-aa,aa,d*s),exp(-max(d,0.)*s/.085));}
void main(){
  vec2 p=(gl_FragCoord.xy-uCe)/uU;   // el lienzo tiene más aire arriba, para los saltos
  float z=1.+uPos.z;p.y=(p.y-BASE)/z+BASE;p.x/=z;
  float px=1./(uU*z);
  // sombra en el piso: se achica y se aclara cuando salta
  float alto=max(uPos.y,0.);
  vec2 so=vec2((p.x-uPos.x*.9)/(1.02-alto*.32),(p.y-(BASE-.035))/(.125-alto*.03));
  float sd=dot(so,so);float al=.34*(1.-uSin)*exp(-sd*1.6)*(1.-smoothstep(1.2,2.4,sd))/(1.+alto*2.4);
  vec4 res=vec4(uC[5]*.10*al,al);
  float cy=cos(uPose.x),sy=sin(uPose.x),cp=cos(uPose.y),sp=sin(uPose.y),cr=cos(uPose.z),sr=sin(uPose.z);
  G=mat3(cy,0.,sy, 0.,1.,0., -sy,0.,cy)*mat3(1.,0.,0., 0.,cp,-sp, 0.,sp,cp)*mat3(cr,-sr,0., sr,cr,0., 0.,0.,1.);
  vec2 ce=p-vec2(uPos.x,uPos.y+.44);
  if(dot(ce,ce)<6.2){
    vec3 ro=vec3(p,2.4),rd=vec3(0.,0.,-1.);float t=0.,mi=9.,tm=0.;bool toco=false;int mm=0;float mh=0.;
    for(int i=0;i<72;i++){float d=mapa(ro+rd*t);
      if(d<mi){mi=d;tm=t;mm=gM;mh=gH;}
      if(d<.0012){toco=true;break;}
      t+=max(d,.006);if(t>4.6)break;}
    float a=toco?1.:1.-smoothstep(0.,1.1*px,mi);
    // pelusa: donde pasa la ola, el borde levanta pelitos
    if(!toco&&uNo<.5&&uOla.y>.004&&mi<.075&&(mm==0)){
      vec3 q=local(ro+rd*tm);vec2 o=vec2(q.x,q.y-.1);float an=atan(o.x,o.y)*13.5;float ce3=floor(an+.5);
      float ru=azar(vec2(ce3,7.)),alt=.062*ola(vec2(q.x*1.5,q.y),ru)*uOla.y*(.55+.6*ru)*smoothstep(-.70,-.45,q.y);
      float hu=(abs(an-ce3)/13.5)*length(o)-.030*(1.-mi/max(alt,.0001));
      float pe=alt>2.*px&&mi<alt?1.-smoothstep(0.,1.4*px,hu):0.;
      if(pe>a){vec3 c=mix(color(q*.97),vec3(1.),.30+.45*mi/.062);res=vec4(c*pe+res.rgb*(1.-pe),pe+res.a*(1.-pe));}
    }
    if(a>0.){
      vec3 w=ro+rd*tm;vec3 n=normal(w,.004);vec3 q=local(w);
      vec3 L=normalize(vec3(-.5,.8,.62));
      float dif=.5+.5*dot(n,L),fr=pow(clamp(1.-max(n.z,0.),0.,1.),2.6);
      vec3 c;
      if(mm==1||mm==2){
        c=mm==1?vec3(.105,.55,.375):mix(vec3(.10,.55,.38),vec3(.22,.74,.50),mh*.6+.25*dif);
        c*=mix(.70,1.16,dif)*mix(1.,.86,uNo);c+=.16*fr*vec3(.6,1.,.8);
        c+=.22*pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),22.);
      }else{
        vec3 b=mm==3?mix(color(vec3(q.x*.7,q.y,.7)),vec3(1.),.22):color(q);
        vec3 honda=mix(b,b*b*(1.25-.25*b),.62);                // la sombra es el mismo color, más hondo; nunca gris
        c=mix(honda,b,smoothstep(.05,.80,dif));
        c=mix(c,b*1.03+.02,smoothstep(.70,1.,dif));
        c=mix(c,mix(b,vec3(1.),.62),.55*fr);       // la luz se cuela por el borde, como en un caramelo
        c+=.10*b*smoothstep(-.35,-1.,n.y);      // rebote del piso
        vec3 h=normalize(L+vec3(0.,0.,1.));
        vec3 br=vec3(1.);c+=br*(.11*pow(max(dot(n,h),0.),60.)+.045*pow(max(dot(n,h),0.),10.));
        if(mm==3){c=mix(mix(c,honda,.10),vec3(.012,.03,.024)+vec3(.10,.34,.25)*(fr*.8+.2*pow(dif,4.)),uNo);}
        else{
          // sombra suave de las manitos y de la hojita
          if(uMD.w>.012){float o=min(length(q-uMI.xyz)+(uMI.w<.03?9.:0.),length(q-uMD.xyz));c*=1.-.26*smoothstep(.38,.14,o);}
          c*=1.-.20*smoothstep(.24,.03,length(q-vec3(0.,1.03,0.)));
          vec2 f=vec2(atan(q.x,q.z)*.98,q.y);float de=smoothstep(-.05,.25,q.z);
          // ola de puntitos
          if(uOla.y>.004){
            float paso=.092;vec2 g=f/paso;float fi=floor(g.y/.866+.5);g.x-=.5*mod(fi,2.);vec2 ce2=vec2(floor(g.x+.5),fi);
            float ru=azar(ce2);
            float on=ola(vec2(f.x,q.y),ru);
            float di=length(vec2(g.x-ce2.x,g.y-fi*.866));
            c=mix(c,vec3(1.),on*uOla.y*.72*(1.-smoothstep(.13,.13+2.*px/paso,di/(.55+.75*on)))*de);}
          c=mix(c,vec3(.010,.022,.018)+vec3(.10,.34,.25)*(fr*.85+.16*pow(dif,5.)),uNo);
          vec2 ee=f-vec2(uOjo2.x,.10+uOjo2.y);
          float aa=1.3*px;
          // cachetes
          float ch=exp(-dot((ee-vec2(-.50,-.20))/vec2(.15,.095),(ee-vec2(-.50,-.20))/vec2(.15,.095)))+exp(-dot((ee-vec2(.50,-.20))/vec2(.15,.095),(ee-vec2(.50,-.20))/vec2(.15,.095)));
          c=mix(c,vec3(1.,.42,.56),.55*uOjo3.w*ch*de*(1.-uNo));
          vec2 oi=ojo(ee-vec2(-.345,0.),-1.,uOjo2.z,aa),od=ojo(ee-vec2(.345,0.),1.,uOjo2.w,aa);
          float ha=max(oi.y,od.y);
          c=mix(c,c*c*(1.18-.18*c),.55*smoothstep(.02,.32,ha)*de);   // un tono más hondo alrededor, para que el blanco se despegue
          c=mix(c,vec3(1.),.80*pow(ha,2.6)*de);
          c=mix(c,vec3(1.),max(oi.x,od.x)*de);
        }
      }
      c=clamp(c,0.,1.);
      res=vec4(c*a+res.rgb*(1.-a),a+res.a*(1.-a));
    }
  }
  gl_FragColor=res;
}`);if(!n||!r)return null;let i=e.createProgram();if(e.attachShader(i,n),e.attachShader(i,r),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return null;e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let a=e.getAttribLocation(i,`a`);return e.enableVertexAttribArray(a),e.vertexAttribPointer(a,2,e.FLOAT,!1,0,0),i}Object.keys(t);export{u as crear};