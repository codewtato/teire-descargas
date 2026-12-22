import{t as e}from"./liquido-BVdSrN22.js";var t=`precision highp float;\r
// El fondo de los temas líquidos: un degradé vivo. Cuatro colores vecinos que se funden sin ningún borde y se corren despacio, con un pliegue\r
// apenas marcado, como el fondo de la web nueva. Ninguna forma se tiene que reconocer. Se pinta chiquito y se agranda (es todo borroso).\r
uniform vec2 uR, uMouse;\r
uniform float uT, uNoche;\r
uniform vec3 uC[4];\r
uniform vec4 uF;      // de cada tema: hacia dónde va el degradé, cuánto se ondula, cuánto se marca el pliegue y desde dónde arranca\r
\r
float az(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 4375.5453); }\r
float ru(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(az(i), az(i + vec2(1, 0)), f.x), mix(az(i + vec2(0, 1)), az(i + 1.), f.x), f.y); }\r
float fb(vec2 p) { return ru(p) * .68 + ru(p * 2.05 + 3.) * .32; }\r
\r
void main() {\r
    float an = uR.x / uR.y, t = uT;\r
    vec2 u = gl_FragCoord.xy / uR, p = (u - .5) * vec2(an, 1.) + uMouse * .05;\r
    vec2 w = vec2(fb(p * 1.15 + uF.w + t * .030), fb(p * 1.15 + uF.w + 17. - t * .026)) - .5;\r
    vec2 q = p + w * uF.y;\r
    vec2 e = vec2(cos(uF.x), sin(uF.x)), n = vec2(-e.y, e.x);\r
    // los cuatro focos: dos en las puntas del degradé y dos a los costados, cada uno con su vaivén\r
    vec2 f0 = -e * vec2(.72, .46), f1 = e * vec2(.74, .48), f2 = n * vec2(.70, .46), f3 = -n * vec2(.72, .46);\r
    f0 += .10 * vec2(sin(t * .07), cos(t * .06)); f1 += .13 * vec2(cos(t * .05 + 1.), sin(t * .08)); f2 += .15 * vec2(sin(t * .06 + 2.), cos(t * .05)); f3 += .13 * vec2(cos(t * .07 + 4.), sin(t * .06 + 1.));\r
    vec4 d = vec4(dot(q - f0, q - f0), dot(q - f1, q - f1), dot(q - f2, q - f2), dot(q - f3, q - f3));\r
    vec4 k = exp(-d * 2.3);\r
    k /= k.x + k.y + k.z + k.w;\r
    // se mezclan como la luz, no como la pintura: así el medio no se ensucia\r
    vec3 c = sqrt(k.x * uC[0] * uC[0] + k.y * uC[1] * uC[1] + k.z * uC[2] * uC[2] + k.w * uC[3] * uC[3]);\r
    float pl = fb(vec2(dot(q, n) * 3.1, dot(q, e) * .9) + w * 1.6 + uF.w + t * .02) - .5;\r
    c *= 1. + (pl - .16) * uF.z * mix(.10, 1., uNoche);\r
    // de noche el color nunca aclara tanto como para que se pierda una letra blanca, esté donde esté\r
    float l = dot(pow(c, vec3(2.2)), vec3(.2126, .7152, .0722)), tope = l > .085 ? .085 + .047 * (1. - exp((.085 - l) / .047)) : l;\r
    c *= mix(1., pow(tope / max(l, .0001), .4545), uNoche);\r
    gl_FragColor = vec4(c, 1.);\r
}\r
`,n=384,r=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),i=(i,a)=>{let o=e[a],s=o&&i.getContext(`webgl`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`low-power`});if(!s)return null;let c=s.createProgram();for(let[e,n]of[[s.VERTEX_SHADER,`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`],[s.FRAGMENT_SHADER,t]]){let t=s.createShader(e);s.shaderSource(t,n),s.compileShader(t),s.attachShader(c,t)}s.linkProgram(c);let l=()=>s.getExtension(`WEBGL_lose_context`)?.loseContext();if(!s.getProgramParameter(c,s.LINK_STATUS))return l(),null;s.useProgram(c),s.bindBuffer(s.ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);let u=s.getAttribLocation(c,`a`);s.enableVertexAttribArray(u),s.vertexAttribPointer(u,2,s.FLOAT,!1,0,0);let d=e=>s.getUniformLocation(c,e),f=d(`uR`),p=d(`uT`),m=d(`uMouse`),h=d(`uC`),g=d(`uNoche`);s.uniform4fv(d(`uF`),o.forma);let _=``,v=!1,y=0,b=0,x=0,S=0,C=0,w=0,T=0,E=0,D=0,O=e=>{if(b=0,!v||s.isContextLost())return;let t=Math.min((e-x)/1e3,.2);x=e,S+=t*(1+C),C*=Math.exp(-t*2.2);let a=1-Math.exp(-t*2);E+=(w-E)*a,D+=(T-D)*a;let c=document.documentElement.classList.contains(`modo-claro`)?`dia`:`noche`;c!==_&&(_=c,s.uniform3fv(h,o[c].flatMap(r)),s.uniform1f(g,+(c===`noche`)));let l=Math.max(1,Math.round(n*innerHeight/Math.max(innerWidth,1)));(i.width!==n||i.height!==l)&&(i.width=n,i.height=l,s.viewport(0,0,n,l),s.uniform2f(f,n,l)),s.uniform1f(p,S),s.uniform2f(m,E,D),s.drawArrays(s.TRIANGLES,0,3),i.classList.add(`listo`),y=window.setTimeout(()=>b=requestAnimationFrame(O),58.66666666666667)},k=()=>{v=!1,window.clearTimeout(y),cancelAnimationFrame(b)};return i.addEventListener(`webglcontextlost`,()=>{k(),i.classList.remove(`listo`)}),{parar:k,seguir:()=>{v||(v=!0,x=performance.now(),b=requestAnimationFrame(O))},mirar:(e,t)=>{w=e,T=t},empujar:()=>C=9,fin:()=>{k(),l()}}};export{i as crearLiquido};