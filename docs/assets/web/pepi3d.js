/* Pepi 3D, para la web de Teire. Sin librerías.
   El cuerpo, el brote y las manitos son los de Pepi (pepi-web.js). La forma de moverse sale de estudiar visi
   (https://github.com/joshkim456/visi, MIT, Copyright (c) 2026 joshkim456; aviso completo en CREDITOS.md): las emociones son listas de números que pasan de una
   a otra con resortes, los ojos llegan antes que el cuerpo, el brote llega último, los colores fluyen y una ola de
   puntitos cruza el cuerpo. El shader y los gestos están escritos para Pepi. Ver CREDITOS.md.

   const p = Pepi3D.crear(elemento, {humor:'neutro', etiqueta:'Pepi'});
   p.fijar('contento'); p.gesto('salto'); p.mirar(-.5,.2); p.mirar(null); p.destruir();
   Sin WebGL usa el Pepi de siempre (PepiTeire) si está en la página. */
(function(){
'use strict';
const V='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const F=`precision highp float;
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
uniform float uNo; // 1 = a oscuras: solo se ven los ojos y el brote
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
  float sd=dot(so,so);float al=.34*exp(-sd*1.6)*(1.-smoothstep(1.2,2.4,sd))/(1.+alto*2.4);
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
}`;

/* ---------- humores: solo números. Entre uno y otro se pasa con resortes, nunca de golpe ---------- */
const NORMAL={ow:.150,oh:.185,oc:0,oi:0,ot:1,od:0,ob:.35,pa1:2,pa2:0,pb1:2,pb2:0,ru:.12,mx:0,my:0,gi:0,ca:0,la:0,es:1,al:0,ac:0,hc:0,hl:0,re:.016,rv:1.5,fl:1,bi:1,te:0,vx:.5,vy:.6,vg:.5};
const HUMOR={
  neutro:    {c:'#8FE6FF,#56E0CF,#3FDA92,#74E86C,#B4EC4E,#E4EC4A'.split(','),vx:0.5,vy:0.6,vg:0.55},
  contento:  {c:'#FF8CC6,#FF8F6B,#FFC94A,#D3F24C,#62E58C,#31D3B4'.split(','),ow:.205,oh:.210,oi:0,ob:0,pb1:.30,pb2:.02,ru:.18,vx:0.8,vy:1.3,vg:1.15,re:.028,rv:2.6,fl:2,es:1.02,hl:-.06,al2:1,entra:'salto',ola:1},
  sorprendido:{c:'#FFE34F,#FFC63A,#FF9D3A,#FF7259,#FF62AA,#FFA95E'.split(','),ow:.190,oh:.225,ot:1.16,ob:.1,ru:.2,vx:0.3,vy:1.6,vg:0.5,es:1.09,hl:-.16,fl:2.4,re:.014,rv:3.4,entra:'susto',ola:1,signo:'!'},
  concentrado:{c:'#82E6F7,#78AAFF,#8D7BFF,#B66BF6,#EE7BE0,#FFB3C9'.split(','),ow:.175,oh:.150,ob:.8,pa1:.10,pa2:-.04,ru:.05,vx:0.5,vy:0.25,vg:0.9,ca:.09,es:.975,re:.012,rv:1.1,fl:.7,entra:'si'},
  dormido:   {c:'#8FA8EC,#7C90DA,#78B2C8,#86C5AA,#B2D3A4,#9D9AD6'.split(','),ow:.150,oh:.024,oc:-.075,ob:0,ru:.25,vx:0.3,vy:0.35,vg:0.3,ca:.16,la:.10,es:.93,hl:.05,hc:.55,re:.045,rv:.85,fl:.25,signo:'z'},
  curioso:   {c:'#B98AFA,#8A90FC,#55B6FC,#4DE2E2,#74EDB0,#D8F76E'.split(','),ow:.155,oh:.185,od:.32,ob:.1,oi:.06,vx:1.4,vy:0.4,vg:0.6,la:-.20,ac:.05,gi:.12,mx:.06,my:.05,hl:.14,fl:1.6,entra:'ladear'},
  enamorado: {c:'#C99BFF,#F68AE2,#FF7DB6,#FF7A90,#FF9C5A,#FFCB50'.split(','),ow:.200,oh:.200,oi:-.06,ob:0,pb1:.16,pb2:0,ru:.8,vx:0.4,vy:0.8,vg:0.8,la:.10,re:.03,rv:2,fl:1.2,entra:'acercarse',signo:'♥'},
  molesto:   {c:'#FFD045,#FF8C2B,#FB4C2A,#E82B3C,#C6205E,#8F1F70'.split(','),ow:.190,oh:.170,oi:0,ob:.1,pa1:.30,pa2:.55,ru:.05,vx:0.35,vy:1.7,vg:0.45,ca:.07,es:.92,hl:.10,hc:.12,te:.6,fl:2.2,re:.022,rv:4,entra:'no'},
  triste:    {c:'#6C8AEC,#76A8F8,#8CCBFC,#ABDCEA,#B9C4F3,#9898EA'.split(','),ow:.150,oh:.165,oi:0,ob:.2,pa1:.42,pa2:-.50,ru:.2,vx:0.2,vy:-0.5,vg:0.3,my:-.07,ca:.13,es:.95,hc:.75,re:.02,rv:1,fl:.4},
  orgulloso: {c:'#FFCF45,#FFB53F,#EBD93C,#A6EA60,#4DDB9A,#3EC6D8'.split(','),ow:.190,oh:.175,oi:.05,ob:.1,pa1:.62,pa2:.05,pb1:.52,pb2:.12,ru:.12,vx:0.6,vy:0.9,vg:0.9,ca:-.13,es:1.06,hl:-.05,ac:.02,entra:'pecho',ola:1,signo:'✦'}
};
/* ---------- gestos: en qué momento cada número va a otro lado. L = para qué costado sale (cambia cada vez) ---------- */
const GESTO={
  salto:{d:1.15,feliz:1,k:[[0,'es',-.20],[0,'hc',.25],[.17,'es',.17],[.17,'al',1.0],[.17,'hc',-.3],[.42,'al',0],[.42,'es',.05],[.66,'es',-.16],[.66,'hc',.45],[.84,'es',.05],[.95,'es',0],[.95,'hc',0]]},
  si:{d:1.1,k:[[0,'ca',-.05],[.13,'ca',.22],[.13,'es',-.04],[.34,'ca',-.02],[.50,'ca',.15],[.72,'ca',0],[.72,'es',0]]},
  no:{d:1.1,k:[[0,'gi','L',.45],[.17,'gi','L',-.48],[.36,'gi','L',.38],[.55,'gi','L',-.22],[.75,'gi',0]]},
  ladear:{d:1.7,k:[[0,'mx','L',.05],[.08,'la','L',.24],[.08,'hl','L',-.22],[1.1,'la',0],[1.1,'hl',0],[1.1,'mx',0]]},
  susto:{d:1.2,k:[[0,'es',-.12],[.09,'es',.22],[.09,'al',.28],[.09,'ot',.25],[.09,'hl',-.3],[.30,'al',0],[.44,'es',-.07],[.62,'es',0],[.7,'ot',0],[.7,'hl',0]]},
  acercarse:{d:1.8,k:[[0,'ac',.13],[0,'ca',.10],[.0,'la','L',.09],[1.2,'ac',0],[1.2,'ca',0],[1.2,'la',0]]},
  pecho:{d:1.4,k:[[0,'es',-.08],[.18,'es',.12],[.18,'ca',-.12],[.95,'es',0],[.95,'ca',0]]},
  mirar:{d:1.6,k:[[0,'mx','L',.13],[.10,'gi','L',.42],[.95,'mx',0],[1.0,'gi',0]]},
  guino:{d:.8,k:[[0,'gu',1],[.05,'la','L',.13],[.42,'gu',0],[.5,'la',0]]},
  panza:{d:1.3,k:[[0,'pa','L',.22],[.16,'pa','L',-.19],[.34,'pa','L',.13],[.52,'pa','L',-.07],[.7,'pa',0],[0,'la','L',.07],[.18,'la','L',-.07],[.36,'la','L',.04],[.56,'la',0],[0,'es',-.04],[.3,'es',0]]},
  hola:{d:2.0,feliz:1,mano:'saludar',k:[[0,'la',.10],[.1,'es',.03],[1.55,'la',0],[1.55,'es',0]]},
  festejo:{d:2.1,feliz:1,mano:'festejar',k:[[0,'es',-.16],[.15,'es',.10],[.15,'al',.62],[.36,'al',0],[.52,'es',-.12],[.68,'es',.08],[.68,'al',.62],[.89,'al',0],[1.05,'es',-.1],[1.25,'es',0]],conf:1},
  aplauso:{d:1.9,feliz:1,mano:'aplaudir',k:[[0,'ca',.05],[1.5,'ca',0]]},
  malabares:{d:2.9,feliz:1,mano:'malabar',k:[[0,'es',.04],[.6,'es',-.03],[1.2,'es',.04],[1.8,'es',-.03],[2.3,'es',0]]},
  taparse:{d:2.0,mano:'tapar',k:[[0,'ca',.08],[0,'es',-.04],[1.4,'ca',0],[1.4,'es',.05],[1.7,'es',0]]},
  vuelta:{d:1.2,feliz:1,k:[[0,'es',-.14],[.14,'es',.10],[.14,'al',.55],[.14,'vu',1],[.40,'al',0],[.62,'es',-.10],[.8,'es',0]]}
};
/* resortes: [veces por segundo, freno]. Los ojos son los más rápidos; el brote, el más flojo */
const RES={gi:[2.3,.80],ca:[2.4,.72],la:[1.9,.62],es:[3.0,.42],al:[2.6,.92],ac:[1.6,.85],pa:[2.7,.36],mx:[5,.95],my:[5,.95],hl:[1.75,.26],hc:[1.6,.34],ot:[4,.5],gu:[7,1]};
const POSE={ // manitos: izq, der
  nada:[[-.80,-.10,.20,0],[.80,-.10,.20,0]],
  saludar:[[-.80,-.10,.20,0],[1.13,.66,.18,.175]],
  festejar:[[-.96,.86,.16,.17],[.96,.86,.16,.17]],
  aplaudir:[[-.15,-.36,1.02,.155],[.15,-.36,1.02,.155]],
  malabar:[[-1.12,.12,.30,.17],[1.12,.12,.30,.17]],
  tapar:[[-.33,.15,1.0,.235],[.33,.15,1.0,.235]]
};
const rgb=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)/255),cl=(v,a,b)=>Math.min(b,Math.max(a,v));
// gira un color por la rueda, sin cambiarle la luz (misma cuenta que visi)
const girado=(c,g)=>{const[r,v,b]=c,y=.299*r+.587*v+.114*b,i=.596*r-.274*v-.322*b,q=.211*r-.523*v+.312*b,a=g*Math.PI/180,k=Math.cos(a),s=Math.sin(a),I=k*i-s*q,Q=s*i+k*q;return[cl(y+.956*I+.621*Q,0,1),cl(y-.272*I-.647*Q,0,1),cl(y-1.106*I+1.703*Q,0,1)]};
const calmo=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||(document.body&&document.body.classList.contains('quieto'));
let css=false;
function estilo(){if(css)return;css=true;const s=document.createElement('style');s.textContent=`
.p3{position:absolute;left:-25%;bottom:-25%;width:150%;height:200%;display:block;pointer-events:none}
.p3-l{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
.p3-s{position:absolute;pointer-events:none;font:italic 700 calc(var(--u)*.12)/1 'Playfair Display',Georgia,serif;opacity:0;animation:p3-s var(--d,2.4s) ease-out forwards}
.p3-c{position:absolute;pointer-events:none;width:calc(var(--u)*.028);height:calc(var(--u)*.046);border-radius:2px;opacity:0;animation:p3-c var(--d,1.4s) cubic-bezier(.2,.7,.4,1) forwards}
@keyframes p3-s{0%{opacity:0;transform:translate(0,30%) scale(.5)}18%{opacity:1;transform:none}100%{opacity:0;transform:translate(var(--dx,30%),-150%) rotate(var(--r,14deg)) scale(1.15)}}
@keyframes p3-c{0%{opacity:0;transform:none}8%{opacity:1}45%{opacity:1;transform:translate(var(--dx),var(--dy)) rotate(var(--r))}100%{opacity:0;transform:translate(calc(var(--dx)*1.25),calc(var(--dy) + var(--u)*.55)) rotate(calc(var(--r)*2.4))}}`;document.head.append(s)}

function crear(el,op={}){
  const lienzo=document.createElement('canvas');lienzo.className=op.libre?'p3-l':'p3';const cam={x:0,y:0,u:100,no:0};lienzo.setAttribute('aria-hidden','true');
  const gl=lienzo.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});
  const prog=gl&&compilar(gl);
  if(!prog){ // sin WebGL: el Pepi de siempre
    if(!window.PepiTeire)return{fijar(){},gesto(){},mirar(){},destruir(){},es3D:false};
    const p=PepiTeire.crearPepi(el,{etiqueta:op.etiqueta}),pasa={curioso:'atento'};p.fijar(op.humor||'neutro');
    return{fijar:h=>p.fijar(pasa[h]||h),gesto(){},mirar(){},destruir(){},es3D:false}}
  estilo();if(getComputedStyle(el).position==='static')el.style.position='relative';
  el.setAttribute('role','img');el.setAttribute('aria-label',op.etiqueta||'Pepi');(op.libre||el).append(lienzo);
  const U={};['uR','uCe','uU','uT','uPose','uPos','uOjo','uOjo2','uOjo3','uPar','uHoja','uMI','uMD','uC','uFl','uVa','uOla','uNo'].forEach(k=>U[k]=gl.getUniformLocation(prog,k));
  let humor=HUMOR[op.humor]?op.humor:'neutro',B=Object.assign({},NORMAL,HUMOR[humor]);
  const H=Object.assign({},B),col=B.c.map(rgb),hacia=B.c.map(rgb);     // lo que se ve ahora, yendo hacia el humor
  const R={};for(const k in RES)R[k]={v:0,s:0,m:0};                     // lo que suman los gestos y la mirada
  const man=[0,1].map(i=>POSE.nada[i].slice());let pose='nada',hastaMano=0,vuelta=0,vueltas=0;
  let cola=[],lado=1,t=0,reloj=0,ant=0,foco=[0,0],fijo=null,raton=null,interes=0,prox=2.2,parp=1.5+Math.random()*2,cerr=0,ab=[1,1],fl=[0,0,0],ola=-9,olaV=0,prevX=0,visto=false,cua=0,signoEn=.8,cambio=true,vivo=true,ultGesto='',tope=9,feliz=0,otra=1.5,olaS=1;const tinte=new Float32Array(18),RISA=HUMOR.contento;
  const res=(r,k,m,dt)=>{const[hz,fr]=RES[k],w=6.2832*hz;r.s+=(w*w*(m-r.v)-2*fr*w*r.s)*dt;r.v+=r.s*dt};
  function gesto(n,solo){const g=GESTO[n];if(!g||calmo())return;tope=solo?.09:9;lado=-lado;ultGesto=n;cola=cola.filter(x=>!g.k.some(y=>y[1]===x[1]));
    g.k.forEach(x=>cola.push([t+x[0],x[1],x[2]==='L'?lado*x[3]:x[2]]));
    if(g.mano){pose=g.mano;hastaMano=t+g.d-.35}if(g.conf)confeti();if(g.feliz&&humor==='neutro')feliz=t+g.d;prox=t+g.d+2.6+Math.random()*3}
  function fijar(h){if(!HUMOR[h]||h===humor)return;humor=h;B=Object.assign({},NORMAL,HUMOR[h]);B.c.map(rgb).forEach((c,i)=>hacia[i]=c);cambio=true;signoEn=t+.35;
    if(calmo()){Object.assign(H,B);hacia.forEach((c,i)=>col[i]=c.slice());pintar(0);return}
    cerr=t+.13;if(B.entra)gesto(B.entra);ola=-1.2;olaS=1;olaV=B.ola?1:.8}
  const at=(r,m,dt,v)=>m+(r-m)*Math.exp(-dt*v);
  function paso(dt){
    t+=dt;
    cola=cola.filter(x=>{if(t<x[0])return true;if(x[1]==='vu')vueltas+=lado;else R[x[1]].m=x[2];return false});
    for(const k in NORMAL){const cara=k[0]==='o'||k==='ru'||k[0]==='p';H[k]=at(H[k],cara&&t<feliz&&k in RISA?RISA[k]:B[k],dt,cara?13:5.5)}
    for(let i=0;i<6;i++)for(let j=0;j<3;j++)col[i][j]=at(col[i][j],hacia[i][j],dt,4.6);
    // atención: el interés sube cuando se mueve el mouse y baja solo
    interes=Math.max(0,interes-dt*.16);
    let q=fijo;if(!q){const s=humor==='dormido'?0:1;
      q=raton&&interes>.02?[raton[0]*s,raton[1]*s]:[s*(.34*Math.sin(t*.47)+.2*Math.sin(t*1.13+1)),s*.18*Math.sin(t*.61+2)]}
    foco[0]=at(foco[0],q[0],dt,9);foco[1]=at(foco[1],q[1],dt,9);
    const fino=dt/3;for(let i=0;i<3;i++){
      const mx=cl((foco[0]*.62-R.gi.v)*.30,-.12,.12),my=cl((foco[1]*.24+R.ca.v)*.34,-.085,.085);
      res(R.mx,'mx',R.mx.m+mx,fino);res(R.my,'my',R.my.m+my,fino);
      res(R.gi,'gi',R.gi.m+foco[0]*.62,fino);res(R.ca,'ca',R.ca.m-foco[1]*.24,fino);
      res(R.la,'la',R.la.m-foco[0]*.045,fino);
      for(const k of['es','al','ac','pa','ot','gu'])res(R[k],k,R[k].m,fino);
      // el brote llega tarde a todo: lo empuja lo que hace el cuerpo
      res(R.hl,'hl',R.hl.m-cl(R.la.s*.10+R.gi.s*.035+R.pa.s*.05,-.6,.6),fino);
      res(R.hc,'hc',R.hc.m+cl(R.al.s*.075-R.es.s*.05,-.55,.7),fino)}
    if(R.al.v<0){R.al.v=0;if(R.al.s<0)R.al.s=0}
    vuelta=at(vuelta,vueltas*6.2832,dt,6.5);
    // parpadeo
    if(t>parp){cerr=t+.11;parp=t+1.6+Math.random()*3.2;if(Math.random()<.18)parp=t+.28}
    const c=t<cerr?0:1,g=1-cl(R.gu.v,0,1);ab[0]=at(ab[0],c,dt,c?17:38);ab[1]=at(ab[1],Math.min(c,g),dt,c&&g>.5?17:38);
    // manitos
    if(pose!=='nada'&&t>hastaMano)pose='nada';
    POSE[pose].forEach((m,i)=>{const s=i?1:-1;let x=m[0],y=m[1],z=m[2];
      if(pose==='saludar'&&i){x+=.12*Math.sin(t*13);y+=.05*Math.cos(t*13)}
      if(pose==='festejar')y+=.10*Math.sin(t*15+i*.6);
      if(pose==='malabar')y+=.13*Math.sin(t*9+i*3.1);
      if(pose==='aplaudir')x+=s*(.10+.12*Math.abs(Math.sin(t*10)));
      const v=pose==='nada'?9:15;man[i][0]=at(man[i][0],x,dt,v);man[i][1]=at(man[i][1],y,dt,v);man[i][2]=at(man[i][2],z,dt,v);man[i][3]=at(man[i][3],m[3],dt,pose==='nada'?11:14)});
    // colores que fluyen y ola de puntitos
    const f=(.35+.32*H.fl+.9*Math.min(1.5,Math.abs(R.es.s)*.25+Math.abs(R.gi.s)*.12))*dt;fl[0]+=f*H.vx;fl[1]+=f*H.vy;fl[2]+=f*(.4+H.vg);
    if(ola>-5){ola+=dt*1.7;if(ola>2.4){ola=-9;otra=t+1.2+Math.random()*2.6}}else if(t>otra&&visto){ola=-1.2;olaV=humor==='dormido'?.35:.7;olaS=Math.random()<.65?1:-1}
    // solo, cada tanto, hace algo
    if(t>prox&&visto){const L=({neutro:['mirar','guino','ladear','panza','hola'],contento:['salto','festejo','panza','vuelta'],sorprendido:['mirar','susto','acercarse'],concentrado:['si','mirar'],dormido:[],curioso:['ladear','acercarse','mirar'],enamorado:['panza','acercarse','guino'],molesto:['no','panza'],triste:['si','mirar'],orgulloso:['pecho','aplauso','guino']})[humor];
      const o=L.filter(x=>x!==ultGesto);if(o.length)gesto(o[Math.random()*o.length|0],true);else prox=t+4}
    if(B.signo&&t>signoEn&&visto){signo(B.signo);signoEn=t+(B.signo==='z'?1.5:B.signo==='!'?5:1.9)}
  }
  function pintar(q){
    const r=Math.sin(t*H.rv*2)*H.re,tem=H.te*.012*Math.sin(t*47);
    let uu=lienzo.width/4.41,cx=lienzo.width/2,cy=1.545*uu;
    if(op.libre){const d=lienzo.width/innerWidth;uu=cam.u*d;cx=cam.x*d;cy=lienzo.height-cam.y*d;gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
      const x0=Math.max(0,cx-2.6*uu|0),y0=Math.max(0,cy-1.3*uu|0),x1=Math.min(lienzo.width,cx+2.6*uu+1|0),y1=Math.min(lienzo.height,cy+3*uu+1|0);if(x1<=x0||y1<=y0)return;gl.enable(gl.SCISSOR_TEST);gl.scissor(x0,y0,x1-x0,y1-y0)}
    gl.uniform2f(U.uR,lienzo.width,lienzo.height);gl.uniform2f(U.uCe,cx,cy);gl.uniform1f(U.uU,uu);
    gl.uniform4f(U.uPose,H.gi+(q?R.gi.v+vuelta:0),H.ca+(q?R.ca.v:0),-(H.la+(q?R.la.v:0)),cl(H.es+(q?(R.es.v>0?tope*Math.tanh(R.es.v/tope):R.es.v)+r:0),.6,1.5));
    gl.uniform4f(U.uPos,q?tem:0,q?Math.min(R.al.v,1.15)*.72*(op.libre?Math.min(1,.24*innerHeight/cam.u):1):0,H.ac+(q?R.ac.v:0),q?R.pa.v:0);
    gl.uniform4f(U.uOjo,H.ow,H.oh,H.oc,H.oi);
    gl.uniform4f(U.uOjo2,H.mx+(q?R.mx.v:0),H.my+(q?R.my.v:0),q?ab[0]:1,q?ab[1]:1);
    gl.uniform4f(U.uOjo3,H.ot+(q?R.ot.v:0),H.od,H.ob,H.ru);gl.uniform4f(U.uPar,H.pa1,H.pa2,H.pb1,H.pb2);
    gl.uniform4f(U.uHoja,-(H.hl+(q?R.hl.v:0)),H.hc+(q?R.hc.v+r*.8:0),q?Math.sin(t*2.1):0,0);
    gl.uniform4fv(U.uMI,q?man[0]:POSE.nada[0]);gl.uniform4fv(U.uMD,q?man[1]:POSE.nada[1]);
    const gr=q?20*Math.sin(t*.31)*(humor==='molesto'?.3:1):0;col.forEach((c,i)=>{const v=girado(c,gr);tinte[i*3]=v[0];tinte[i*3+1]=v[1];tinte[i*3+2]=v[2]});gl.uniform3fv(U.uC,tinte);gl.uniform3f(U.uVa,H.vx,H.vy,H.vg);
    gl.uniform1f(U.uNo,cam.no);gl.uniform3f(U.uFl,fl[0],fl[1],fl[2]);gl.uniform3f(U.uOla,ola,ola>-5?olaV:0,olaS);
    gl.drawArrays(gl.TRIANGLES,0,3)}
  function signo(s){if(calmo())return;const i=document.createElement('i');i.className='p3-s';i.textContent=s;i.style.cssText=`--u:${el.clientWidth}px;left:${s==='!'?84:64+Math.random()*12}%;top:${s==='!'?30:16+Math.random()*8}%;color:${s==='♥'?'#FF4F6E':s==='✦'?'#FFC86B':s==='z'?'#F4EFE6':'#17201B'};--dx:${20+Math.random()*50}%;--r:${s==='!'?8:18}deg;--d:${s==='!'?1.7:2.4}s`;el.append(i);setTimeout(()=>i.remove(),2500)}
  function confeti(){const c=['#FFC86B','#FF7A66','#8FB8FF','#F4EFE6','#C79BFF','#5FD4A0'],u=el.clientWidth;for(let i=0;i<26;i++){const e=document.createElement('i');e.className='p3-c';const a=-Math.PI*(.12+.76*Math.random()),d=u*(.28+.34*Math.random());e.style.cssText=`--u:${u}px;left:50%;top:44%;background:${c[i%6]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px;--r:${Math.random()*500-250}deg;--d:${1.2+Math.random()*.7}s;animation-delay:${Math.random()*.12}s`;el.append(e);setTimeout(()=>e.remove(),2200)}}
  function medir(){if(op.libre){const d=Math.min(devicePixelRatio||1,innerWidth<=820?1.5:1.25)*cal,w=Math.round(innerWidth*d),h=Math.round(innerHeight*d);if(w!==lienzo.width||h!==lienzo.height){lienzo.width=w;lienzo.height=h;gl.viewport(0,0,w,h);cambio=true}return}
    const l=el.clientWidth*1.5,d=Math.min(devicePixelRatio||1,l>620?1.25:2),n=Math.round(cl(l*d,64,op.max||860)*cal);if(n&&n!==lienzo.width){lienzo.width=n;lienzo.height=Math.round(n*4/3);gl.viewport(0,0,n,lienzo.height);cambio=true}}
  let cal=1,lento=0;
  function cuadro(ms){cua=0;if(!vivo||!visto)return;
    if(calmo()){if(cambio){Object.assign(H,B);hacia.forEach((c,i)=>col[i]=c.slice());pintar(0);cambio=false}cua=requestAnimationFrame(cuadro);return}
    const real=(ms-ant)/1000,dt=cl(real,0,.05);ant=ms;
    // si la compu no llega, baja un poco la resolución (nunca la animación)
    if(real>.03&&real<.5)lento++;else lento=Math.max(0,lento-1);if(lento>50&&cal>.55){cal*=.8;lento=0;medir()}
    let s=dt;while(s>.0001){const x=Math.min(s,1/90);paso(x);s-=x}pintar(1);cua=requestAnimationFrame(cuadro)}
  const alMover=e=>{if(e.pointerType==='touch'&&!e.isPrimary)return;const r=el.getBoundingClientRect(),al=Math.max(innerWidth,innerHeight)*.42;
    const n=[cl((e.clientX-r.left-r.width/2)/al,-1,1),cl((r.top+r.height*.6-e.clientY)/al,-1,1)];if(raton)interes=Math.min(1,interes+Math.hypot(n[0]-raton[0],n[1]-raton[1])*6);raton=n};
  const alTocar=()=>{const l=humor==='dormido'?['susto']:['panza','salto','hola','festejo','vuelta','taparse','aplauso'];const o=l.filter(x=>x!==ultGesto);gesto(o[Math.random()*o.length|0]||l[0]);ola=-1.1;olaV=.8;if(op.alTocar)op.alTocar()};
  addEventListener('pointermove',alMover,{passive:true});el.addEventListener('click',alTocar);
  const io=new IntersectionObserver(x=>{visto=op.libre?true:x[x.length-1].isIntersecting;if(visto&&!cua){ant=performance.now();medir();cambio=true;cua=requestAnimationFrame(cuadro)}},{rootMargin:'60px'});io.observe(el);
  const ro=new ResizeObserver(medir);ro.observe(el);medir();
  lienzo.addEventListener('webglcontextlost',e=>{e.preventDefault();vivo=false;lienzo.style.display='none';if(window.PepiTeire){const p=PepiTeire.crearPepi(el,{etiqueta:op.etiqueta});p.fijar(humor)}});
  return{lienzo,camara(x,y,u){cam.x=x;cam.y=y;cam.u=u;const m=2.94*u;el.style.width=el.style.height=m+'px';el.style.transform=`translate(${x-m/2}px,${y-m*.725}px)`},noche(v){cam.no=v},cara(){return{x:H.mx+R.mx.v,y:.10+H.my+R.my.v,g:H.gi+R.gi.v}},fijar,gesto,mirar:(x,y)=>{fijo=x==null?null:[x,y]},es3D:true,get humor(){return humor},
    // para sacarle fotos: adelanta el reloj sin esperar
    adelantar(s){visto=true;for(let i=0;i<s*90;i++)paso(1/90);pintar(1)},
    destruir(){vivo=false;io.disconnect();ro.disconnect();removeEventListener('pointermove',alMover);el.removeEventListener('click',alTocar);const x=gl.getExtension('WEBGL_lose_context');lienzo.addEventListener('webglcontextlost',e=>e.stopImmediatePropagation(),true);if(x)x.loseContext();lienzo.remove()}}
}
function compilar(gl){const s=(t,c)=>{const x=gl.createShader(t);gl.shaderSource(x,c);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.error('Pepi3D',gl.getShaderInfoLog(x));return null}return x};
  const a=s(gl.VERTEX_SHADER,V),b=s(gl.FRAGMENT_SHADER,F);if(!a||!b)return null;const p=gl.createProgram();gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null;gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);return p}
window.Pepi3D={crear,DATOS:HUMOR,NORMAL,HUMORES:Object.keys(HUMOR),GESTOS:Object.keys(GESTO)};
})();
