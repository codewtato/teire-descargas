import{t as e}from"./liquido-CwENYW9t.js";var t=`// 1) El color de los temas degradé, chiquito y todavía sin desenfocar. uForma: 0 luz en la esquina · 7 arcoíris · 4 telas · 5 anillos · 6 remolino\r
precision highp float;\r
uniform vec2 uR;\r
uniform vec2 uMouse;\r
uniform float uT,uAn;\r
uniform int uForma;\r
uniform vec3 uC[6];\r
float az(vec2 p) {\r
    return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5453);\r
}\r
float ru(vec2 p) {\r
    vec2 i=floor(p),f=fract(p);\r
    f=f*f*f*(f*(f*6.-15.)+10.);\r
    return mix(mix(az(i),az(i+vec2(1,0)),f.x),mix(az(i+vec2(0,1)),az(i+1.),f.x),f.y);\r
}\r
float fb(vec2 p) {\r
    return ru(p)*.68+ru(p*2.05+3.)*.32;\r
}\r
vec3 lz(vec3 a,vec3 b,float k) {\r
    return sqrt(mix(a*a,b*b,clamp(k,0.,1.)));\r
}\r
vec3 ramp(float v) {\r
    v=clamp(v,0.,1.)*4.;\r
    vec3 c=lz(uC[1],uC[2],smoothstep(0.,1.,v));\r
    c=lz(c,uC[3],smoothstep(1.,2.,v));\r
    c=lz(c,uC[4],smoothstep(2.,3.,v));\r
    return lz(c,uC[5],smoothstep(3.,4.,v));\r
}\r
// la luz está siempre arriba a la derecha, sea la ventana ancha o el celu\r
vec2 mira(vec2 u) {\r
    return vec2(.8-(1.-u.x)*max(uAn,1.15),u.y-.5);\r
}\r
void main() {\r
    vec2 p=mira(gl_FragCoord.xy/uR)+uMouse*.03;\r
    float t=uT;\r
    vec2 w=vec2(fb(p*1.1+t*.045),fb(p*1.1+17.-t*.04))-.5;\r
    vec2 q=p+w*.55;\r
    vec3 c=uC[0];\r
    // la luz: nace afuera, arriba a la derecha, y se va apagando hacia abajo y a la izquierda\r
    vec2 l=vec2(.86,.60);\r
    float d=length((q-l)*vec2(.78,1.));\r
    if(uForma==0) {\r
        float v=(d-.08)/.72;\r
        c=lz(uC[0],ramp(1.-v),1.-smoothstep(.62,1.16,v));\r
    }\r
    else if(uForma==6) {\r
        vec2 r=(q-vec2(.72,.22))*vec2(.92,1.);\r
        float R=length(r),a=atan(r.y,r.x)+1.55/(R+.28)-t*.10;\r
        float br=.5+.5*sin(a*2.+R*2.2);\r
        float v=.95-R*.92+(br-.5)*.62*smoothstep(.0,.30,R);\r
        c=lz(uC[0],ramp(v),(1.-smoothstep(.40,1.02,R-.16*br))*smoothstep(-.55,.42,q.x+.30*q.y));\r
    }\r
    else if(uForma==7) {\r
        float v=(d-.10)/.74;\r
        c=lz(uC[0],ramp(1.-v),smoothstep(-.12,.26,v)*(1.-smoothstep(.70,1.25,v)));\r
    }\r
    else if(uForma==4) {\r
        float v=fb(vec2(q.x*.8+q.y*1.3+t*.03,q.y*1.9-q.x*.9+4.))*1.7-.38;\r
        c=lz(uC[0],ramp(v),1.-smoothstep(.26,1.08,d));\r
    }\r
    else {\r
        float n=fb(q*1.5+2.),v=.5+.5*sin(n*9.+q.x*2.6-q.y*1.8);\r
        c=lz(uC[0],ramp(v),1.-smoothstep(.26,1.02,d));\r
    }\r
    gl_FragColor=vec4(c,1.);\r
}\r
`,n=`// 2) El desenfoque: se pasa varias veces, una a lo ancho y otra a lo alto\r
precision highp float;\r
uniform sampler2D uS;\r
uniform vec2 uP,uR;\r
void main() {\r
    vec2 u=gl_FragCoord.xy/uR;\r
    vec3 s=vec3(0.);\r
    float n=0.;\r
    for(int i=-12;i<=12;i++) {\r
        float f=float(i),k=exp(-f*f/50.);\r
        vec3 c=texture2D(uS,clamp(u+uP*f,.002,.998)).rgb;\r
        s+=c*c*k;\r
        n+=k;\r
    }\r
    gl_FragColor=vec4(sqrt(s/n),1.);\r
}\r
`,r=`// 3) A la medida de la pantalla, con su material encima. uTex: 0 nada · 1 grano · 2 puntitos · 3 trama · 4 seda · 8 metal · 9 hilos · 10 grano fino\r
precision highp float;\r
uniform sampler2D uS;\r
uniform vec2 uR;\r
uniform float uT,uNoche,uAn;\r
uniform int uTex;\r
uniform vec3 uC[6];\r
float gr(vec2 p) {\r
    vec3 q=fract(vec3(p.xyx)*.1031);\r
    q+=dot(q,q.yzx+33.33);\r
    return fract((q.x+q.y)*q.z);\r
}\r
float ru(vec2 p) {\r
    vec2 i=floor(p),f=fract(p);\r
    f=f*f*(3.-2.*f);\r
    return mix(mix(gr(i),gr(i+vec2(1,0)),f.x),mix(gr(i+vec2(0,1)),gr(i+1.),f.x),f.y);\r
}\r
float bay(vec2 a) {\r
    a=floor(mod(a,4.));\r
    vec4 f=a.y<1.?vec4(0,8,2,10):a.y<2.?vec4(12,4,14,6):a.y<3.?vec4(3,11,1,9):vec4(15,7,13,5);\r
    return((a.x<1.?f.x:a.x<2.?f.y:a.x<3.?f.z:f.w)+.5)/16.;\r
}\r
vec3 B(vec2 u) {\r
    vec2 T=vec2(512.,320.),x=clamp(u,.003,.997)*T-.5,i=floor(x),f=x-i,f2=f*f,f3=f2*f;\r
    vec2 a=(1.-3.*f+3.*f2-f3)/6.,b=(4.-6.*f2+3.*f3)/6.,c=(1.+3.*f+3.*f2-3.*f3)/6.,d=f3/6.,s=a+b,q=c+d,p0=(i-.5+b/s)/T,p1=(i+1.5+d/q)/T;\r
    return s.y*(s.x*texture2D(uS,p0).rgb+q.x*texture2D(uS,vec2(p1.x,p0.y)).rgb)+q.y*(s.x*texture2D(uS,vec2(p0.x,p1.y)).rgb+q.x*texture2D(uS,p1).rgb);\r
}\r
float L(vec3 c) {\r
    return dot(c,vec3(.3,.59,.11));\r
}\r
vec2 mira(vec2 u) {\r
    return vec2(.8-(1.-u.x)*max(uAn,1.15),u.y-.5);\r
}\r
void main() {\r
    vec2 px=gl_FragCoord.xy,u=px/uR,p=mira(u);\r
    float e=uR.y/850.;\r
    vec3 c=B(u),b0=uC[0];\r
    // cuánto se nota el efecto: donde hay luz, y se disuelve\r
    float dl=length((p-vec2(.80,.55))*vec2(.70,1.)),m=1.-smoothstep(.28,.98,dl);\r
    vec3 f=c;\r
    if(uTex==0) {\r
    }\r
    else if(uTex==3) {\r
        float s=8.5*e;\r
        vec2 q=mat2(.7071,.7071,-.7071,.7071)*px;\r
        vec2 cel=floor(q/s)+.5,ce=(mat2(.7071,-.7071,.7071,.7071)*cel*s)/uR;\r
        vec3 h=B(ce);\r
        float r=length(fract(q/s)-.5),z=uNoche>.5?L(h):1.-L(h);\r
        float ra=.18+.52*sqrt(clamp(z*(uNoche>.5?1.15:2.6),0.,1.));\r
        f=mix(c*mix(.93,.52,uNoche)+b0*mix(.07,.0,uNoche),min(h*mix(.94,1.16,uNoche),1.),1.-smoothstep(ra-.07,ra+.07,r));\r
    }\r
    else if(uTex==2) {\r
        float s=5.*e;\r
        vec2 cel=floor(px/s);\r
        vec3 h=B((cel+.5)*s/uR);\r
        float n=5.,v=L(h),qv=(floor(v*n+bay(cel)))/n;\r
        f=mix(h,h*mix(1.,qv/max(v,.04),.62),1.);\r
        vec2 r=abs(fract(px/s)-.5);\r
        f*=1.-.20*smoothstep(.36,.5,max(r.x,r.y));\r
    }\r
    else if(uTex==4) {\r
        float n=ru(p*2.2+uT*.03)*2.4+p.x*2.2-p.y*3.4,k=sin(n*4.2),k2=sin(n*9.7+1.3);\r
        f=B(u+vec2(k,-k)*.030);\r
        f*=1.+.15*k+.07*k2;\r
        f+=pow(max(k,0.),9.)*.13*(.3+L(f));\r
    }\r
    else if(uTex==8) {\r
        float n=ru(p*1.6+uT*.03)*3.2+p.x*1.6+p.y*2.2,k=sin(n*5.);\r
        f=B(u+vec2(k,k)*.040);\r
        f=mix(f*(.72+.12*(1.-uNoche)*2.),min(f*1.28+.05,1.),smoothstep(-.6,.9,k));\r
        f+=pow(max(sin(n*5.+.7),0.),26.)*.30*(.35+L(f));\r
    }\r
    else if(uTex==9) {\r
        float n=p.y*1.0+p.x*.55+ru(p*1.5+uT*.02)*.34,k=.5+.5*sin(n*230.);\r
        f=c*(mix(.90,.70,uNoche)+mix(.12,.48,uNoche)*k);\r
    }\r
    else if(uTex==10) {\r
        f=c+(gr(px)-.5)*.075*mix(.8,1.,uNoche);\r
    }\r
    else {\r
        f=c+(gr(floor(px/max(1.,1.3*e)))-.5)*.20*mix(.75,1.,uNoche);\r
    }\r
    c=mix(c,f,m*(uTex==1?1.:.92));\r
    // hacia abajo el color queda como un reflejo, no se corta\r
    float baja=smoothstep(.62,-.55,p.y+p.x*.30);\r
    c=sqrt(mix(c*c,b0*b0,baja*mix(.52,.62,uNoche)));\r
    c+=(gr(px+fract(uT)*60.)-.5)*.022;\r
    gl_FragColor=vec4(clamp(c,0.,1.),1.);\r
}\r
`,i=512,a=320,o=[1.5,2.1,2.6],s=`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`,c=e=>e.flatMap(e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255)),l=(e,l)=>{let u=t=>{let n=e.createProgram();for(let[r,i]of[[e.VERTEX_SHADER,s],[e.FRAGMENT_SHADER,t]]){let t=e.createShader(r);e.shaderSource(t,i),e.compileShader(t),e.attachShader(n,t),e.deleteShader(t)}if(e.bindAttribLocation(n,0,`a`),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))return null;let r=new Map;return{p:n,u:t=>(r.has(t)||r.set(t,e.getUniformLocation(n,t)),r.get(t))}},d=u(t),f=u(n),p=u(r);if(!d||!f||!p)return null;e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let m=[0,1].map(()=>{let t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,i,a,0,e.RGBA,e.UNSIGNED_BYTE,null);for(let t of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,t,e.LINEAR);for(let t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,t,e.CLAMP_TO_EDGE);let n=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),{textura:t,marco:n}}),h=(t,n,r,i)=>{e.useProgram(t.p),e.bindFramebuffer(e.FRAMEBUFFER,n),e.viewport(0,0,r,i)},g=()=>e.drawArrays(e.TRIANGLES,0,3),_=c(l.noche),v=c(l.dia);return({ancho:t,alto:n,t:r,noche:s,x:c=0,y:u=0,sinMaterial:y})=>{let b=s?_:v,x=t/Math.max(n,1);h(d,m[0].marco,i,a),e.uniform2f(d.u(`uR`),i,a),e.uniform1f(d.u(`uAn`),x),e.uniform1f(d.u(`uT`),r),e.uniform2f(d.u(`uMouse`),c,u),e.uniform1i(d.u(`uForma`),l.forma),e.uniform3fv(d.u(`uC`),b),g();for(let t of o){let n=t*l.borro;for(let[t,r,o,s]of[[0,1,n/i,0],[1,0,0,n/a]])h(f,m[r].marco,i,a),e.bindTexture(e.TEXTURE_2D,m[t].textura),e.uniform2f(f.u(`uR`),i,a),e.uniform2f(f.u(`uP`),o,s),g()}h(p,null,t,n),e.bindTexture(e.TEXTURE_2D,m[0].textura),e.uniform2f(p.u(`uR`),t,n),e.uniform1f(p.u(`uAn`),x),e.uniform1f(p.u(`uT`),r),e.uniform1f(p.u(`uNoche`),+!!s),e.uniform1i(p.u(`uTex`),y?0:l.tex),e.uniform3fv(p.u(`uC`),b),g()}},u=2560,d=(t,n)=>{let r=e[n],i=r&&t.getContext(`webgl`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`low-power`,failIfMajorPerformanceCaveat:!0});if(!i)return null;let a=()=>i.getExtension(`WEBGL_lose_context`)?.loseContext(),o=l(i,r);if(!o)return a(),null;let s=!1,c=0,d=0,f=0,p=14,m=0,h=``,g=0,_=0,v=0,y=0,b=()=>{let e=Math.min(devicePixelRatio||1,u/Math.max(innerWidth,innerHeight,1));return{ancho:Math.max(1,Math.round(innerWidth*e)),alto:Math.max(1,Math.round(innerHeight*e)),noche:!document.documentElement.classList.contains(`modo-claro`)}},x=()=>{if(i.isContextLost())return;let{ancho:e,alto:n,noche:r}=b();(t.width!==e||t.height!==n)&&(t.width=e,t.height=n),o({ancho:e,alto:n,noche:r,t:p,x:v,y}),h=`${e} ${n} ${r}`,t.classList.add(`listo`)},S=e=>{if(d=0,!s)return;let t=Math.min((e-f)/1e3,.2);f=e,p+=t*.5*(1+m),m*=Math.exp(-t*2.2);let n=1-Math.exp(-t*2);v+=(g-v)*n,y+=(_-y)*n,x(),c=window.setTimeout(()=>d=requestAnimationFrame(S),33.666666666666664)},C=()=>{s=!1,window.clearTimeout(c),cancelAnimationFrame(d)};return t.addEventListener(`webglcontextlost`,()=>{C(),t.classList.remove(`listo`)}),{seguir:()=>{s||(s=!0,f=performance.now(),d=requestAnimationFrame(S))},quedarse:()=>{C();let{ancho:e,alto:t,noche:n}=b();h!==`${e} ${t} ${n}`&&x()},mirar:(e,t)=>{g=e,_=t},empujar:()=>m=5,fin:()=>{C(),a()}}};export{d as crearLiquido};