/* Gota: una sola pieza 3D que se transforma. Shader propio para la web de Teire, sin librerías.
   El remolino de color está adaptado de visi (MIT, Copyright (c) 2026 joshkim456; ver CREDITOS.md). El cuerpo de Pepi es el de pepi3d.js.
   const g=Gota.crear(canvas); g.meta({forma,x,y,s,...}); g.cuadro(dt); g.ahora */
(function(){
'use strict';
const V='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const F=`precision highp float;
uniform vec2 uCe;uniform float uU,uT,uA,uB,uM,uAc,uBl,uAl,uGl;
uniform vec3 uRo,uFl;uniform vec3 uC[6];uniform vec3 uG[6];uniform vec3 uMa[2];uniform float uLi;
uniform vec4 uOjo,uOjo2,uOjo3,uPar;
uniform vec4 uCara;uniform float uCr; // cara en cualquier forma: x, y, tamaño, cuánto; y cuánto se vuelve crema (los ojos que alumbran)
uniform vec3 uOla; // la textura de visi: por dónde va la ola, cuánto se ve, hacia dónde (1 sube)
mat3 G;float gK;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
float caja(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float dona(vec3 p,float R,float r){return length(vec2(length(p.xy)-R,p.z))-r;}
vec2 une(vec2 a,vec2 b){return a.x<b.x?a:b;}
float hojita(vec3 q,float L,float an,float gr){ // hoja acolchada que sale del origen hacia +x: dos arcos que se juntan en una punta redondeada
  float u=clamp(q.x/L,0.,1.),R=.022,w=an*1.06-R,h=L*.5;q.y-=.10*L*u*(1.-u);w*=mix(1.06,.94,u);
  float d=.5*(h*h-w*w)/w;vec2 k=vec2(abs(q.x-h),abs(q.y));
  float e=(h*k.y<d*(k.x-h)?length(k-vec2(h,0.)):length(k+vec2(0.,d))-d-w)-R; // distancia al borde, en el plano
  float s=max(1.+e/an,0.),z=q.z/gr,l=length(vec2(s,z));return (l-1.)*l/max(length(vec2(s/an,z/gr)),.5)*.8;}
vec2 marca(vec3 p){
  float d=cap(p,vec3(-.108,.815,0.),vec3(-.108,-.692,0.),.215);
  vec2 c=p.xy-vec2(.323,-.692);float ar=(c.x<0.&&c.y<0.)?length(vec2(length(c)-.431,p.z))-.215:9.;
  d=min(d,min(ar,cap(p,vec3(.323,-1.123,0.),vec3(.508,-1.123,0.),.215)));
  d=smin(d,cap(p,vec3(-.66,.046,0.),vec3(.554,.046,0.),.215),.05);
  vec3 h=p-vec3(.30,.27,.0);h.xy=rot(.90)*h.xy;
  return une(vec2(d,0.),vec2(hojita(h,1.10,.30,.15),1.));}
float mochi(vec3 p){float y=p.y>0.?p.y/1.075:p.y/.765,n=p.y>0.?2.06:2.5,r=length(p.xz);
  float g=pow(pow(r,n)+pow(abs(y),n),1./n);return (g-1.)*mix(.98,.74,smoothstep(.2,1.,abs(y)/max(g,.001)));}
vec2 pepi(vec3 p){vec2 r=vec2(mochi(p),4.);
  if(p.y>.8){float t=clamp((p.y-1.)/.4,0.,1.);r=une(r,vec2(length(p-vec3(.05*t*t,1.+.4*t,0.))-mix(.046,.033,t),1.));
    vec3 h=p-vec3(.05,1.4,0.);h.xy=rot(.42)*h.xy;h.yz=rot(-.42)*h.yz;r=une(r,vec2(hojita(h,.6,.21,.045),1.));}
  return r;}
vec2 flechita(vec3 p){ // el cursor
  vec2 q=rot(-.42)*p.xy;q.y-=1.;q.x=abs(q.x);
  float c=dot(q-vec2(.0,.0),vec2(.914,.406)),b=-(q.y+1.62)+.62*(.74-q.x)*.9;float d=smax(c,b,.12);
  vec2 k=vec2(q.x,q.y+1.66);vec2 e=abs(k)-vec2(.15,.50);d=smin(d,length(max(e,0.))+min(max(e.x,e.y),0.),.08);
  vec2 w=vec2(d,abs(p.z)-.16);return vec2(min(max(w.x,w.y),0.)+length(max(w,0.))-.13,0.);}
vec2 brote(vec2 r,vec3 q,float h){ // la hojita de Pepi arriba de cualquier cosa
  q/=h;if(q.y<-.2)return r;float t=clamp(q.y/.4,0.,1.);r=une(r,vec2((length(q-vec3(.05*t*t,.4*t,0.))-mix(.06,.045,t))*h,1.));
  q-=vec3(.05,.4,0.);q.xy=rot(.42)*q.xy;q.yz=rot(-.42)*q.yz;return une(r,vec2(hojita(q,.6,.21,.055)*h,1.));}
vec2 cosa(float f,vec3 p){ // en qué se convierte Pepi en «Cuatro formas»: compu, libro, valija y casa
#ifdef F16
  if(f<16.5){vec3 q=p-vec3(0.,.20,-.30);q.yz=rot(-.20)*q.yz;vec2 r=vec2(caja(q,vec3(1.24,.82,.09),.085),0.);
    r=une(r,vec2(caja(p-vec3(0.,-.70,.34),vec3(1.34,.085,.66),.08),0.));
    float k=caja(p-vec3(0.,-.605,.10),vec3(1.08,.03,.065),.025);k=min(k,caja(p-vec3(0.,-.605,.28),vec3(1.08,.03,.065),.025));k=min(k,caja(p-vec3(0.,-.605,.46),vec3(1.08,.03,.065),.025));k=min(k,caja(p-vec3(0.,-.605,.76),vec3(.34,.02,.13),.02));
    r=une(r,vec2(k,2.));return brote(r,p-vec3(0.,1.0,-.48),.72);}
#endif
#ifdef F17
  if(abs(f-17.)<.5){vec2 r=vec2(caja(p-vec3(0.,0.,.27),vec3(.90,1.14,.075),.07),0.);r=une(r,vec2(caja(p-vec3(0.,0.,-.27),vec3(.90,1.14,.075),.07),0.));
    r=une(r,vec2(caja(p-vec3(-.82,0.,0.),vec3(.10,1.14,.34),.09),22.));r=une(r,vec2(caja(p-vec3(.0,0.,0.),vec3(.82,1.05,.21),.03),2.));return brote(r,p-vec3(.30,1.0,0.),.78);}
#endif
#ifdef F18
  if(abs(f-18.)<.5){vec2 r=vec2(caja(p-vec3(0.,-.16,0.),vec3(1.16,.82,.38),.26),0.);
    float t=min(caja(p-vec3(-.74,-.16,0.),vec3(.10,.85,.41),.09),caja(p-vec3(.74,-.16,0.),vec3(.10,.85,.41),.09));r=une(r,vec2(t,22.));
    vec2 k=abs(p.xy-vec2(0.,.72))-vec2(.36,.24)+.16;float o=length(max(k,0.))+min(max(k.x,k.y),0.)-.16;r=une(r,vec2(length(vec2(o,p.z))-.08,2.));
    float u=min(length(p-vec3(-.74,-1.05,0.)),length(p-vec3(.74,-1.05,0.)))-.13;r=une(r,vec2(u,3.));return brote(r,p-vec3(.0,1.0,0.),.68);}
#endif
#ifdef F19
  if(abs(f-19.)<.5){vec2 g=vec2(abs(p.x),p.y);vec2 r=vec2(smax(caja(p-vec3(0.,.10,0.),vec3(.96,1.18,.62),.14),dot(g-vec2(0.,1.0),vec2(.568,.823)),.04),0.);
    vec3 q=vec3(abs(p.x)-.60,p.y-.70,p.z);q.xy=rot(-.604)*q.xy;r=une(r,vec2(caja(q,vec3(.80,.115,.80),.11),22.));
    r=une(r,vec2(caja(p-vec3(.58,.98,-.12),vec3(.17,.34,.17),.07),2.));return brote(r,p-vec3(.58,1.28,-.12),.62);}
#endif
  return vec2(9.,0.);
}
vec2 malabar(vec3 p,vec3 w){ // Pepi con sus manitos; lo que tira (los íconos de los agentes) lo dibuja la página con api.puntos
  vec2 r=pepi(p);for(int i=0;i<2;i++){vec3 h=w-uMa[i];r=une(r,vec2((length(h*vec3(1.,1.22,1.))-.235)*.86,5.));}
  return r;}
// cada figura se incluye solo si hace falta (F0…F20): así cada programa es chico y arranca rápido
vec2 forma(float f,vec3 p,vec3 w){
#ifdef F20
  if(abs(f-20.)<.5)return malabar(p,w);
#endif
#ifdef F0
  if(abs(f-0.)<.5)return marca(p);
#endif
#ifdef F1
  if(abs(f-1.)<.5){float o=sin(p.x*2.6+uT*1.1)*sin(p.y*2.3+uT*.9)*sin(p.z*2.5+uT*.7);return vec2(length(p)-.95-.05*o,0.);}
#endif
#ifdef F2
  if(abs(f-2.)<.5){float d=length(w)-.56-.03*sin(w.x*5.+uT*1.4)*sin(w.y*4.+uT);for(int i=0;i<6;i++)d=smin(d,length(w-uG[i])-.335,.30);return vec2(d,0.);}
#endif
#ifdef F3
  if(abs(f-3.)<.5){vec2 r=vec2(9.,0.);for(int i=0;i<4;i++){float k=float(i),a=1.-min(1.,abs(uAc-k));vec3 q=p-vec3(.78*a,.72-.48*k+.0*a,.0);float d=caja(q,vec3(.98,.135,.98),.13);if(d<r.x)r=vec2(d,10.+k);}return r;}
#endif
#ifdef F4
  if(abs(f-4.)<.5)return vec2(cap(p,vec3(-1.45,0.,0.),vec3(1.45,0.,0.),.40),0.);
#endif
#ifdef F5
  if(abs(f-5.)<.5)return pepi(p);
#endif
#ifdef F6
  if(abs(f-6.)<.5)return vec2(dona(p,1.32,.27+.03*sin(atan(p.y,p.x)*5.+uT*1.5)),0.);
#endif
#ifdef F7
  if(abs(f-7.)<.5)return flechita(p);
#endif
#ifdef F8
  if(abs(f-8.)<.5){vec2 r=vec2(caja(p-vec3(-.88,.12,0.),vec3(.37,1.05,.17),.15),20.);r=une(r,vec2(caja(p-vec3(0.,.47,0.),vec3(.37,.70,.17),.15),21.));
    r=une(r,vec2(caja(p-vec3(.88,.27,0.),vec3(.37,.90,.17),.15),22.));
    float t=caja(p-vec3(-.88,.72,.20),vec3(.25,.23,.07),.06);t=min(t,caja(p-vec3(-.88,.12,.20),vec3(.25,.23,.07),.06));t=min(t,caja(p-vec3(0.,.72,.20),vec3(.25,.23,.07),.06));t=min(t,caja(p-vec3(.88,.72,.20),vec3(.25,.23,.07),.06));t=min(t,caja(p-vec3(.88,.12,.20),vec3(.25,.23,.07),.06));
    return une(r,vec2(t,2.));}
#endif
#ifdef F9
  if(abs(f-9.)<.5){vec2 r=vec2(caja(p-vec3(-.88,.68,0.),vec3(.52,.40,.20),.17),20.);r=une(r,vec2(caja(p-vec3(.88,-.68,0.),vec3(.52,.40,.20),.17),22.));
    vec2 c=p.xy-vec2(-.05,-.0);float s=c.x+c.y>0.?1.:-1.;
    float a=cap(p,vec3(-.30,.68,0.),vec3(.45,.68,0.),.075);a=min(a,cap(p,vec3(.88,.25,0.),vec3(.88,-.10,0.),.075));
    vec2 k=p.xy-vec2(.45,.25);if(k.x>0.&&k.y>0.)a=min(a,length(vec2(length(k)-.43,p.z))-.075);
    a=min(a,min(cap(p,vec3(.88,-.13,0.),vec3(.66,.08,0.),.075),cap(p,vec3(.88,-.13,0.),vec3(1.10,.08,0.),.075)));return une(r,vec2(a,2.));}
#endif
#ifdef F10
  if(abs(f-10.)<.5){float d=caja(p,vec3(.86,1.12,.12),.11);vec2 k=p.xy-vec2(.86,1.12);d=smax(d,(k.x+k.y+.46)*.707,.05);
    float b=caja(p-vec3(-.46,-.52,.16),vec3(.13,.24,.10),.06);b=min(b,caja(p-vec3(-.12,-.40,.16),vec3(.13,.36,.10),.06));b=min(b,caja(p-vec3(.22,-.24,.16),vec3(.13,.52,.10),.06));b=min(b,caja(p-vec3(.56,-.04,.16),vec3(.13,.72,.10),.06));
    b=min(b,cap(p,vec3(-.52,.72,.13),vec3(.18,.72,.13),.055));b=min(b,cap(p,vec3(-.52,.50,.13),vec3(-.12,.50,.13),.055));return une(vec2(d,0.),vec2(b,2.));}
#endif
#ifdef F11
  if(abs(f-11.)<.5){float d=caja(p-vec3(0.,.14,0.),vec3(1.18,.80,.26),.25);vec3 k=p-vec3(-.62,-.72,0.);k.xy=rot(-.5)*k.xy;d=smin(d,caja(k,vec3(.22,.34,.13),.12),.16);
    float o=uCara.w>.5?9.:min(length(p-vec3(-.5,.14,.27)),min(length(p-vec3(0.,.14+.10*sin(uT*3.),.27)),length(p-vec3(.5,.14,.27))))-.15;return une(vec2(d,0.),vec2(o,2.));}
#endif
#ifdef F12
  if(abs(f-12.)<.5){vec3 a=p;a.xy=rot(.62)*a.xy;vec3 b=a;a.x+=.62;b.x-=.62;b=b.xzy;a.x-=clamp(a.x,-.34,.34);b.x-=clamp(b.x,-.34,.34);return une(vec2(dona(a,.48,.17),20.),vec2(dona(b,.48,.17),22.));}
#endif
#ifdef F13
  if(abs(f-13.)<.5){vec2 r=vec2(dona(p,1.05,.17),0.);float an=atan(p.y,p.x);
    r=une(r,vec2(length(vec3(p.xy,p.z*2.4))-.92,20.));
    float m=min(cap(p,vec3(0.,0.,.42),vec3(0.,.58,.40),.075),cap(p,vec3(0.,0.,.42),uCara.w>.5?vec3(.36,.22,.40):vec3(-.36,-.22,.40),.075));return une(r,vec2(m*.8,2.));}
#endif
#ifdef F14
  if(abs(f-14.)<.5){float d=caja(p,vec3(.60,1.20,.13),.13);vec2 r=vec2(d,0.);
    r=une(r,vec2(cap(p,vec3(-.12,.93,.16),vec3(.12,.93,.16),.045),2.));if(uCara.w>.5)return r;
    float t=caja(p-vec3(0.,.42,.17),vec3(.38,.25,.04),.04);r=une(r,vec2(t,20.));t=caja(p-vec3(0.,-.18,.17),vec3(.38,.25,.04),.04);r=une(r,vec2(t,22.));t=caja(p-vec3(0.,-.72,.17),vec3(.38,.18,.04),.04);return une(r,vec2(t,2.));}
#endif
#ifdef F15
  if(abs(f-15.)<.5){ // dos ojos con el brote; uAc los junta hasta que son una sola gota
    float k=clamp(uAc,0.,1.),x=.62*(1.-k),ry=.56*mix(.2,1.,uOjo2.z);vec3 e=vec3(mix(.43,.62,k),mix(ry,.62,k),mix(.30,.62,k));vec3 a=p+vec3(x,0.,0.),b=p-vec3(x,0.,0.);
    float m=min(e.x,min(e.y,e.z)),d=smin((length(a/e)-1.)*m,(length(b/e)-1.)*m,.02+.4*k);vec2 r=vec2(d,0.);float h=1.-k*3.;
    if(h>.02){vec3 q=(p-vec3(0.,.52,0.))/h;float z=clamp(q.y/.34,0.,1.);r=une(r,vec2((length(q-vec3(.04*z*z,.34*z,0.))-mix(.045,.034,z))*h,1.));q-=vec3(.04,.34,0.);vec3 i=q;i.xy=rot(.62)*i.xy;r=une(r,vec2(hojita(i,.62,.20,.05)*h,1.));i=q;i.x=-i.x;i.xy=rot(.42)*i.xy;r=une(r,vec2(hojita(i,.40,.14,.05)*h,1.));}
    return r;}
#endif
#ifdef COSA
  return cosa(f,p);
#endif
  return vec2(9.,0.);
}
// Un solo lugar llama a forma(): si se repite, el compilador copia todo el código cada vez y tarda minutos en arrancar.
float mapa(vec3 w){vec3 p=G*w;float d=0.;
  for(int k=0;k<2;k++){if(k==1&&uM<=.001)break;vec2 a=forma(k==0?uA:uB,p,w);if(k==0){d=a.x;gK=a.y;}else{d=mix(d,a.x,uM);if(uM>.5)gK=a.y;}}
  if(uBl>.001)d+=uBl*.11*sin(p.x*3.1+uT*2.)*sin(p.y*3.4+uT*1.7)*sin(p.z*3.+uT*1.3);
  return d*.82;}
vec3 rampa(float t){t=clamp(t,0.,1.)*5.;vec3 c=uC[0];for(int i=1;i<6;i++)c=mix(c,uC[i],clamp(t-float(i)+1.,0.,1.));return c;}
vec3 color(vec3 p){vec2 at=vec2(p.x*.92+p.z*.25,p.y*.92);
  float g=.85*sin(uFl.z*1.7-2.1*length(at));at=rot(-g)*at;
  float d=.21*(.7*sin(2.8*at.x-3.*uFl.x+1.3*at.y)+.9*sin(2.8*at.y-3.*uFl.y+1.1*at.x)+.35*sin(uFl.z*1.3+2.*at.x));
  return rampa((1.-at.y)*.5+d);}
float azar(vec2 v){return fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453);}
// cuánto levanta la ola un puntito (o un pelito del borde); misma cuenta que pepi3d.js
float ola(vec2 f,float ru){float fr=uOla.x-(uOla.z*f.y+.22*sin(f.x*1.9+uFl.z)+.20*(ru-.5));return smoothstep(0.,.12,fr)*(1.-smoothstep(.28,.95,fr));}
vec2 ojo(vec2 at,float lado,float ab,float aa){
  float s=uOjo3.x*(1.+uOjo3.y*(lado>0.?1.:-.4));at/=s;float de=smoothstep(.2,.8,ab);at=rot(lado*uOjo.w*ab)*at;
  float w=uOjo.x*mix(1.12,1.,ab),h=mix(.024,uOjo.y,ab),c=uOjo.z,k=at.x/w,kc=clamp(k,-1.25,1.25),y=at.y+c*(kc*kc-.45),pend=2.*c*kc/w;
  vec2 b=vec2(w,h),q=abs(vec2(at.x,y));float r=min(w,h);vec2 e=q-b+r;float cj=length(max(e,0.))+min(max(e.x,e.y),0.)-r,ov=(length(q/b)-1.)*r;
  float d=mix(cj,mix(ov,cj,uOjo3.z),de*step(.0,h-.06))/sqrt(1.+pend*pend),af=lado*k,bl=.24*r;
  float ar=y-uOjo.y*(mix(3.,uPar.x,de)+uPar.y*af),abj=uOjo.y*(uPar.w*af+.42*max(1.-af*af,-.6)-mix(3.,uPar.z,de))-y;
  d=smax(smax(d,ar,bl),abj,bl);return vec2(1.-smoothstep(-aa,aa,d*s),exp(-max(d,0.)*s/.085));}
void main(){
  vec2 p=(gl_FragCoord.xy-uCe)/uU;float px=1./uU,R=length(p);
  if(R>uLi)discard;
  float cy=cos(uRo.x),sy=sin(uRo.x),cp=cos(uRo.y),sp=sin(uRo.y),cr=cos(uRo.z),sr=sin(uRo.z);
  G=mat3(cr,-sr,0., sr,cr,0., 0.,0.,1.)*mat3(1.,0.,0., 0.,cp,-sp, 0.,sp,cp)*mat3(cy,0.,sy, 0.,1.,0., -sy,0.,cy);
  vec3 ro=vec3(p,2.7),rd=vec3(0.,0.,-1.);float t=0.,mi=9.,tm=0.;bool toco=false;float mk=0.;
  float a=0.;vec3 w=vec3(0.),n=vec3(0.),k=vec3(0.);int fase=0;
  float corte=px<.0012?.004:max(.0014,.3*px);// de cerquísima alcanza con menos precisión: es todo degradado
  for(int i=0;i<90;i++){ // primero avanza hasta tocar; después, cuatro pasos más para saber hacia dónde mira la superficie
    float d=mapa(fase==0?ro+rd*t:w+k*.0035);

    if(fase==0){if(d<mi){mi=d;tm=t;mk=gK;}if(d<corte)toco=true;else t+=max(d,.006);
      if(toco||t>4.6||i>83){a=toco?1.:1.-smoothstep(0.,1.2*px,mi);if(a<=0.)break;w=ro+rd*tm;fase=1;k=vec3(1.,-1.,-1.);}}
    else{n+=k*d;fase++;if(fase>4)break;k=fase==2?vec3(-1.,-1.,1.):fase==3?vec3(-1.,1.,-1.):vec3(1.);}}
  vec3 lz=color(vec3(p*.8,.5));float gl2=uGl*exp(-max(mi,0.)*2.6)*smoothstep(2.6,1.2,R);
  vec4 res=vec4(lz*gl2*.42,gl2*.10);
  // pelusa: donde pasa la ola, el borde de Pepi levanta pelitos
  if(a<=0.&&uOla.y>.004&&mi<.075&&mk>3.5&&mk<4.5){
    vec3 q=G*(ro+rd*tm);vec2 o=vec2(q.x,q.y-.1);float an=atan(o.x,o.y)*13.5,ce=floor(an+.5),ru=azar(vec2(ce,7.)),alt=.062*ola(vec2(q.x*1.5,q.y),ru)*uOla.y*(.55+.6*ru)*smoothstep(-.70,-.45,q.y);
    float hu=(abs(an-ce)/13.5)*length(o)-.030*(1.-mi/max(alt,.0001)),pe=alt>2.*px&&mi<alt?1.-smoothstep(0.,1.4*px,hu):0.;
    vec3 c=mix(color(q*.97),vec3(1.),.30+.45*mi/.062);res=vec4(c*pe+res.rgb*(1.-pe),pe+res.a*(1.-pe));}
  if(a>0.){
    n=normalize(n);vec3 q=G*w;
    vec3 L=normalize(vec3(-.5,.8,.62)),v=vec3(0.,0.,1.),r=reflect(-v,n);
    float dif=.5+.5*dot(n,L),fr=pow(clamp(1.-max(n.z,0.),0.,1.),2.4);vec3 b,c;
    if(mk<.5||mk>=3.5&&mk<4.5){b=mix(color(q),vec3(.957,.945,.905),uCr);if(abs((uM<.5?uA:uB)-14.)<.4&&q.z>0.){vec2 e=abs(q.xy)-vec2(.50,1.09)+.09;float s=length(max(e,0.))+min(max(e.x,e.y),0.)-.09;b=mix(b,vec3(.045,.075,.06),1.-smoothstep(-px,px,s));}
      if(abs((uM<.5?uA:uB)-16.)<.4){vec3 z=q-vec3(0.,.20,-.30);z.yz=rot(-.20)*z.yz;if(z.z>.05&&z.z<.13){vec2 e=abs(z.xy)-vec2(1.12,.70)+.06;float s=length(max(e,0.))+min(max(e.x,e.y),0.)-.06;b=mix(b,vec3(.045,.075,.06),1.-smoothstep(-px,px,s));}}}
    else if(mk<1.5)b=mix(vec3(.13,.62,.42),vec3(.42,.88,.66),dif);
    else if(mk<2.5)b=vec3(.965,.95,.915);
    else if(mk<3.5)b=vec3(.045,.075,.06);
    else if(mk<5.5)b=color(w*.5+vec3(0.,.1,0.));
    else if(mk<14.){float k=mk-10.,z=1.-min(1.,abs(uAc-k));b=k<.5?vec3(.37,.83,.63):k<1.5?vec3(.98,.80,.33):k<2.5?vec3(.47,.76,.93):vec3(.96,.53,.42);b=mix(b*.80+.12,b*1.04,z);b=mix(b,color(q),.16);}
    else if(mk>29.5){int k=int(mk-29.5);vec3 g=k==0?uG[0]:k==1?uG[1]:k==2?uG[2]:k==3?uG[3]:k==4?uG[4]:uG[5];float z=float(k);b=mix(rampa(mod(z*.4+.1,1.2)*.8+(w.y-g.y)*.55),rampa(mod(z*.4+.1,1.2)*.8+.16+(w.x-g.x)*.4),.4);}
    else b=mix(color(q*.8+vec3(0.,(mk-21.)*.45,0.)),color(vec3((mk-21.)*.7,.2,0.)),.35);
    vec3 ho=mk>1.5&&mk<2.5?b*vec3(.74,.78,.80):mix(b,b*b*(1.25-.25*b),.66);
    c=mix(ho,b,smoothstep(.05,.78,dif));c=mix(c,b*1.04+.02,smoothstep(.70,1.,dif));
    c=mix(c,mix(b,vec3(1.),.62),(mk>2.5&&mk<3.5?.12:.55)*fr);c+=.10*b*smoothstep(-.35,-1.,n.y);
    float br=pow(max(dot(n,normalize(L+v)),0.),70.)*.30+smoothstep(.62,.80,r.y)*smoothstep(-.75,-.35,r.x)*smoothstep(.35,.0,r.x)*.16+smoothstep(.80,.92,r.x)*.10*smoothstep(-.6,.2,r.y);
    c+=br*(1.-uCr);if(mk<.5)c=mix(c,mix(vec3(.70,.90,.80),vec3(.965,.95,.915),smoothstep(-.05,.75,n.z)),uCr);
    bool pe=mk>3.5&&mk<4.5&&q.z>-.2;
    if(pe||(uCara.w>.01&&!(mk>3.5&&mk<4.5)&&(mk<.5||mk>2.5))){
      vec2 f=pe?vec2(atan(q.x,q.z)*.98,q.y):(q.xy-uCara.xy)/uCara.z+vec2(0.,.10);float de=pe?smoothstep(-.05,.25,q.z):smoothstep(.12,.5,(G*n).z)*uCara.w,aa=1.3*px/(pe?1.:uCara.z);vec2 ee=f-vec2(uOjo2.x,.10+uOjo2.y);
      if(pe&&uOla.y>.004){ // ola de puntitos
        float paso=.092;vec2 g=f/paso;float fi=floor(g.y/.866+.5);g.x-=.5*mod(fi,2.);vec2 ce=vec2(floor(g.x+.5),fi);float on=ola(vec2(f.x,q.y),azar(ce)),di=length(vec2(g.x-ce.x,g.y-fi*.866));
        c=mix(c,vec3(1.),on*uOla.y*.72*(1.-smoothstep(.13,.13+2.*px/paso,di/(.55+.75*on)))*de*smoothstep(4.5,8.,paso/px));}
      vec2 k1=(ee-vec2(-.50,-.20))/vec2(.15,.095),k2=(ee-vec2(.50,-.20))/vec2(.15,.095);c=mix(c,vec3(1.,.42,.56),.55*uOjo3.w*(exp(-dot(k1,k1))+exp(-dot(k2,k2)))*de);
      vec2 oi=ojo(ee-vec2(-.345,0.),-1.,uOjo2.z,aa),od=ojo(ee-vec2(.345,0.),1.,uOjo2.w,aa);float ha=max(oi.y,od.y);
      c=mix(c,c*c*(1.18-.18*c),.55*smoothstep(.02,.32,ha)*de);c=mix(c,vec3(1.),.80*pow(ha,2.6)*de);c=mix(c,vec3(1.),max(oi.x,od.x)*de);}
    c=clamp(c,0.,1.);res=vec4(c*a+res.rgb*(1.-a),a+res.a*(1.-a));
  }
  gl_FragColor=res*uAl;
}`;
const N={t:0,gota:1,gotas:2,pila:3,isla:4,pepi:5,aro:6,mouse:7,tablero:8,flecha:9,papel:10,chat:11,link:12,reloj:13,celu:14,ojos:15,compu:16,libro:17,valija:18,casa:19,malabar:20};
const rgb=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)/255),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),at=(r,m,dt,v)=>m+(r-m)*Math.exp(-dt*v);
function crear(cv,op={}){
  const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:false,powerPreference:'high-performance'});if(!gl)return null;
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  // Un programa por cada par de figuras (la que está y la que viene). Se preparan de a uno, en segundo plano, en el orden de la página.
  const par=gl.getExtension('KHR_parallel_shader_compile'),progs={},cola=[],NU=['uCe','uU','uT','uA','uB','uM','uAc','uBl','uAl','uGl','uRo','uFl','uC','uG','uOjo','uOjo2','uOjo3','uPar','uCara','uCr','uMa','uLi','uOla'];
  let U=null,actual=null,saltar=4,previo=0;const clave=(a,b)=>Math.min(a,b)+'-'+Math.max(a,b);
  function pedir(a,b){const k=clave(a,b);if(progs[k])return progs[k];
    const s=(t,c)=>{const x=gl.createShader(t);gl.shaderSource(x,c);gl.compileShader(x);return x},de=[...new Set([a,b])],P=gl.createProgram(),v=s(gl.VERTEX_SHADER,V),f=s(gl.FRAGMENT_SHADER,de.map(n=>'#define F'+n+'\n').join('')+(de.some(n=>n>15&&n<20)?'#define COSA\n':'')+F);
    gl.attachShader(P,v);gl.attachShader(P,f);gl.bindAttribLocation(P,0,'a');gl.linkProgram(P);return progs[k]={k,P,v,f,desde:performance.now(),listo:false}}
  function lista(e){if(e.listo||e.mal)return e.listo;if(par&&!gl.getProgramParameter(e.P,par.COMPLETION_STATUS_KHR))return false;
    if(!gl.getProgramParameter(e.P,gl.LINK_STATUS)){e.mal=true;if(!gl.isContextLost())console.error('Gota',e.k,gl.getShaderInfoLog(e.f)||gl.getProgramInfoLog(e.P));return false}
    e.U={};NU.forEach(k=>e.U[k]=gl.getUniformLocation(e.P,k));e.ms=performance.now()-e.desde;return e.listo=true}
  function usar(e){if(actual===e)return;actual=e;saltar=4;previo=0;U=e.U;gl.useProgram(e.P);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)}
  // prepara el próximo par de la cola recién cuando terminó el anterior
  let enCurso=null;function adelantar(){if(enCurso&&!lista(enCurso)&&!enCurso.mal)return;enCurso=null;while(cola.length){const [a,b]=cola.shift();if(!progs[clave(a,b)]){enCurso=pedir(a,b);return}}}
  // E = cómo está ahora; T = adónde va
  const T={forma:'t',x:0,y:0,s:100,gi:0,ca:0,la:0,ab:0,ac:0,al:1,br:1,c:null,vel:7,mx:0,my:0,cx:0,cy:0,cs:1,cw:0,cr:0},E={cx:0,cy:0,cs:1,cw:0,cr:0,x:0,y:0,s:1,gi:0,ca:0,la:0,ab:0,ac:0,al:0,br:1};
  let A=0,B=0,M=0,t=0,pul=0,giro=0,giros=0,fl=[0,0,0],primera=true,parp=2,cerr=0,abr=1,ol=-9,olV=0,olS=1,otra=1.2,hum='';const col=[...Array(6)].map(()=>[.2,.8,.5]),tin=new Float32Array(18),gG=new Float32Array(18),gM=new Float32Array(6),K=window.Pepi3D?Pepi3D.NORMAL:{},HU=window.Pepi3D?Pepi3D.DATOS:{},ojos=Object.assign({},K);
  gl.enable(gl.SCISSOR_TEST);
  /* La nitidez se ajusta sola: cada tanto se mide cuánto tarda de verdad la placa en dibujar y se elige la mayor nitidez que entra en el tiempo de un cuadro.
     Pepi chico se ve nítido en cualquier equipo; a pantalla completa, que es puro degradado, baja lo que haga falta. Quieto se afina, en movimiento se aliviana. */
  const NIV=[1,.84,.7,.58,.48,.4,.33,.27,.22],LLAVE='teire-ritmo';let niv=3,costo=0,proximo=0,areaV=0,cuando=0,sondeo=0,areaS=0,cambioN=0,movio=0;
  try{costo=parseFloat(sessionStorage.getItem(LLAVE))||0}catch(e){}
  addEventListener('scroll',()=>{movio=performance.now()},{passive:true});
  const tope=()=>Math.min(devicePixelRatio||1,innerWidth<=820?1.5:1.25);
  function medir(){const d=tope()*NIV[niv];cv.width=Math.round(innerWidth*d);cv.height=Math.round(innerHeight*d)}
  function afinar(area){ // area: lo que se va a dibujar, en puntos de pantalla
    // lo chico nunca baja de un punto por punto de pantalla: ahí se notaría y casi no cuesta
    if(!costo)return;const ya=performance.now(),da=ya-movio<350?(costo>60?5:8):13,to=tope(),piso=!op.sinPlaca&&area<innerWidth*innerHeight*.3?NIV.findLastIndex(v=>v*to>=Math.min(.95,to*.84)):NIV.length-1,ms=n=>area*Math.pow(tope()*NIV[n],2)/1e6*costo;let n=niv;
    if(ms(n)>da*1.15)while(n<piso&&ms(n)>da)n++;else if(n&&ya-cambioN>600&&ms(n-1)<da*.8)n--;
    if(n>piso)n=Math.max(0,piso);
    if(n!==niv){niv=n;cambioN=ya;medir()}}
  const un=new Uint8Array(4),espera=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,un); // espera a que la placa termine
  // cuánto ocupa cada figura girando entera: medio ancho, desde y hasta qué altura (en tamaños). Sin dato, todo el lugar
  const OCUPA={1:[1,-1,1],5:[1,-.8,1.78],6:[1.64,-1.64,1.66],7:[1.24,-1.28,1.28],8:[1.28,-.97,1.21],9:[1.44,-1.11,1.11],10:[.9,-1.16,1.16],11:[1.22,-1.11,.98],12:[1.48,-1.25,1.05],13:[1.26,-1.26,1.26],14:[.64,-1.24,1.24],16:[1.63,-.9,1.62],17:[1.02,-1.2,1.62],18:[1.2,-1.22,1.55],19:[1.52,-1.16,1.8],20:[1.78,-.82,1.8]};
  function caja(ca,la){const a=OCUPA[A],b=OCUPA[B];if(!a||!b)return[-2.6,-2.6,2.6,2.6];const m=.09+.22*pul,r=Math.max(a[0],b[0]),sc=Math.abs(Math.sin(ca)),y0=Math.min(a[1],b[1])-r*sc,y1=Math.max(a[2],b[2])+r*sc,c=Math.cos(la),s=Math.sin(la),X=[],Y=[];
    for(const x of [-r,r])for(const y of [y0,y1]){X.push(x*c-y*s,x*c+y*s);Y.push(y*c+x*s,y*c-x*s)}return[Math.min(...X)-m,Math.min(...Y)-m,Math.max(...X)+m,Math.max(...Y)+m]}
  const api={E,T,medir,puntos:[],progs,
    // las figuras de la página en orden, para tenerlas listas antes de que hagan falta
    preparar(L){cola.length=0;for(let i=1;i<L.length;i++)cola.push([N[L[i-1]],N[L[i]]])},
    meta(o){Object.assign(T,o)},
    // la ola de puntitos y pelusa: pasa sola cada tanto, al cambiar de humor y cuando lo tocan
    ola(v=.8,s=1){ol=-1.15;olV=v;olS=s},
    // sin animar: queda en la meta
    fijo(){for(const k in E)E[k]=T[k];A=B=N[T.forma];M=0;const e=pedir(A,A);gl.getProgramParameter(e.P,gl.LINK_STATUS);if(!lista(e))return;usar(e);if(T.c)T.c.map(rgb).forEach((c,i)=>col[i]=c);dibujar()},
    cuadro(dt){
      if(primera){const e=pedir(N[T.forma],N[T.forma]);if(!lista(e))return;primera=false;usar(e);for(const k in E)if(k!=='al')E[k]=T[k];A=B=N[T.forma]}
      if(costo||t>3)adelantar(); // primero mide la placa y recién después prepara las figuras que siguen: medir mientras prepara la haría esperar
      let r=dt;while(r>.0001){const h=Math.min(r,1/60);paso(h);r-=h}
      // si ni con la nitidez más baja entra en un cuadro, dibuja uno de cada tantos: así el scroll nunca queda esperando a Pepi
      const ya=performance.now();if(ya<proximo)return;dibujar();const ms=areaV*Math.pow(tope()*NIV[niv],2)/1e6*costo;proximo=ms>15?ya+Math.min(180,ms*2.5):0}};
  function paso(h){t+=h;const o=N[T.forma];
    if(M===0&&B!==o){const e=pedir(B,o);if(lista(e)){usar(e);B=o;M=.0001;if(o!==N.aro)giros+=1}}
    if(M>0){M+=h*(B!==o?3.2:1.55);if(M>=1){A=B;M=0}}
    pul=Math.sin(Math.PI*cl(M));giro=at(giro,giros*6.2832,h,4.2);
    for(const k of ['x','y','s'])E[k]=at(E[k],T[k],h,T.vel);for(const k of ['cx','cy','cs','cw','cr'])E[k]=at(E[k],T[k],h,9);for(const k of ['gi','ca','la','ab','ac','br'])E[k]=at(E[k],T[k],h,5);E.al=at(E.al,T.al,h,9);
    if(T.c)T.c.forEach((c,i)=>{const m=rgb(c);for(let j=0;j<3;j++)col[i][j]=at(col[i][j],m[j],h,4)});
    const f=(.42+pul*1.6)*h;fl[0]+=f*.6;fl[1]+=f*.8;fl[2]+=f*.95;
    const dp=T.forma==='pepi'||T.forma==='malabar';if(dp&&T.humor!==hum&&E.al>.5){if(hum)api.ola(T.humor==='dormido'?.4:.8);hum=T.humor}
    if(ol>-5){ol+=h*1.7;if(ol>2.4){ol=-9;otra=t+1.4+Math.random()*2.4}}else if(dp&&t>otra)api.ola(T.humor==='dormido'?.4:.7,Math.random()<.65?1:-1);
    if(t>parp){cerr=t+.11;parp=t+1.6+Math.random()*3}abr=at(abr,t<cerr?0:1,h,t<cerr?38:17);
    const H=Object.assign({},K,HU[T.humor]);for(const k in K)ojos[k]=at(ojos[k],H[k],h,10)}
  const e=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  function dibujar(){
    const mal=A===20||B===20,pp=T.forma==='pepi',gi=E.gi+giro+(pp?T.mx*.5:.22*Math.sin(t*.6)+T.mx*.45),ca=E.ca+(pp?-T.my*.2:.10*Math.sin(t*.8+1)-T.my*.25),cj=caja(ca,E.la),luz=E.br>.004&&!op.sinPlaca,L=luz?[-2.6,-2.6,2.6,mal?3.9:2.6]:cj,ve=E.al>=.004&&E.s>=1;
    // lo que se ve de esa caja, en puntos de pantalla: con eso se elige la nitidez antes de dibujar
    const su=E.s*(1+.10*pul),an=Math.max(0,Math.min(innerWidth,E.x+cj[2]*su)-Math.max(0,E.x+cj[0]*su)),al=Math.max(0,Math.min(innerHeight,E.y-cj[1]*su)-Math.max(0,E.y-cj[3]*su)),area=an*al;areaV=area;if(ve&&area)afinar(area);
    const d=cv.width/innerWidth,u=su*d,x=E.x*d,y=cv.height-E.y*d;
    gl.scissor(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.viewport(0,0,cv.width,cv.height);
    api.gotas=0; // si no se dibuja nada, tampoco quedan los logos flotando
    if(!U||!ve)return;
    const x0=Math.max(0,Math.floor(x+L[0]*u)),y0=Math.max(0,Math.floor(y+L[1]*u)),x1=Math.min(cv.width,Math.ceil(x+L[2]*u)),y1=Math.min(cv.height,Math.ceil(y+L[3]*u));if(x1<=x0||y1<=y0)return;gl.scissor(x0,y0,x1-x0,y1-y0);
    gl.uniform2f(U.uCe,x,y);gl.uniform1f(U.uU,u);gl.uniform1f(U.uT,t);gl.uniform1f(U.uA,A);gl.uniform1f(U.uB,B);gl.uniform1f(U.uM,M?e(M):0);gl.uniform1f(U.uAc,E.ac);gl.uniform1f(U.uBl,pul);gl.uniform1f(U.uAl,E.al);gl.uniform1f(U.uGl,luz?E.br:0);gl.uniform1f(U.uLi,mal?3.9:2.6);gl.uniform3f(U.uOla,ol,ol>-5?olV*cl(2-E.s/(innerHeight*.45)):0,olS);
    gl.uniform3f(U.uRo,gi,ca,E.la);
    gl.uniform3f(U.uFl,fl[0],fl[1],fl[2]);col.forEach((c,i)=>tin.set(c,i*3));gl.uniform3fv(U.uC,tin);
    // las seis gotas giran alrededor, en un anillo inclinado; api.puntos dice dónde quedó cada una en la pantalla
    const ab=E.ab;for(let i=0;i<6;i++){const an=i/6*6.2832+t*.32,r=1.58*ab,px=Math.cos(an)*r,pz=Math.sin(an)*r,ty=-.50*pz+.10*Math.sin(t*1.3+i*2)*ab;const X=px*.97-ty*.16,Y=ty*.97+px*.16;gG[i*3]=X;gG[i*3+1]=Y;gG[i*3+2]=pz*.8;api.puntos[i]={x:E.x+X*E.s,y:E.y-Y*E.s,z:pz/1.58,s:E.s}}
    // malabares: salen de una mano, pasan por arriba, caen en la otra y vuelven por atrás de Pepi
    if(mal){const ma=T.ritmo||.3,ph=(t*ma*6)%1*6.2832;gM.set([1.5*ab,(-.13+.15*Math.cos(ph))*ab,.35*ab,-1.5*ab,(-.13-.13*Math.cos(ph-.4))*ab,.35*ab]);api.tiros=Math.floor(t*ma*6);
      for(let i=0;i<6;i++){const f=(t*ma+i/6)%1;let X,Y,Z,g;if(f<.84){const k=f/.84;g=-20+40*k;const an=Math.PI*k;X=1.5*Math.cos(an);Y=.46+2.45*Math.sin(an);Z=.35}else{const k=(f-.84)/.16;X=-1.5+3*k;Y=.46-.36*Math.sin(Math.PI*k);Z=.35-1.75*Math.sin(Math.PI*k);g=20-40*k}
        X*=ab;Y*=ab;Z*=ab;gG.set([X,Y,Z],i*3);api.puntos[i]={x:E.x+X*E.s,y:E.y-Y*E.s,z:1,s:E.s,v:1,g}}}
    gl.uniform3fv(U.uMa,gM);gl.uniform3fv(U.uG,gG);const de=mal?20:2;api.gotas=(B===de?(M?e(M):1):(A===de&&M?1-e(M):0))*cl(ab*1.6-.5)*E.al;
    const h=ojos;gl.uniform4f(U.uOjo,h.ow||0,h.oh||0,h.oc||0,h.oi||0);gl.uniform4f(U.uOjo2,(h.mx||0)+T.mx*.08,(h.my||0)+T.my*.06,abr,abr);gl.uniform4f(U.uOjo3,h.ot||1,h.od||0,h.ob||0,h.ru||0);gl.uniform4f(U.uCara,E.cx,E.cy,E.cs,E.cw);gl.uniform1f(U.uCr,E.cr);gl.uniform4f(U.uPar,h.pa1||0,h.pa2||0,h.pb1||0,h.pb2||0);
    const ya=performance.now(),mide=saltar?!saltar--:!enCurso&&area*d*d>6e4&&(ya>sondeo||area>areaS*1.7&&ya-cuando>90);if(!mide){gl.drawArrays(gl.TRIANGLES,0,3);return}
    espera();const de0=performance.now();gl.drawArrays(gl.TRIANGLES,0,3);espera();const fin=performance.now();espera();const ms=Math.max(.05,fin-de0-(performance.now()-fin)),mp=area*d*d/1e6,cr=ms/Math.max(mp,.02),cu=previo?Math.min(cr,previo):0;previo=cr;if(!cu){sondeo=0;return} // los primeros dibujos de cada figura incluyen su preparación: no cuentan; y vale la menor de dos medidas seguidas
   
    costo=costo?costo+(cu-costo)*(cu>costo?.6:.35):cu;areaS=area;cuando=performance.now();sondeo=cuando+(costo*mp<2?1500:400);api.costo=costo;api.pesado=cu>35?(api.pesado||0)+1:0;api.nivel=NIV[niv];try{sessionStorage.setItem(LLAVE,costo.toFixed(2))}catch(e){}}
  api.preparar('t,gota,mouse,tablero,flecha,papel,chat,link,reloj,celu,gota,gotas,pepi,gota,isla,pepi,aro,gota,pepi,chat,ojos,gota'.split(','));medir();return api}
window.Gota={crear,FORMAS:Object.keys(N)};
})();
