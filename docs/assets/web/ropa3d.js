(function(){let e=`void cadena(inout float d,vec3 p,float c){
  float an=atan(p.x,p.z),m=.34*sin(an),k=1./sqrt(1.+m*m),y0=-.03-.34*cos(an);
  float v=(p.y-y0)*k,s=an*1.03+(p.y-y0)*m*k,h=c-.030;
  float P=.085,i=floor(s/P+.5),u=s-i*P;
  if(mod(i,2.)<.5){vec2 q=vec2(max(abs(u)-.030,0.),v);u2(d,(length(vec2(length(q)-.046,h))-.0215)*.8,8);}
  else u2(d,(length(vec3(max(abs(u)-.036,0.),v,h))-.027)*.8,8);
  float w=P-abs(u);if(mod(i,2.)<.5)u2(d,(length(vec3(max(abs(w)-.036,0.),v,h))-.027)*.8,8);
  else{vec2 q=vec2(max(abs(w)-.030,0.),v);u2(d,(length(vec2(length(q)-.046,h))-.0215)*.8,8);}
  float dz=p.z>0.?0.:9.;
  vec2 g=vec2(p.x,p.y+.530);float R=length(g)-.140;
  u2(d,smx(R,abs(c-.030)-.042,.02)*.8+dz,8);
  u2(d,(length(vec2(R+.012,c-.074))-.021)*.8+dz,8);
  g=rot(.75)*g;float ho=length(vec2(g.x,abs(g.y)+.060))-.120;u2(d,smx(ho,abs(c-.070)-.026,.025)*.8+dz,8);
}`,t=`float marco(vec2 q,vec2 t,float r){q.x+=q.y*-.16;vec2 b=abs(q)-t+r;return length(max(b,0.))+min(max(b.x,b.y),0.)-r;}
void lentes(inout float d,vec3 p,float c){
  vec2 f=vec2(abs(atan(p.x,p.z)*.98),p.y-.085);float dz=p.z>-.25?0.:9.;
  float e=marco(f-vec2(.385,0.),vec2(.330,.225),.135);
  u2(d,smx(e,abs(c-.045)-.050,.035)*.8+dz,9);
  float i=marco(f-vec2(.385,-.004),vec2(.272,.165),.095);
  u2(d,smx(i,abs(c-.055)-.048,.02)*.8+dz,7);
  float pu=max(abs(f.y-.100)-.040,f.x-.12);u2(d,smx(pu,abs(c-.045)-.045,.03)*.8+dz,9);
  float pa=max(abs(f.y-.120)-.036,abs(f.x-.92)-.27);u2(d,smx(pa,abs(c-.012)-.030,.03)*.8,9);
}`,n=`void gorraT(inout float d,vec3 p,float c){
  vec3 q=p;q.xy=rot(-.13)*q.xy;q.y-=.02;
  float co=abs(fract(atan(q.x,q.z)*.955+.5)-.5);
  float cu=smx(c-.085+.010*smoothstep(.030,.0,co)*smoothstep(1.12,.95,q.y),.455-q.y,.05);u2(d,cu,4);
  vec3 v=q;v.xz=rot(-1.02)*v.xz;v-=vec3(0.,.50,.80);v.y+=.20*v.x*v.x+.10*v.z*v.z;
  float el=(length(v.xz/vec2(.62,.78))-1.)*.62;
  u2(d,smx(el,abs(v.y)-.030,.035)*.7,4);
  u2(d,elip(q-vec3(0.,1.165,0.),vec3(.085,.045,.085)),5);
}`,r=`const float CU=-.25,RU=-.57;
vec3 mQ,mE;float mL;
void brazo(vec3 p){
  vec4 m=p.x>0.?uMD:uMI;float s=p.x>0.?1.:-1.,k=smoothstep(.0,.13,m.w);
  mE=normalize(mix(vec3(.60,-.72,.30),normalize(normalize(vec3(s*m.x,m.yz)-vec3(.86,-.36,.12))+vec3(.75,0.,.25)),k));mL=mix(.17,.30,k);
  mQ=vec3(abs(p.x),p.yz)-vec3(.86,-.36,.12);}
float manga(float l,float r){float h=clamp(dot(mQ,mE),0.,mL*l);return length(mQ-mE*h)-r;}
float puno(float l,float r){float h=dot(mQ,mE);return smx(length(mQ-mE*h)-r,abs(h-mL*l-r*.55)-.035,.035);}
// tela separada \`g\` del cuerpo; en el aire el ruedo se abre un poco
float tela(vec3 p,float c,float g){float k=smoothstep(CU,RU,p.y);return smx(smx(c-g*(.75+.35*k)-.07*k*clamp(uPos.y,0.,.7),p.y-CU,.06),RU-p.y,.045);}
float cuello(vec3 p,float c,float y,float r){float an=atan(p.x,p.z);return length(vec2(c-.035,p.y-y+.04*cos(an)))-r*(1.35-.35*cos(an));}`,i=`float corte(vec3 p){return (p.y+.215*max(p.z,-.25)+.120)*.80-.25;}`,a=`float ropita(vec3 p,float c,float g){float k=clamp((p.y-RU)/(CU-RU),0.,1.),l=sqrt(max(4.*k*(1.-k),0.)+.02);
  return smx(smx(c-.022-g*l-.05*(1.-k)*clamp(uPos.y,0.,.7),p.y-CU,.03),RU-p.y,.03);}
// bracito corto y redondo que se despega del cuerpo, con la boca de la manga un poco más ancha
float mH;float mangui(float r){vec3 e=normalize(mE+vec3(.30,.16,0.)),q=mQ-vec3(.02,.02,0.);float h=dot(q,e),k=clamp(h,-.10,.21);mH=h;
  return smx(length(q-e*k)-r*(.92+.9*max(k,0.)),h-.255,.045);}
float anillo(vec3 p,float c,float y,float s,float r){return length(vec2(c-s,p.y-y))-r;}`,o=`void gorroC(inout float d,vec3 p,float c){
  float an=atan(p.x,p.z);u2(d,smx(c-.070-.030*smoothstep(.7,1.05,p.y),.60-p.y,.05)-.006*sin(an*44.),5);
  u2(d,smx(abs(c-.055)-.055,abs(p.y-.640)-.085,.07)-.008*sin(an*44.),5);
}`,s=`float corte(vec3 p){return (p.y+.16*max(p.z,-.25)+.130)*.68-.25;}
float puntito(vec3 p,float c,float an,float x,float y,float s,float r){return length(vec3(an-x,p.y-y,(c-s)*1.4))-r;}`,c=e=>`if(p.y<.30){${e}}else d=min(d,p.y-.05);`,l=e=>`if(p.y>.05){${e}}else d=min(d,.30-p.y);`,u=e=>`if(abs(p.y-.10)<.55){${e}}else d=min(d,abs(p.y-.10)-.33);`,d=e=>`if(abs(p.y+.17)<.75){${e}}else d=min(d,abs(p.y+.17)-.55);`,f=e=>`float ropa(vec3 p){
  gR=4;float d=9.,c=cuerpo(p);
${e}
  return d;}`,p={bufanda:{cuerpo:`    float y=p.y+.37+.05*p.x;float an=atan(p.x,p.z);
    d=smx(abs(c-.01)-.062,abs(y)-.165,.11)+.022*smoothstep(.05,0.,abs(y-.02));
    d-=.008*sin(an*46.);
    vec3 q=p-vec3(.46,-.38,.84);float k=elip(q,vec3(.18,.17,.13));d=smin(d,k,.04);
    vec3 t=p-vec3(.54,-.56,.86);t.xy=rot(-.16)*t.xy;vec3 b=abs(t)-vec3(.115,.17,.045);
    float co=length(max(b,0.))+min(max(b.x,max(b.y,b.z)),0.)-.03;u2(d,co,4);
    if(gR==4&&co<.02&&t.y<-.10&&t.y>-.15)gR=5;`},gorro:{cuerpo:`    float an=atan(p.x,p.z);
    d=smx(c-.075,.56-p.y,.05)-.006*sin(an*40.);
    float e=smx(abs(c-.045)-.062,abs(p.y-.585)-.115,.09)-.009*sin(an*40.);u2(d,e,5);`},navidad:{cuerpo:`    // bien puesto, con la punta que cae para un costado
    d=smx(c-.075,.56-p.y,.05);
    float t=clamp((-.10-p.x)/1.06,0.,1.);
    for(int i=0;i<2;i++){vec2 g=vec2(-.10-1.04*t,1.02+1.02*t-1.34*t*t)-p.xy,h=vec2(-1.04,1.02-2.68*t);t=clamp(t-dot(g,h)/dot(h,h),0.,1.);}
    vec3 k=p-vec3(-.10-1.04*t,1.02+1.02*t-1.34*t*t,.05+.20*t);
    d=smin(d,(length(k)-mix(.40,.075,pow(t,.75)))*.8,.14);
    d+=.006*sin(t*20.)*smoothstep(.1,.5,t);
    float an=atan(p.x,p.z),b=length(vec2((c-.055)*.95,p.y-.565))-.118-.010*sin(an*17.)*sin(p.y*34.+an*5.);u2(d,b*.85,5);
    vec3 o=p-vec3(-1.17,.63,.27);u2(d,(length(o)-.165-.010*sin(o.x*40.)*sin(o.y*40.)*sin(o.z*40.))*.85,5);`},anteojos:{brilla:!0,cuerpo:`    vec3 q=p;q.x=abs(q.x)-.36;q.y-=.09;q.z-=1.02-.16*q.x;q.xz=rot(-.30)*q.xz;
    d=toro(q,.275,.036);
    d=min(d,caps(vec3(abs(p.x),p.y,p.z),vec3(0.,.15,1.09),vec3(.10,.13,1.075),.032));`},auriculares:{brilla:!0,cuerpo:`    vec3 q=p-vec3(0.,.10,0.);float a=toro(q*vec3(.98,.93,1.),1.10,.065);d=max(a,-q.y);
    vec3 o=vec3(abs(p.x)-1.07,p.y-.05,p.z-.10);
    float cc=smx(length(o.yz)-.30,abs(o.x)-.10,.10);u2(d,cc,4);
    float al=smx(length(o.yz)-.255,abs(o.x+.10)-.09,.08);u2(d,al,5);
    vec3 i=o-vec3(.10,0.,0.);u2(d,smx(length(i.yz)-.15,abs(i.x)-.025,.02),5);`},mono:{cuerpo:`    vec3 q=p-vec3(0.,-.42,.99);q.yz=rot(-.35)*q.yz;vec3 k=vec3(abs(q.x),q.yz);
    float w=mix(.055,.165,clamp(k.x/.33,0.,1.));
    vec3 b=abs(k-vec3(.17,0.,0.))-vec3(.155,w,.045);d=(length(max(b,0.))+min(max(b.x,max(b.y,b.z)),0.)-.035)*.8;
    u2(d,elip(q,vec3(.085,.095,.10)),5);`},flores:{cuerpo:`    float an=atan(p.x,p.z),n=9.,s=6.28318/n,i=floor(an/s+.5),b=i*s;
    float y0=.70;float rr=.865;
    d=length(vec2(length(p.xz)-rr,p.y-y0))-.035;gR=6;
    vec3 q=p-vec3(sin(b)*rr,y0+.02,cos(b)*rr);q.xz=rot(b)*q.xz;q.yz=rot(.45)*q.yz;q.z-=.05;
    float g=atan(q.y,q.x),r=length(q.xy);float pe=.155+.045*cos(g*5.);
    float f=max(r-pe,abs(q.z)-.035)*.55-.012;u2(d,f,4);u2(d,elip(q-vec3(0.,0.,.045),vec3(.066,.066,.05)),5);`},corona:{brilla:!0,cuerpo:`    vec3 q=p-vec3(0.,1.02,0.);q.xy=rot(.0)*q.xy;float an=atan(q.x,q.z),s=6.28318/7.,l=abs(mod(an+s*.5,s)-s*.5)/(s*.5);
    float r=.47+.10*q.y;float al=mix(.36,.13,pow(l,.85));
    float a=max(abs(length(q.xz)-r)-.022,max(q.y-al,-q.y-.16));d=a*.6-.012;
    float i=floor(an/s+.5)*s;u2(d,length(q-vec3(sin(i)*.505,.375,cos(i)*.505))-.050,5);
    u2(d,length(vec2(length(q.xz)-.462,q.y+.12))-.042,4);`},cadena:{antes:e,cuerpo:`    ${d(`cadena(d,p,c);`)}`},lentes:{antes:t,cuerpo:`    ${u(`lentes(d,p,c);`)}`},gorra:{antes:n,cuerpo:`    ${l(`gorraT(d,p,c);`)}`},oversize:{tela:1,antes:`${r}\nfloat corte(vec3 p){return (p.y+.23)*.78-.25;} // va de -.23 a -.64
void buzo(inout float d,vec3 p,float c){
  p.y=corte(p);float an=atan(p.x,p.z),ar=.009*sin(p.y*24.+2.2*sin(an*2.+1.));
  float t=smin(tela(p,c,.085+ar),manga(1.,.130)+ar*.7,.06);u2(d,t*.85,4);
  u2(d,(smx(abs(c-.070)-.034,abs(p.y-RU-.030)-.034,.025)+.005*sin(an*64.))*.8,11);
  u2(d,puno(1.,.122)*.85,11);
  u2(d,cuello(p,c,-.225,.060)*.85,4);
  if(p.z>0.){float bo=max(abs(p.x)-.27+.8*max(p.y+.45,0.),abs(p.y+.445)-.058);u2(d,smx(bo,abs(c-.092)-.022,.025)*.8,11);
    float s=abs(abs(an)-.115-.02*sin((p.y+.25)*16.));u2(d,(length(vec2(length(vec2(s,max(abs(p.y+.320)-.055,0.))),c-.112))-.0145)*.8,5);
    u2(d,(length(vec3(s,p.y+.385,c-.112))-.024)*.8,5);}
}\n${o}`,cuerpo:`    ${c(`brazo(p);buzo(d,p,c);`)}${l(`gorroC(d,p,c);`)}`},puffer:{tela:2,antes:`${r}\nfloat corte(vec3 p){return (p.y+.10*max(p.z,-.25)+.150)*.634-.25;}\n${a}\nvoid puffer(inout float d,vec3 p,float c){
  p.y=corte(p);float an=atan(p.x,p.z),w=sqrt(abs(sin((p.y-RU)*29.45))+.010);
  float t=ropita(p,c,.052)-(.044*w-.007*sin(an*26.+floor((p.y-RU)*9.375)*2.)*(1.-w))*smoothstep(RU,RU+.03,p.y)*smoothstep(CU+.02,CU-.02,p.y);
  float s=mangui(.118);t=smin(t,s-.026*sqrt(abs(sin(mH*22.+.6))+.015),.05);u2(d,t*.62,4);
  // cuello alto, parado
  u2(d,smx(abs(c-.046)-.040,abs(p.y-CU-.012)-.046,.04)*.8,4);
  if(p.z>0.){u2(d,max(max(abs(an)-.016,abs(p.y+.395)-.165),abs(c-.060)-.078)*.7-.004,5);
    vec2 g=vec2(an-.40,p.y+.335);u2(d,smx(length(max(abs(g)-vec2(.050,.012),0.))-.012,abs(c-.110)-.022,.01)*.7,5);}
}\n${t}`,cuerpo:`    ${c(`brazo(p);puffer(d,p,c);`)}${u(`lentes(d,p,c);`)}`},cuero:{tela:3,antes:`${r}\n${i}\n${a}\nvoid cuero(inout float d,vec3 p,float c){
  p.y=corte(p);float an=atan(p.x,p.z),a=p.z>0.?abs(an):9.,v=a-.11-1.15*max(p.y+.53,0.);
  u2(d,ropita(p,c,.012)*.85,10);
  float ar=.007*sin(p.y*26.+3.*sin(an*3.));float t=smin(smx(ropita(p,c,.055+ar),-v,.03),mangui(.108)+ar,.05);u2(d,t*.8,4);
  // solapa: una vuelta blanda que nace en el cuello y muere en el cierre
  float so=smin(anillo(p,c,CU+.010,.045,.045)+max(-v,0.),length(vec2(v-.045,c-.070))-.042*smoothstep(-.52,-.30,p.y)+max(p.y-CU,0.)+max(-.50-p.y,0.)*3.,.05);u2(d,so*.7,4);
  u2(d,(length(vec2(v-.004,c-.058))-.0125)*.7+max(p.y+.27,0.)+max(-.555-p.y,0.),8);
  if(p.z>0.){vec2 g=rot(.55)*vec2(a-.62,p.y+.44);u2(d,(length(vec2(max(abs(g.x)-.055,0.),length(vec2(g.y,c-.085))))-.012)*.7,8);}
}`,cuerpo:`    ${c(`brazo(p);cuero(d,p,c);`)}`},taller:{tela:4,antes:`${r}\n${i}\n${a}\nvoid taller(inout float d,vec3 p,float c){
  p.y=corte(p);float an=atan(p.x,p.z),a=p.z>0.?abs(an):9.;
  float t=smin(ropita(p,c,.055+.006*sin(p.y*20.+2.*sin(an*2.))),mangui(.110),.05);u2(d,t*.85,4);
  // cuello blando, abierto adelante
  u2(d,(anillo(p,c,CU-.012,.042,.052)+max(.10-a,0.)*.5)*.75,5);
  if(p.z>0.){u2(d,smx(a-.030,smx(abs(c-.078)-.010,abs(p.y+.425)-.135,.01),.01)*.8,11);
    float i=clamp(floor((p.y+.515)/.115+.5),0.,1.);u2(d,(length(vec3(an,p.y+.515-i*.115,(c-.088)*1.4))-.021)*.7,5);
    vec2 g=vec2(a-.42,p.y+.420);float bo=length(max(abs(g)-vec2(.070,.030),0.))-.045;u2(d,smx(bo,abs(c-.076)-.022,.025)*.8,4);
    u2(d,smx(max(bo,-g.y+.018),abs(c-.084)-.022,.02)*.8,11);}
}\n${n}`,cuerpo:`    ${c(`brazo(p);taller(d,p,c);`)}${l(`gorraT(d,p,c);`)}`},camiseta:{tela:5,antes:`${r}\n${i}\n${a}\nvoid camiseta(inout float d,vec3 p,float c){
  p.y=corte(p);float an=atan(p.x,p.z);float t=ropita(p,c,.036+.005*sin(p.y*20.+3.*sin(an*2.)));int f=mod(floor(an/.26+.5),2.)<.5?4:10;
  float s=mangui(.112);u2(d,smin(t,s,.045)*.85,s<t?(mH>.195?5:10):f);
  u2(d,anillo(p,c,CU,.022,.027)*.85,5);
}\nvoid piluso(inout float d,vec3 p,float c){
  vec3 q=p;q.xy=rot(.07)*q.xy;float r=length(q.xz);
  u2(d,smx(smx(c-.085,.58-q.y,.04),q.y-1.075,.10)*.9,5);
  vec2 a=vec2(.83,.665),b=vec2(1.20,.42),g=vec2(r,q.y)-a,h=b-a;float k=clamp(dot(g,h)/dot(h,h),0.,1.);
  u2(d,(length(g-h*k)-.030+.004*cos(k*38.))*.85,5);
  u2(d,(length(vec2(c-.090,q.y-.665))-.030)*.8,5);
}`,cuerpo:`    ${c(`brazo(p);camiseta(d,p,c);`)}${l(`piluso(d,p,c);`)}`},universitaria:{tela:9,antes:`${r}\n${s}\n${a}\nvoid uni(inout float d,vec3 p,float c){
  p.y=corte(p);float an=atan(p.x,p.z);
  float t=ropita(p,c,.056+.006*sin(p.y*20.+2.*sin(an*2.))),s=mangui(.120);u2(d,smin(t,s,.045)*.85,s<t?(mH>.185?5:10):4);
  float y=p.y-RU-.034;u2(d,(smx(abs(c-.044)-.034,abs(y)-.032,.025)+.004*sin(an*64.))*.8,abs(y)<.009?10:5);
  y=p.y-CU-.008;u2(d,(anillo(p,c,CU+.008,.036,.046)+.003*sin(an*64.))*.8,abs(y)<.010?10:5);
  if(p.z>0.){u2(d,max(max(abs(an)-.007,abs(p.y+.39)-.110),abs(c-.050)-.046)*.7,9);
    float i=clamp(floor((p.y+.465)/.075+.5),0.,2.);u2(d,puntito(p,c,an,.035,-.465+i*.075,.086,.017)*.7,10);
    vec2 g=vec2(an-.36,p.y+.385);float l=min(max(abs(g.x)-.082,abs(g.y-.040)-.017),max(abs(g.x)-.024,abs(g.y)-.057));
    u2(d,smx(l-.012,abs(c-.080)-.020,.01)*.7,5);u2(d,smx(l,abs(c-.088)-.020,.01)*.7,10);}
}\nvoid auris(inout float d,vec3 p){
  vec3 q=p-vec3(0.,.10,0.);u2(d,max(toro(q*vec3(.98,.93,1.),1.10,.060),-q.y),10);
  vec3 o=vec3(abs(p.x)-1.07,p.y-.08,p.z-.10);u2(d,smx(length(o.yz)-.27,abs(o.x)-.10,.10),10);
  u2(d,smx(length(o.yz)-.23,abs(o.x+.10)-.09,.08),9);u2(d,smx(length(o.yz)-.14,abs(o.x-.10)-.025,.02),5);
}`,cuerpo:`    ${c(`brazo(p);uni(d,p,c);`)}auris(d,p);`},deportivo:{tela:8,antes:`${r}\n${s}\n${a}\nvoid depor(inout float d,vec3 p,float c){
  p.y=corte(p);float an=atan(p.x,p.z),a=abs(an);
  float t=ropita(p,c,.050+.005*sin(p.y*16.+3.*sin(an*2.))),s=mangui(.112);
  float co=p.y+.335+.10*a,u=dot(mQ-mE*mH,normalize(cross(mE,vec3(0.,0.,1.))));
  int f=abs(co)<.013?10:co>0.?5:4;if(s<t)f=mH>.195?5:abs(abs(u)-.034)<.015?10:co>0.?5:4;u2(d,smin(t,s,.045)*.85,f);
  u2(d,smx(abs(c-.040)-.030,abs(p.y-CU-.020)-.050,.03)*.8,abs(p.y-CU-.045)<.008?10:5);
  if(p.z>0.){u2(d,max(max(a-.013,abs(p.y+.375)-.185),abs(c-.050)-.050)*.7-.003,10);u2(d,puntito(p,c,an,0.,-.205,.100,.024)*.7,10);}
}\nvoid visor(inout float d,vec3 p,float c){
  float a=abs(atan(p.x,p.z)*.98),y=p.y-.105;float dz=p.z>-.25?0.:9.;
  float h=mix(.195,.075,smoothstep(.25,.98,a)),e=smx(max(abs(y+.03*a)-h,a-.98),-(length(vec2(a*1.1,y+.235))-.125),.05);
  u2(d,smx(e+.030,abs(c-.050)-.046,.03)*.7+dz,7);
  u2(d,smx(max(e,-(y+.03*a-h+.055)),abs(c-.048)-.054,.03)*.7+dz,5);
  u2(d,smx(max(abs(y+.03)-.040,abs(a-1.08)-.16),abs(c-.020)-.030,.02)*.7,5);
}`,cuerpo:`    ${c(`brazo(p);depor(d,p,c);`)}${u(`visor(d,p,c);`)}`},rugby:{tela:5,antes:`${r}\n${s}\n${a}\nvoid rugby(inout float d,vec3 p,float c){
  p.y=corte(p);float an=atan(p.x,p.z),a=p.z>0.?abs(an):9.;
  float t=ropita(p,c,.050+.006*sin(p.y*20.+2.*sin(an*2.))),s=mangui(.116);
  int f=mod(floor((p.y-RU+.012)/.082),2.)<.5?4:5;if(s<t)f=mH>.200?10:mod(floor((mH+.02)/.080),2.)<.5?5:4;u2(d,smin(t,s,.045)*.85,f);
  u2(d,(anillo(p,c,CU-.010,.040,.050)+max(.13-a,0.)*.6)*.75,10);
  if(p.z>0.){u2(d,smx(a-.045,smx(abs(c-.070)-.012,abs(p.y+.335)-.085,.01),.01)*.8,10);
    float i=clamp(floor((p.y+.385)/.070+.5),0.,1.);u2(d,puntito(p,c,an,0.,-.385+i*.070,.083,.015)*.7,9);}
}\nvoid boina(inout float d,vec3 p,float c){
  vec3 q=p-vec3(.05,.80,.04);q.xy=rot(.10)*q.xy;q.yz=rot(.10)*q.yz;
  vec3 R=vec3(1.00,.335,1.02);float k=length(q/R),b=k*(k-1.)/max(length(q/(R*R)),.01);b=smin(b,smx(c-.075,.56-p.y,.05),.08);float co=abs(fract(atan(q.x,q.z)*1.2732+.5)-.5);
  u2(d,(b+.008*smoothstep(.030,.0,co)*step(.0,q.y))*.85,5);
  vec3 v=q-vec3(0.,-.120,.80);v.xy=rot(-.07)*v.xy;v.y+=.20*v.x*v.x+.20*max(v.z,-.1);u2(d,smx((length(v.xz/vec2(.62,.42))-1.)*.42,abs(v.y)-.034,.03)*.7,5);
  u2(d,elip(q-vec3(0.,.33,0.),vec3(.075,.04,.075)),5);
}`,cuerpo:`    ${c(`brazo(p);rugby(d,p,c);`)}${l(`boina(d,p,c);`)}`},cuadrille:{tela:6,antes:`${r}\n${s}\n${a}\nvoid cuadri(inout float d,vec3 p,float c){
  p.y=corte(p);float an=atan(p.x,p.z),a=p.z>0.?abs(an):9.,v=a-.17-.25*max(p.y+.53,0.);
  u2(d,ropita(p,c,.012)*.85,10);u2(d,anillo(p,c,CU,.014,.022)*.85,10);
  float t=smin(smx(ropita(p,c,.056+.007*sin(p.y*22.+3.*sin(an*3.))),-v,.03),mangui(.118),.05);u2(d,t*.8,4);
  float so=anillo(p,c,CU-.008,.046,.048)+max(-v-.02,0.);u2(d,so*.7,4);
  u2(d,(length(vec2(v-.024,c-.064))-.026)*.7+max(p.y-CU,0.)+max(RU+.03-p.y,0.),11);
  if(an>0.){float i=clamp(floor((p.y+.50)/.085+.5),0.,2.);u2(d,puntito(p,c,an,.194+.25*(.03+i*.085),-.50+i*.085,.090,.015)*.7,10);}
}\n${o}`,cuerpo:`    ${c(`brazo(p);cuadri(d,p,c);`)}${l(`gorroC(d,p,c);`)}`},traje:{tela:9,antes:`${r}\n${s}\n${a}\nvoid traje(inout float d,vec3 p,float c){
  p.y=corte(p);float an=atan(p.x,p.z),a=p.z>0.?abs(an):9.,h=max(p.y+.470,0.),v=a-.010-1.55*h;
  u2(d,ropita(p,c,.012)*.85,10);
  u2(d,(anillo(p,c,CU+.002,.018,.032)+max(.07-a,0.)*.7)*.75,10);
  if(p.z>0.){float w=.040+.16*clamp(-.285-p.y,0.,.20);u2(d,smx(a-w,smx(abs(c-.036)-.020,abs(p.y+.39)-.125,.01),.02)*.75,5);
    u2(d,(length(vec3(an*.85,(p.y+.268)*1.1,(c-.042)*1.1))-.046)*.75,5);}
  float t=smin(smx(ropita(p,c,.062),-v,.02),mangui(.122),.05);u2(d,t*.8,4);
  // solapa en punta, con el corte a mitad de camino
  float an2=.17*smoothstep(-.475,-.34,p.y)*(1.-.55*smoothstep(-.315,-.305,p.y))+.001;
  u2(d,smx(smx(abs(v-an2*.5)-an2*.5,abs(c-.086)-.020,.015),max(p.y-CU,-.455-p.y),.02)*.6,11);
  u2(d,(anillo(p,c,CU,.050,.040)+max(-v+.02,0.))*.7,11);
  if(p.z>0.){u2(d,puntito(p,c,an,.035,-.482,.086,.021)*.7,9);
    vec2 g=vec2(an-.62,p.y+.375);u2(d,smx(max(abs(g.x)-.060+.5*max(g.y,0.),abs(g.y)-.030),abs(c-.074)-.022,.012)*.6,10);
    u2(d,puntito(p,c,an,-.35,-.345,.108,.022)*.7,8);}
}`,cuerpo:`    ${c(`brazo(p);traje(d,p,c);`)}`},tejido:{tela:7,antes:`${r}\n${s}\n${a}\nvoid tejido(inout float d,vec3 p,float c){
  p.y=corte(p);float an=atan(p.x,p.z),k=.004*sin(an*56.);
  float t=ropita(p,c,.064+k),s=mangui(.126);u2(d,smin(t,s,.05)*.8,s<t&&mH>.185?5:4);
  u2(d,(smx(abs(c-.044)-.034,abs(p.y-RU-.028)-.028,.025)+k)*.75,5);
  u2(d,(anillo(p,c,CU+.012,.034,.056)+k)*.75,5);
}
void redondos(inout float d,vec3 p){vec3 q=p;q.x=abs(q.x)-.36;q.y-=.09;q.z-=1.02-.16*q.x;q.xz=rot(-.30)*q.xz;u2(d,toro(q,.275,.034),9);
  u2(d,caps(vec3(abs(p.x),p.y,p.z),vec3(0.,.15,1.09),vec3(.10,.13,1.075),.030),9);}`,cuerpo:`    ${c(`brazo(p);tejido(d,p,c);`)}${u(`redondos(d,p);`)}`},trap:{antes:`${e}
${t}
${n}`,cuerpo:`    ${d(`cadena(d,p,c);`)}${u(`lentes(d,p,c);`)}${l(`gorraT(d,p,c);`)}`}},m=e=>{let t=e?p[e]:void 0;return t?{funciones:`uniform vec3 uRA,uRB;int gR;
float caps(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float toro(vec3 p,float R,float r){return length(vec2(length(p.xy)-R,p.z))-r;}
float elip(vec3 p,vec3 r){float k=length(p/r);return (k-1.)*min(r.x,min(r.y,r.z));}
float smx(float a,float b,float k){return -smin(-a,-b,k);}
void u2(inout float d,float e,int m){if(e<d){d=e;gR=m;}}
${t.antes??``}
${f(t.cuerpo)}
`,brilla:!!t.brilla,tela:t.tela??0}:null};Object.keys(p);let h=`precision highp float;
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
//ROPA:funciones
float mapa(vec3 w){
  vec3 p=local(w);float d=cuerpo(p);gM=0;
  if(uMD.w>.012){float m=mano(p,uMD);if(uMI.w>.012)m=min(m,mano(p,uMI));if(m<d){d=m;gM=3;}}
  if(p.y>.8){
    float t=clamp((p.y-1.)/.40,0.,1.);float s=length(p-tallo(t))-mix(.046,.033,t);
    float a;float h=hoja(p,a);
    if(s<d){d=s;gM=1;}if(h<d){d=h;gM=2;gH=a;}
  }
//ROPA:mapa
  return d*.82;}
// En vuelta y no las cuatro cuentas escritas: así la placa arma el dibujo una sola vez y no cuatro (tarda bastante menos en prepararse).
vec3 normal(vec3 p,float e){vec3 n=vec3(0.);
  for(int i=0;i<4;i++){vec3 k=i==0?vec3(1.,-1.,-1.):i==1?vec3(-1.,-1.,1.):i==2?vec3(-1.,1.,-1.):vec3(1.);n+=k*mapa(p+k*e);}
  return normalize(n);}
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
//ROPA:color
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
//ROPA:sombra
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
}`;function ee(e){let t=m(e);return t?h.replace(`//ROPA:funciones`,()=>`#define BRILLA `+t.brilla+`
#define TELA `+t.tela+`
`+t.funciones).replace(`//ROPA:mapa`,()=>`  float ro=ropa(p);if(ro<d){d=ro;gM=gR;return d*.72;}`).replace(`//ROPA:color`,()=>`      if(mm>=4){
        vec3 b=mm==4?uRA:mm==5?uRB:mm==7?vec3(.035,.035,.05):mm==8?vec3(1.,.74,.22):mm==9?vec3(.055,.055,.070):mm==10?vec3(.96,.95,.92):mm==11?uRA*.88:vec3(.16,.60,.40);bool br=mm>6&&mm<10||BRILLA;
        c=mix(b*b*(1.15-.25*b),b,smoothstep(.10,.85,dif));c=mix(c,mix(b,vec3(1.),.5),.42*fr);c*=mix(.80,1.05,smoothstep(-1.,.6,n.y));
        vec3 h=normalize(L+vec3(0.,0.,1.));float e=max(dot(n,h),0.);c+=br?.55*pow(e,48.)+.16*pow(e,9.):.07*pow(e,8.);
#if TELA>0
        // de cerca se nota la tela; de lejos (chiquito) el grano se apaga para que no titile
        if(q.y<-.05&&(mm==4||mm==5||mm>=10)){float an=atan(q.x,q.z),fi=1.-smoothstep(.010,.026,px),y=corte(q);vec2 uv=vec2(an,q.y);c*=mix(.80,1.,smoothstep(0.,.10,abs(y+.255)));
#if TELA==1
          c*=1.+fi*(.20*azar(floor(uv*vec2(62.,40.)))-.10+.05*sin(an*150.));c=mix(c,mix(b,vec3(1.),.35),.30*fr);
#elif TELA==2
          float w=abs(sin((y+.57)*29.45));if(mm==4){c*=mix(.62,1.,smoothstep(0.,.55,w));c*=1.+.07*sin(an*34.+3.*sin(q.y*40.))*(1.-w);}c+=.34*pow(e,26.)+.10*pow(e,5.);
#elif TELA==3
          float g=azar(floor(uv*vec2(44.,44.)))*fi,o=.5+.5*sin(an*9.+6.*sin(q.y*13.));if(mm!=10){c*=.86+.10*o-.10*g;c+=(.50*pow(e,34.)+.20*pow(e,7.))*(.65+.35*o-.25*g)+.10*fr;}
#elif TELA==4
          c*=1.+fi*.09*sin((an+q.y)*120.);y=abs(abs(y+.41)-.115);if(mm==4)c=mix(c,mix(b,vec3(1.,.93,.75),.6),.8*fi*(1.-smoothstep(.004,.010,y))*step(.4,fract(an*15.)));
#elif TELA==6
          if(mm==4||mm==11){vec2 k=vec2(an*3.4,y*10.),s=step(.5,fract(k)),l=step(.90,fract(k+.70));c*=mix(1.,.24,(s.x+s.y)*.5);c=mix(c,mix(b,vec3(1.,.95,.82),.75),.55*max(l.x,l.y));c*=1.+fi*.08*sin((an-y)*130.);}
#elif TELA==7
          c*=1.+fi*.09*sin(an*56.)*sin(y*150.+abs(fract(an*8.913)-.5)*8.);
          if(mm==4){float z=abs(fract(an*3.5)-.5)*2.,v=y+.405;if(abs(v-(z-.5)*.085)<.017||(abs(v)<.016&&z<.22))c=mix(c,vec3(.97,.95,.90)*(.72+.30*dif),.95);if(abs(abs(v)-.078)<.011)c=mix(c,uRB*(.72+.30*dif),.95);}
#elif TELA==8
          c+=.24*pow(e,24.)+.08*pow(e,5.);
#elif TELA==9
          c*=1.+fi*.12*(azar(floor(uv*vec2(80.,80.)))-.5);c=mix(c,mix(b,vec3(1.),.3),.18*fr);
#else
          c*=1.+fi*.05*sin(an*130.)*sin(q.y*130.);c+=.10*pow(e,10.);
#endif
        }
#endif
        if(mm==8){float k=n.y*.75-n.x*.30+n.z*.46-.05;c=mix(vec3(.46,.23,.03),vec3(1.,.74,.20),smoothstep(-.7,.45,k));c=mix(c,vec3(1.,.95,.70),smoothstep(.50,.80,k)*.9);c+=.7*pow(e,40.);c=mix(c,vec3(1.,.80,.35),.35*fr);}
        if(mm==7){vec2 f=vec2(atan(q.x,q.z)*.98,q.y);c=vec3(.03,.03,.045)+vec3(.20,.17,.34)*smoothstep(-.10,.32,q.y+q.x*.25)*.55+.25*fr;
          c+=.16*smoothstep(.035,.0,abs(fract((f.x+f.y*.55)*1.15+.32)-.5)-.05);
          vec2 ee=f-vec2(uOjo2.x,.10+uOjo2.y);vec2 oi=ojo(ee-vec2(-.345,0.),-1.,uOjo2.z,1.3*px),od=ojo(ee-vec2(.345,0.),1.,uOjo2.w,1.3*px);
          c=mix(c,vec3(.62,.60,.78),.42*max(oi.x,od.x));}
      }else`).replace(`//ROPA:sombra`,()=>`          c*=1.-.34*smoothstep(.17,0.,ropa(q));`):h}let te={ow:.15,oh:.185,oc:0,oi:0,ot:1,od:0,ob:.35,pa1:2,pa2:0,pb1:2,pb2:0,ru:.12,mx:0,my:0,gi:0,ca:0,la:0,es:1,al:0,ac:0,hc:0,hl:0,re:.016,rv:1.5,fl:1,bi:1,te:0,gz:0,ba:0,vx:.5,vy:.6,vg:.5},g={neutro:{c:`#8FE6FF,#56E0CF,#3FDA92,#74E86C,#B4EC4E,#E4EC4A`.split(`,`),vx:.5,vy:.6,vg:.55},contento:{c:`#FF8CC6,#FF8F6B,#FFC94A,#D3F24C,#62E58C,#31D3B4`.split(`,`),ow:.205,oh:.21,oi:0,ob:0,pb1:.3,pb2:.02,ru:.18,vx:.8,vy:1.3,vg:1.15,re:.028,rv:2.6,fl:2,es:1.02,hl:-.06,al2:1,entra:`salto`,ola:1},sorprendido:{c:`#FFE34F,#FFC63A,#FF9D3A,#FF7259,#FF62AA,#FFA95E`.split(`,`),ow:.19,oh:.225,ot:1.16,ob:.1,ru:.2,vx:.3,vy:1.6,vg:.5,es:1.09,hl:-.16,fl:2.4,re:.014,rv:3.4,entra:`susto`,ola:1,signo:`!`},concentrado:{c:`#82E6F7,#78AAFF,#8D7BFF,#B66BF6,#EE7BE0,#FFB3C9`.split(`,`),ow:.175,oh:.15,ob:.8,pa1:.1,pa2:-.04,ru:.05,vx:.5,vy:.25,vg:.9,ca:.09,es:.975,re:.012,rv:1.1,fl:.7,entra:`si`},dormido:{c:`#8FA8EC,#7C90DA,#78B2C8,#86C5AA,#B2D3A4,#9D9AD6`.split(`,`),ow:.15,oh:.024,oc:-.075,ob:0,ru:.25,vx:.3,vy:.35,vg:.3,ca:.16,la:.1,es:.93,hl:.05,hc:.55,re:.045,rv:.85,fl:.25,signo:`z`},curioso:{c:`#B98AFA,#8A90FC,#55B6FC,#4DE2E2,#74EDB0,#D8F76E`.split(`,`),ow:.155,oh:.185,od:.32,ob:.1,oi:.06,vx:1.4,vy:.4,vg:.6,la:-.2,ac:.05,gi:.12,mx:.06,my:.05,hl:.14,fl:1.6,entra:`ladear`},enamorado:{c:`#C99BFF,#F68AE2,#FF7DB6,#FF7A90,#FF9C5A,#FFCB50`.split(`,`),ow:.2,oh:.2,oi:-.06,ob:0,pb1:.16,pb2:0,ru:.8,vx:.4,vy:.8,vg:.8,la:.1,re:.03,rv:2,fl:1.2,entra:`acercarse`,signo:`♥`},molesto:{c:`#FFD045,#FF8C2B,#FB4C2A,#E82B3C,#C6205E,#8F1F70`.split(`,`),ow:.19,oh:.17,oi:0,ob:.1,pa1:.3,pa2:.55,ru:.05,vx:.35,vy:1.7,vg:.45,ca:.07,es:.92,hl:.1,hc:.12,te:.6,fl:2.2,re:.022,rv:4,entra:`no`},triste:{c:`#6C8AEC,#76A8F8,#8CCBFC,#ABDCEA,#B9C4F3,#9898EA`.split(`,`),ow:.15,oh:.165,oi:0,ob:.2,pa1:.42,pa2:-.5,ru:.2,vx:.2,vy:-.5,vg:.3,my:-.07,ca:.13,es:.95,hc:.75,re:.02,rv:1,fl:.4},orgulloso:{c:`#FFCF45,#FFB53F,#EBD93C,#A6EA60,#4DDB9A,#3EC6D8`.split(`,`),ow:.19,oh:.175,oi:.05,ob:.1,pa1:.62,pa2:.05,pb1:.52,pb2:.12,ru:.12,vx:.6,vy:.9,vg:.9,ca:-.13,es:1.06,hl:-.05,ac:.02,entra:`pecho`,ola:1,signo:`✦`},sereno:{c:`#9BE8E4,#6FDDC4,#58D3A0,#7FDE8C,#A9E486,#CFE88A`.split(`,`),ow:.165,oh:.026,oc:-.085,ob:0,ru:.22,vx:.35,vy:.4,vg:.35,re:.034,rv:1.05,fl:.5,ca:.03},guino:{c:`#8FE6FF,#56E0CF,#3FDA92,#74E86C,#B4EC4E,#E4EC4A`.split(`,`),ow:.165,oh:.195,gz:1,la:.1,ru:.3,vx:.6,vy:.8,vg:.7,fl:1.4,entra:`ladear`},mareado:{c:`#FF9AD1,#E58CF0,#B79BFF,#8FC0FF,#8FEFD6,#FFE08A`.split(`,`),ow:.15,oh:.175,od:.38,oi:.55,ob:0,ba:.17,ru:.35,vx:1.3,vy:1.3,vg:2.4,fl:3.6,hl:.2,re:.02,rv:3},cansado:{c:`#FFD49A,#FFB877,#F7A06A,#EFA58C,#E9BC9C,#D9CBA6`.split(`,`),ow:.18,oh:.16,ob:.2,pa1:.02,pa2:-.16,ru:.15,vx:.25,vy:.3,vg:.3,my:-.04,ca:.12,es:.94,hc:.6,hl:.06,re:.036,rv:1,fl:.35},pensando:{c:`#B7A0FF,#9A8CFF,#7FA5FF,#7CCBFA,#93E6DC,#D5C2FF`.split(`,`),ow:.15,oh:.185,ob:.2,pa1:.75,pa2:0,mx:.1,my:.095,la:-.12,gi:.1,ca:-.06,vx:.9,vy:.35,vg:.8,fl:1,hl:.12,signo:`…`},bostezo:{c:`#A9CBB4,#94BFA9,#86B8A6,#9CC7A2,#BCD5A6,#A7B9C9`.split(`,`),ow:.15,oh:.024,oc:.05,ob:0,ru:.25,vx:.3,vy:.3,vg:.3,es:1.09,ca:-.12,hc:.2,re:.02,rv:1,fl:.3},ilusionado:{c:`#FF8CC6,#FFA35E,#FFE04A,#8BEB62,#4DDCC8,#8AA6FF`.split(`,`),ow:.195,oh:.22,ot:1.12,ob:.1,pb1:.55,pb2:.04,ru:.5,vx:1,vy:1.5,vg:1.3,re:.03,rv:3.2,fl:2.6,es:1.04,hl:-.1,entra:`festejo`,ola:1,signo:`✦`},nervioso:{c:`#FFE07A,#FFC46B,#FFA66B,#F7977F,#F0A0A8,#FFD08A`.split(`,`),ow:.125,oh:.155,ob:.1,pa1:.72,pa2:-.3,ru:.2,te:.75,vx:.5,vy:1.4,vg:.5,es:.97,re:.02,rv:4.4,fl:1.8,hc:.15,mx:-.03}};g.atento=Object.assign({},g.sorprendido,{ot:1.05,entra:`mirar`});let ne={salto:{d:1.15,feliz:1,k:[[0,`es`,-.2],[0,`hc`,.25],[.17,`es`,.17],[.17,`al`,1],[.17,`hc`,-.3],[.42,`al`,0],[.42,`es`,.05],[.66,`es`,-.16],[.66,`hc`,.45],[.84,`es`,.05],[.95,`es`,0],[.95,`hc`,0]]},si:{d:1.1,k:[[0,`ca`,-.05],[.13,`ca`,.22],[.13,`es`,-.04],[.34,`ca`,-.02],[.5,`ca`,.15],[.72,`ca`,0],[.72,`es`,0]]},no:{d:1.1,k:[[0,`gi`,`L`,.45],[.17,`gi`,`L`,-.48],[.36,`gi`,`L`,.38],[.55,`gi`,`L`,-.22],[.75,`gi`,0]]},ladear:{d:1.7,k:[[0,`mx`,`L`,.05],[.08,`la`,`L`,.24],[.08,`hl`,`L`,-.22],[1.1,`la`,0],[1.1,`hl`,0],[1.1,`mx`,0]]},susto:{d:1.2,k:[[0,`es`,-.12],[.09,`es`,.22],[.09,`al`,.28],[.09,`ot`,.25],[.09,`hl`,-.3],[.3,`al`,0],[.44,`es`,-.07],[.62,`es`,0],[.7,`ot`,0],[.7,`hl`,0]]},acercarse:{d:1.8,k:[[0,`ac`,.13],[0,`ca`,.1],[0,`la`,`L`,.09],[1.2,`ac`,0],[1.2,`ca`,0],[1.2,`la`,0]]},pecho:{d:1.4,k:[[0,`es`,-.08],[.18,`es`,.12],[.18,`ca`,-.12],[.95,`es`,0],[.95,`ca`,0]]},mirar:{d:1.6,k:[[0,`mx`,`L`,.13],[.1,`gi`,`L`,.42],[.95,`mx`,0],[1,`gi`,0]]},guino:{d:.8,k:[[0,`gu`,1],[.05,`la`,`L`,.13],[.42,`gu`,0],[.5,`la`,0]]},panza:{d:1.3,k:[[0,`pa`,`L`,.22],[.16,`pa`,`L`,-.19],[.34,`pa`,`L`,.13],[.52,`pa`,`L`,-.07],[.7,`pa`,0],[0,`la`,`L`,.07],[.18,`la`,`L`,-.07],[.36,`la`,`L`,.04],[.56,`la`,0],[0,`es`,-.04],[.3,`es`,0]]},hola:{d:2,feliz:1,mano:`saludar`,k:[[0,`la`,.1],[.1,`es`,.03],[1.55,`la`,0],[1.55,`es`,0]]},festejo:{d:2.1,feliz:1,mano:`festejar`,k:[[0,`es`,-.16],[.15,`es`,.1],[.15,`al`,.62],[.36,`al`,0],[.52,`es`,-.12],[.68,`es`,.08],[.68,`al`,.62],[.89,`al`,0],[1.05,`es`,-.1],[1.25,`es`,0]],conf:1},aplauso:{d:1.9,feliz:1,mano:`aplaudir`,k:[[0,`ca`,.05],[1.5,`ca`,0]]},malabares:{d:2.9,feliz:1,mano:`malabar`,k:[[0,`es`,.04],[.6,`es`,-.03],[1.2,`es`,.04],[1.8,`es`,-.03],[2.3,`es`,0]]},taparse:{d:2,mano:`tapar`,k:[[0,`ca`,.08],[0,`es`,-.04],[1.4,`ca`,0],[1.4,`es`,.05],[1.7,`es`,0]]},vuelta:{d:1.2,feliz:1,k:[[0,`es`,-.14],[.14,`es`,.1],[.14,`al`,.55],[.14,`vu`,1],[.4,`al`,0],[.62,`es`,-.1],[.8,`es`,0]]}},re={gi:[2.3,.8],ca:[2.4,.72],la:[1.9,.62],es:[3,.42],al:[2.6,.92],ac:[1.6,.85],pa:[2.7,.36],mx:[5,.95],my:[5,.95],hl:[1.75,.26],hc:[1.6,.34],ot:[4,.5],gu:[7,1]},_={nada:[[-.8,-.1,.2,0],[.8,-.1,.2,0]],saludar:[[-.8,-.1,.2,0],[1.13,.66,.18,.175]],festejar:[[-.96,.86,.16,.17],[.96,.86,.16,.17]],aplaudir:[[-.15,-.36,1.02,.155],[.15,-.36,1.02,.155]],malabar:[[-1.12,.12,.3,.17],[1.12,.12,.3,.17]],tapar:[[-.33,.15,1,.235],[.33,.15,1,.235]]},v=e=>[1,3,5].map(t=>parseInt(e.substr(t,2),16)/255),y=(e,t,n)=>Math.min(n,Math.max(t,e)),ie=(e,t)=>{let[n,r,i]=e,a=.299*n+.587*r+.114*i,o=.596*n-.274*r-.322*i,s=.211*n-.523*r+.312*i,c=t*Math.PI/180,l=Math.cos(c),u=Math.sin(c),d=l*o-u*s,f=u*o+l*s;return[y(a+.956*d+.621*f,0,1),y(a-.272*d-.647*f,0,1),y(a-1.106*d+1.703*f,0,1)]},b=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,x=!1;function ae(){if(x)return;x=!0;let e=document.createElement(`style`);e.textContent=`
.p3{position:absolute;left:-25%;bottom:-25%;width:150%;height:200%;display:block;pointer-events:none}
.p3-l{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
.p3-s{position:absolute;pointer-events:none;font:italic 700 calc(var(--u)*.12)/1 'Playfair Display',Georgia,serif;opacity:0;animation:p3-s var(--d,2.4s) ease-out forwards}
.p3-c{position:absolute;pointer-events:none;width:calc(var(--u)*.028);height:calc(var(--u)*.046);border-radius:2px;opacity:0;animation:p3-c var(--d,1.4s) cubic-bezier(.2,.7,.4,1) forwards}
@keyframes p3-s{0%{opacity:0;transform:translate(0,30%) scale(.5)}18%{opacity:1;transform:none}100%{opacity:0;transform:translate(var(--dx,30%),-150%) rotate(var(--r,14deg)) scale(1.15)}}
@keyframes p3-c{0%{opacity:0;transform:none}8%{opacity:1}45%{opacity:1;transform:translate(var(--dx),var(--dy)) rotate(var(--r))}100%{opacity:0;transform:translate(calc(var(--dx)*1.25),calc(var(--dy) + var(--u)*.55)) rotate(calc(var(--r)*2.4))}}`,document.head.append(e)}function S(e,t={}){let n=document.createElement(`canvas`);n.className=t.libre?`p3-l`:`p3`;let r={x:0,y:0,u:100,no:0};n.setAttribute(`aria-hidden`,`true`);let i=n.getContext(`webgl`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:`low-power`}),a=t.ropa&&m(t.ropa.id)?t.ropa:null,o=/* @__PURE__ */ new Map,s=e=>(o.has(e)||o.set(e,se(i,oe(i,e))),o.get(e));if(!i)return null;let c=i.getExtension(`KHR_parallel_shader_compile`),l=a,u=null;if((!t.aparte||!c)&&(u=s(a?a.id:``)||(a=null,s(``)),!u))return null;ae(),getComputedStyle(e).position===`static`&&(e.style.position=`relative`),(t.libre||e).append(n);let d={},f=()=>{i.useProgram(u),[`uR`,`uCe`,`uU`,`uT`,`uPose`,`uPos`,`uOjo`,`uOjo2`,`uOjo3`,`uPar`,`uHoja`,`uMI`,`uMD`,`uC`,`uFl`,`uVa`,`uOla`,`uNo`,`uSin`,`uRA`,`uRB`].forEach(e=>d[e]=i.getUniformLocation(u,e)),a&&(i.uniform3fv(d.uRA,v(a.a)),i.uniform3fv(d.uRB,v(a.b)))};u&&f();let p=null,h=null,ee=[];function x(){let e=p,n=s(e.id);!n&&e.id&&(e.n=null,n=s(``)),p=null,n?(a=e.n,u=n,f(),X(),G=!0,e.fin&&e.fin(!0)):(!u&&t.alPerder&&t.alPerder(),e.fin&&e.fin(!1))}function S(){if(h||!K||!c)return;let e=p?p.id:t.fino&&!o.has(``)?``:ee.find(e=>!o.has(e))??null;if(e===null)return;h=oe(i,e);let n=h,r=()=>{if(K){if(n&&!i.getProgramParameter(n.p,c.COMPLETION_STATUS_KHR))return void setTimeout(r,30);o.set(e,se(i,n)),h=null,p&&o.has(p.id)&&x(),S()}};r()}function C(e,n){let r=e&&m(e.id)?e:null,i=p,s=p={n:r,id:r?r.id:``,fin:n};if(i&&i.fin&&i.fin(!1),o.has(s.id)||!c)return x(),S();S(),t.fino&&setTimeout(()=>{K&&p===s&&a&&o.get(``)&&(a=null,u=o.get(``),f(),G=!0)},150)}let w=g[t.humor]?t.humor:`neutro`,T=Object.assign({},te,g[w]),E=Object.assign({},T),D=T.c.map(v),O=T.c.map(v),k={};for(let e in re)k[e]={v:0,s:0,m:0};let A=[0,1].map(e=>_.nada[e].slice()),j=`nada`,ce=0,le=0,ue=0,M=[],N=1,P=0,F=0,I=[0,0],de=null,L=null,R=0,fe=2.2,pe=1.5+Math.random()*2,me=0,z=[1,1],B=[0,0,0],V=-9,H=0,U=!1,W=0,he=.8,G=!0,K=!0,ge=``,_e=9,ve=0,ye=1.5,be=1,xe=/* @__PURE__ */ new Float32Array(18),Se=g.contento,q=(e,t,n,r)=>{let[i,a]=re[t],o=6.2832*i;e.s+=(o*o*(n-e.v)-2*a*o*e.s)*r,e.v+=e.s*r};function Ce(e,t){e===`aplauso`&&a&&m(a.id).tela&&(e=`festejo`);let n=ne[e];n&&!b()&&(_e=t?.09:9,N=-N,ge=e,M=M.filter(e=>!n.k.some(t=>t[1]===e[1])),n.k.forEach(e=>M.push([P+e[0],e[1],e[2]===`L`?N*e[3]:e[2]])),n.mano&&(j=n.mano,ce=P+n.d-.35),n.conf&&De(),n.feliz&&w===`neutro`&&(ve=P+n.d),fe=P+n.d+2.6+Math.random()*3)}function we(e){g[e]&&e!==w&&(w=e,T=Object.assign({},te,g[e]),T.c.map(v).forEach((e,t)=>O[t]=e),G=!0,he=P+.35,b()?(Object.assign(E,T),O.forEach((e,t)=>D[t]=e.slice()),Y(0)):(me=P+.13,T.entra&&Ce(T.entra),V=-1.2,be=1,H=T.ola?1:.8))}let J=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r);function Te(e){P+=e,M=M.filter(e=>P<e[0]||(e[1]===`vu`?ue+=N:k[e[1]].m=e[2],!1));for(let t in te){let n=t[0]===`o`||t===`ru`||t[0]===`p`;E[t]=J(E[t],n&&P<ve&&t in Se?Se[t]:T[t],e,n?13:5.5)}for(let t=0;t<6;t++)for(let n=0;n<3;n++)D[t][n]=J(D[t][n],O[t][n],e,4.6);R=Math.max(0,R-e*.16);let t=de;if(!t){let e=w===`dormido`?0:1;t=L&&R>.02?[L[0]*e,L[1]*e]:[e*(.34*Math.sin(P*.47)+.2*Math.sin(P*1.13+1)),e*.18*Math.sin(P*.61+2)]}I[0]=J(I[0],t[0],e,9),I[1]=J(I[1],t[1],e,9);let n=e/3;for(let e=0;e<3;e++){let e=y((I[0]*.62-k.gi.v)*.3,-.12,.12),t=y((I[1]*.24+k.ca.v)*.34,-.085,.085);q(k.mx,`mx`,k.mx.m+e,n),q(k.my,`my`,k.my.m+t,n),q(k.gi,`gi`,k.gi.m+I[0]*.62,n),q(k.ca,`ca`,k.ca.m-I[1]*.24,n),q(k.la,`la`,k.la.m-I[0]*.045,n);for(let e of[`es`,`al`,`ac`,`pa`,`ot`,`gu`])q(k[e],e,k[e].m,n);q(k.hl,`hl`,k.hl.m-y(k.la.s*.1+k.gi.s*.035+k.pa.s*.05,-.6,.6),n),q(k.hc,`hc`,k.hc.m+y(k.al.s*.075-k.es.s*.05,-.55,.7),n)}k.al.v<0&&(k.al.v=0,k.al.s<0&&(k.al.s=0)),le=J(le,ue*6.2832,e,6.5),P>pe&&(me=P+.11,pe=P+1.6+Math.random()*3.2,Math.random()<.18&&(pe=P+.28));let r=P<me?0:1,i=1-y(k.gu.v+E.gz,0,1);z[0]=J(z[0],r,e,r?17:38),z[1]=J(z[1],Math.min(r,i),e,r&&i>.5?17:38),j!==`nada`&&P>ce&&(j=`nada`),_[j].forEach((t,n)=>{let r=n?1:-1,i=t[0],a=t[1],o=t[2];j===`saludar`&&n&&(i+=.12*Math.sin(P*13),a+=.05*Math.cos(P*13)),j===`festejar`&&(a+=.1*Math.sin(P*15+n*.6)),j===`malabar`&&(a+=.13*Math.sin(P*9+n*3.1)),j===`aplaudir`&&(i+=r*(.1+.12*Math.abs(Math.sin(P*10))));let s=j===`nada`?9:15;A[n][0]=J(A[n][0],i,e,s),A[n][1]=J(A[n][1],a,e,s),A[n][2]=J(A[n][2],o,e,s),A[n][3]=J(A[n][3],t[3],e,j===`nada`?11:14)});let a=(.35+.32*E.fl+.9*Math.min(1.5,Math.abs(k.es.s)*.25+Math.abs(k.gi.s)*.12))*e;if(B[0]+=a*E.vx,B[1]+=a*E.vy,B[2]+=a*(.4+E.vg),V>-5?(V+=e*1.7,V>2.4&&(V=-9,ye=P+1.2+Math.random()*2.6)):P>ye&&U&&(V=-1.2,H=w===`dormido`?.35:.7,be=Math.random()<.65?1:-1),P>fe&&U){let e=({neutro:[`mirar`,`guino`,`ladear`,`panza`,`hola`],contento:[`salto`,`festejo`,`panza`,`vuelta`],sorprendido:[`mirar`,`susto`,`acercarse`],concentrado:[`si`,`mirar`],dormido:[],curioso:[`ladear`,`acercarse`,`mirar`],enamorado:[`panza`,`acercarse`,`guino`],molesto:[`no`,`panza`],triste:[`si`,`mirar`],orgulloso:[`pecho`,`aplauso`,`guino`],atento:[`mirar`,`ladear`],sereno:[`mirar`],guino:[`ladear`,`mirar`],cansado:[`mirar`],pensando:[`ladear`],ilusionado:[`salto`,`aplauso`,`vuelta`],nervioso:[`mirar`,`susto`]}[w]||[]).filter(e=>e!==ge);e.length?Ce(e[Math.random()*e.length|0],!0):fe=P+4}T.signo&&P>he&&U&&(Ee(T.signo),he=P+(T.signo===`z`?1.5:T.signo===`!`?5:1.9))}function Y(e){if(!u)return;let a=Math.sin(P*E.rv*2)*E.re,o=E.te*.012*Math.sin(P*47),s=n.width/4.41,c=n.width/2,l=1.545*s;if(t.libre){let e=n.width/innerWidth;s=r.u*e,c=r.x*e,l=n.height-r.y*e,i.disable(i.SCISSOR_TEST),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);let t=Math.max(0,c-2.6*s|0),a=Math.max(0,l-1.3*s|0),o=Math.min(n.width,c+2.6*s+1|0),u=Math.min(n.height,l+3*s+1|0);if(o<=t||u<=a)return;i.enable(i.SCISSOR_TEST),i.scissor(t,a,o-t,u-a)}i.uniform2f(d.uR,n.width,n.height),i.uniform2f(d.uCe,c,l),i.uniform1f(d.uU,s),i.uniform4f(d.uPose,E.gi+(e?k.gi.v+le+E.ba*1.4*Math.cos(P*4.2):0),E.ca+(e?k.ca.v:0),-(E.la+(e?k.la.v+E.ba*Math.sin(P*4.2):0)),y(E.es+(e?(k.es.v>0?_e*Math.tanh(k.es.v/_e):k.es.v)+a:0),.6,1.5)),i.uniform4f(d.uPos,e?o:0,e?Math.min(k.al.v,1.15)*.72*(t.libre?Math.min(1,.24*innerHeight/r.u):t.salto||1):0,E.ac+(e?k.ac.v:0),e?k.pa.v:0),i.uniform4f(d.uOjo,E.ow,E.oh,E.oc,E.oi),i.uniform4f(d.uOjo2,E.mx+(e?k.mx.v:0),E.my+(e?k.my.v:0),e?z[0]:1,e?z[1]:1),i.uniform4f(d.uOjo3,E.ot+(e?k.ot.v:0),E.od,E.ob,E.ru),i.uniform4f(d.uPar,E.pa1,E.pa2,E.pb1,E.pb2),i.uniform4f(d.uHoja,-(E.hl+(e?k.hl.v:0)),E.hc+(e?k.hc.v+a*.8:0),e?Math.sin(P*2.1):0,0),i.uniform4fv(d.uMI,e?A[0]:_.nada[0]),i.uniform4fv(d.uMD,e?A[1]:_.nada[1]);let f=e?20*Math.sin(P*.31)*(w===`molesto`?.3:1):0;D.forEach((e,t)=>{let n=ie(e,f);xe[t*3]=n[0],xe[t*3+1]=n[1],xe[t*3+2]=n[2]}),i.uniform3fv(d.uC,xe),i.uniform3f(d.uVa,E.vx,E.vy,E.vg),i.uniform1f(d.uNo,r.no),i.uniform3f(d.uFl,B[0],B[1],B[2]),i.uniform3f(d.uOla,V,V>-5?H:0,be),i.drawArrays(i.TRIANGLES,0,3)}function Ee(t){if(b())return;let n=document.createElement(`i`);n.className=`p3-s`,n.textContent=t,n.style.cssText=`--u:${e.clientWidth}px;left:${t===`!`?84:64+Math.random()*12}%;top:${t===`!`?30:16+Math.random()*8}%;color:${t===`♥`?`#FF4F6E`:t===`✦`?`#FFC86B`:t===`z`?`#F4EFE6`:`#17201B`};--dx:${20+Math.random()*50}%;--r:${t===`!`?8:18}deg;--d:${t===`!`?1.7:2.4}s`,e.append(n),setTimeout(()=>n.remove(),2500)}function De(){let t=[`#FFC86B`,`#FF7A66`,`#8FB8FF`,`#F4EFE6`,`#C79BFF`,`#5FD4A0`],n=e.clientWidth;for(let r=0;r<26;r++){let i=document.createElement(`i`);i.className=`p3-c`;let a=-Math.PI*(.12+.76*Math.random()),o=n*(.28+.34*Math.random());i.style.cssText=`--u:${n}px;left:50%;top:44%;background:${t[r%6]};--dx:${Math.cos(a)*o}px;--dy:${Math.sin(a)*o}px;--r:${Math.random()*500-250}deg;--d:${1.2+Math.random()*.7}s;animation-delay:${Math.random()*.12}s`,e.append(i),setTimeout(()=>i.remove(),2200)}}function X(){if(t.libre){let e=Math.min(devicePixelRatio||1,innerWidth<=820?1.5:1.25)*Oe,t=Math.round(innerWidth*e),r=Math.round(innerHeight*e);(t!==n.width||r!==n.height)&&(n.width=t,n.height=r,i.viewport(0,0,t,r),G=!0);return}let r=e.clientWidth*1.5,o=a&&r<330?Math.max(devicePixelRatio||1,t.fino?2:1.5):Math.min(devicePixelRatio||1,r>620?1.25:2),s=Math.round(y(r*o,64,t.max||860)*Oe);s&&s!==n.width&&(n.width=s,n.height=Math.round(s*4/3),i.viewport(0,0,s,n.height),G=!0,K&&U&&Y(+!b()))}let Oe=1,Z=0,Q=0,ke=0;function Ae(e){F=e,ke=0,clearTimeout(Q),Q=setTimeout(()=>{K&&U&&!W&&(F=performance.now(),W=requestAnimationFrame($))},300)}function $(e){if(W=0,!K||!U)return;if(b()){G&&=(Object.assign(E,T),O.forEach((e,t)=>D[t]=e.slice()),Y(0),!1),Ae(e);return}if(t.activo&&!t.activo()){Ae(e);return}let n=!M.length&&j===`nada`&&P>ce+.6&&z[0]>.95&&z[1]>.6&&!G;if(t.descansa&&t.descansa()&&(n||w===`dormido`)){Ae(e);return}let r=e-ke;ke=e;let i=(n&&R<.05&&V<-5&&P>ve?document.hasFocus()?30:48:12)-(e-F);if(i>14){ke=0,clearTimeout(Q),Q=setTimeout(()=>{K&&U&&!W&&(W=requestAnimationFrame($))},i-12);return}if(i>0){W=requestAnimationFrame($);return}let a=(e-F)/1e3,o=y(a,0,.05);F=e,r>30&&r<500&&document.hasFocus()?Z++:Z=Math.max(0,Z-1),Z>40&&Oe>.45&&(Oe*=.8,Z=0,X());let s=o;for(;s>1e-4;){let e=Math.min(s,1/90);Te(e),s-=e}Y(1),W=requestAnimationFrame($)}let je=t=>{if(t.pointerType===`touch`&&!t.isPrimary)return;let n=e.getBoundingClientRect(),r=Math.max(innerWidth,innerHeight)*.42,i=[y((t.clientX-n.left-n.width/2)/r,-1,1),y((n.top+n.height*.6-t.clientY)/r,-1,1)];L&&(R=Math.min(1,R+Math.hypot(i[0]-L[0],i[1]-L[1])*6)),L=i},Me=()=>{V=-1.1,H=.8,t.alTocar&&t.alTocar()};addEventListener(`pointermove`,je,{passive:!0}),e.addEventListener(`click`,Me);let Ne=new IntersectionObserver(e=>{U=t.libre?!0:e[e.length-1].isIntersecting,U&&!W&&(F=performance.now(),X(),G=!0,W=requestAnimationFrame($))},{rootMargin:`60px`});Ne.observe(e);let Pe=new ResizeObserver(X);return Pe.observe(e),X(),n.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),K=!1,n.style.display=`none`,t.alPerder&&t.alPerder()}),u||C(l),{lienzo:n,camara(t,n,i){r.x=t,r.y=n,r.u=i;let a=2.94*i;e.style.width=e.style.height=a+`px`,e.style.transform=`translate(${t-a/2}px,${n-a*.725}px)`},noche(e){r.no=e},cara(){return{x:E.mx+k.mx.v,y:.1+E.my+k.my.v,g:E.gi+k.gi.v}},fijar:we,gesto:Ce,vestir:C,alistar(e){ee=e.filter(e=>m(e)),S()},mirar:(e,t)=>{de=e==null?null:[e,t]},es3D:!0,get humor(){return w},adelantar(e){U=!0;for(let t=0;t<e*90;t++)Te(1/90);Y(1)},retratar(e,t){n.width=e,n.height=t,i.viewport(0,0,e,t),i.uniform1f(d.uSin,1),Y(0)},posar(e,t,n){C(t,t=>{if(!t)return n(!1);w=g[e]?e:`neutro`,T=Object.assign({},te,g[w]),Object.assign(E,T),T.c.map(v).forEach((e,t)=>{O[t]=e,D[t]=e.slice()}),n(!0)})},destruir(){K=!1,clearTimeout(Q),cancelAnimationFrame(W),Ne.disconnect(),Pe.disconnect(),removeEventListener(`pointermove`,je),e.removeEventListener(`click`,Me);let t=i.getExtension(`WEBGL_lose_context`);n.addEventListener(`webglcontextlost`,e=>e.stopImmediatePropagation(),!0),t&&t.loseContext(),n.remove()}}}function oe(e,t){let n=(t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},r=n(e.VERTEX_SHADER,`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`),i=n(e.FRAGMENT_SHADER,ee(t)),a=e.createProgram();return a?(e.attachShader(a,r),e.attachShader(a,i),e.bindAttribLocation(a,0,`a`),e.linkProgram(a),{p:a,a:r,b:i}):null}function se(e,t){if(!t)return null;let{p:n,a:r,b:i}=t;return e.getProgramParameter(n,e.LINK_STATUS)?(e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),n):(console.error(`Pepi3D`,e.getShaderInfoLog(r)||e.getShaderInfoLog(i)||e.getProgramInfoLog(n)),null)}Object.keys(g);let C=[{id:`gorro`,colores:[[`#6C5CE7`,`#F4EFE6`],[`#FF7FA8`,`#FFF1F4`],[`#2FB98A`,`#F4EFE6`],[`#F2A93B`,`#F4EFE6`]]},{id:`bufanda`,colores:[[`#FF6B57`,`#FFE9D2`],[`#3F7BF2`,`#F4EFE6`],[`#2FB98A`,`#F4EFE6`],[`#F2A93B`,`#FFF6E6`]]},{id:`anteojos`,colores:[[`#1B1B22`,`#1B1B22`],[`#E8372F`,`#E8372F`],[`#F4EFE6`,`#F4EFE6`],[`#C58A3A`,`#C58A3A`]]},{id:`auriculares`,colores:[[`#F4EFE6`,`#FF8A5B`],[`#23232B`,`#5FD4A0`],[`#FF7FA8`,`#FFF1F4`],[`#3F7BF2`,`#F4EFE6`]]},{id:`mono`,colores:[[`#23233A`,`#FFC86B`],[`#E8372F`,`#FFE9D2`],[`#6C5CE7`,`#F4EFE6`],[`#F4EFE6`,`#23233A`]]},{id:`flores`,colores:[[`#FFF6E6`,`#FFC23D`],[`#FF8FB8`,`#FFE08A`],[`#8FB8FF`,`#FFF6E6`],[`#C79BFF`,`#FFE08A`]]},{id:`corona`,colores:[[`#FFC23D`,`#FF5F7D`],[`#E3E6EE`,`#6FA8FF`],[`#F2A48C`,`#FFF1F4`]]},{id:`navidad`,colores:[[`#E8372F`,`#FFF8EC`]]},{id:`cadena`,colores:[[`#17171C`,`#2FC98C`]]},{id:`lentes`,colores:[[`#17171C`,`#2FC98C`]]},{id:`gorra`,colores:[[`#1F1F27`,`#FFC23D`],[`#E8372F`,`#F4EFE6`],[`#2F6BFF`,`#F4EFE6`],[`#F4EFE6`,`#23232B`]]},{id:`oversize`,outfit:!0,colores:[[`#B9BBC4`,`#23232B`],[`#23232B`,`#FF8FB8`],[`#E79AB2`,`#FFF1F4`],[`#EFE6D6`,`#7A5A3C`]]},{id:`puffer`,outfit:!0,colores:[[`#23232B`,`#C9CCD6`],[`#E8372F`,`#F4EFE6`],[`#2F6BFF`,`#F4EFE6`],[`#E9DFCB`,`#8A6B45`]]},{id:`cuero`,outfit:!0,colores:[[`#8E1626`,`#F4EFE6`],[`#23232B`,`#F4EFE6`],[`#6B4226`,`#F4EFE6`]]},{id:`taller`,outfit:!0,colores:[[`#7C8054`,`#3B2E22`],[`#C9A26B`,`#4A3322`],[`#3C5A86`,`#F4EFE6`]]},{id:`camiseta`,outfit:!0,colores:[[`#7CC4F0`,`#1E2A4A`],[`#E8372F`,`#23232B`],[`#2F6BFF`,`#F2C230`]]},{id:`universitaria`,outfit:!0,colores:[[`#1F3A78`,`#F2C230`],[`#8A1F2D`,`#F4EFE6`],[`#1F6B4E`,`#F2C230`],[`#23232B`,`#E8372F`]]},{id:`deportivo`,outfit:!0,colores:[[`#1B1B22`,`#E8372F`],[`#2F6BFF`,`#16245C`],[`#1F8A5B`,`#123D2B`],[`#F08FB4`,`#7A2447`]]},{id:`rugby`,outfit:!0,colores:[[`#1F6B4E`,`#F2C230`],[`#23306B`,`#D8344A`],[`#5B2A86`,`#F08FB4`]]},{id:`cuadrille`,outfit:!0,colores:[[`#E0392F`,`#23232B`],[`#3B78E0`,`#F4EFE6`],[`#F2B13A`,`#5A3A22`]]},{id:`traje`,outfit:!0,colores:[[`#7F8DA8`,`#FF7FAE`],[`#2A2A35`,`#E8372F`],[`#D9C7A6`,`#6B4226`]]},{id:`tejido`,outfit:!0,colores:[[`#A8324A`,`#F2C230`],[`#2F5D8C`,`#F08FB4`],[`#3E6B4A`,`#F2B13A`]]},{id:`trap`,outfit:!0,colores:[[`#1F1F27`,`#2FC98C`],[`#E8372F`,`#2FC98C`],[`#2F6BFF`,`#2FC98C`],[`#F4EFE6`,`#2FC98C`]]}],w=[[`navidad`,`ilusionado`],[`oversize`,`contento`],[`universitaria`,`contento`],[`puffer`,`ilusionado`],[`trap`,`concentrado`],[`traje`,`orgulloso`]].map(([e,t])=>{let[n,r]=C.find(t=>t.id===e).colores[0];return{id:e,a:n,b:r,cara:t}});window.RopaPepi={crear:S,looks:w}})();