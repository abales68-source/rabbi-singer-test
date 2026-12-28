/* The Beis HaMikdash scene: two views, one canvas. The all nations view first; the scroll goes in through the gate to the Mizbeach. */
(()=>{const S=document.getElementById('doors'),D=document;if(!S||!S.classList.contains('tm'))return;
const B=S.dataset.base||'',pin=S.querySelector('.pin'),cv=S.querySelector('canvas'),note=S.querySelector('.tmn'),hint=S.querySelector('.tmh'),still=S.querySelector('.tm-still');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,con=navigator.connection||{},V=location.search.includes('light')?3:con.saveData?3:0;
let level=V;
/* sheet boxes [x,y,w,h], mask boxes, and where each belongs in the 1080 x 1920 picture */
const SW=2016,SH=1872,WW=1080,WH=752;
const LY=[
{t:'sheet',c:[0,916,904,344],r:[96,488,904,344],d:0,patch:1},
{t:'sheet',c:[1832,0,144,565],m:[922,1264,72,282],r:[470,0,144,565],d:.04},
{t:'sheet',c:[0,0,1080,394],m:[0,1264,540,197],r:[0,766,1080,394],d:.05},
{t:'sheet',c:[0,396,1080,520],m:[0,1464,540,260],r:[0,726,1080,520],d:.11},
{t:'walk',c:[0,0,1080,484],m:[0,502,540,242],r:[0,792,1080,484],d:.17},
{t:'sheet',c:[1082,0,357,1211],m:[544,1264,178,605],r:[-62,640,332,1125],d:.34,side:-1},
{t:'sheet',c:[1442,0,385,1211],m:[726,1264,192,605],r:[733,640,358,1125],d:.34,side:1}];
/* the first view in motion: one sheet with the court (its sky and gate cut out by cmask), the two men up close, and the smoke */
const CW=1648,CH=1920,CROWD=S.dataset.crowd||'',MEN=[{c:[1084,0,280,670],m:[1084,674,140,335],r:[-20,1237,291,697]},{c:[1368,0,280,670],m:[1228,674,140,335],r:[809,1237,291,697]}];
const PX=540,PY=700,GX=540,GY=920,GS=.1213,PAUSE=[86,246];/* gate in the first view; frames the boy stands still */
const smooth=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});
let W=1,H=1,hd=0,dpr=1,p=0,ps=null,mx=0,tx=0,open=null,on=false,raf=0,ready={},vids={},last={},slow=0,t0=0,shown=false;
/* buttons */
const N=(window.TMNOTES||[]).map(n=>{const el=D.createElement('div');el.className='sp off'+(n.zone?' tall':'');el.innerHTML=(n.zone?'<div class="zone"></div>':'')+`<button type="button" aria-expanded="false" aria-label="${n.t}"></button>`;pin.insertBefore(el,note);const b=el.querySelector('button');
const hov=e=>{if(e.pointerType==='mouse'&&open!==n)show(n)};b.addEventListener('pointerenter',hov);if(n.zone)el.firstChild.addEventListener('pointerenter',hov);
let was=false;b.addEventListener('pointerdown',e=>{was=open===n&&e.pointerType!=='mouse'});
b.addEventListener('click',e=>{e.stopPropagation();if(open===n&&(was||e.detail===0))hide();else{show(n);if(e.detail===0)note.querySelector('.x').focus({preventScroll:true})}was=false});if(n.zone)el.firstChild.addEventListener('click',e=>{e.stopPropagation();if(open===n&&!matchMedia('(hover:hover)').matches)hide();else show(n)});
return Object.assign(n,{el,b})});
const show=n=>{if(open)open.b.setAttribute('aria-expanded','false');open=n;n.b.setAttribute('aria-expanded','true');
note.innerHTML=`<button type="button" class="x" aria-label="Close">×</button><h3>${n.t}</h3><p>${n.p}</p>${n.he?`<p class="he" lang="he" dir="rtl">${n.he}</p>`:''}${n.q?`<p class="q">${n.q}</p>`:''}<p class="src">${n.s}</p>`;
note.className='tmn'+(n.sx>W/2?' l':'')+(n.sy>hd+(H-hd)*.42?' up':'');note.hidden=false;D.body.classList.add('tmo');note.scrollTop=0;note.querySelector('.x').onclick=e=>{e.stopPropagation();hide(true)};hint.classList.add('go');kick()};
const hide=back=>{if(!open)return;const b=open.b;b.setAttribute('aria-expanded','false');open=null;note.hidden=true;D.body.classList.remove('tmo');if(back===true)b.focus({preventScroll:true});kick()};
pin.addEventListener('click',e=>{if(!e.target.closest('.tmn'))hide()});
addEventListener('keydown',e=>{if(e.key==='Escape')hide(true)});
hint.textContent=matchMedia('(hover:hover)').matches?'Scroll to go in. Point at a gold ring to learn.':'Scroll to go in. Tap a gold ring to learn.';
if(!gl){still.hidden=false;return}
/* drawing */
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};let U={};
const init=()=>{const pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;uniform vec4 R,C,M,F;varying vec2 c,m,f,q;void main(){q=a;c=C.xy+a*C.zw;m=M.xy+a*M.zw;f=F.xy+a*F.zw;vec2 s=R.xy+a*R.zw;gl_Position=vec4(s.x*2.-1.,1.-s.y*2.,0.,1.);}'));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 c,m,f,q;uniform sampler2D t,u;uniform float k,o,e;void main(){vec3 p=texture2D(t,c).rgb;float a=1.;if(k>2.5){a=texture2D(u,m).r;p*=a;}else if(k>1.5){vec2 g=smoothstep(vec2(0.),vec2(.05,.13),q)*smoothstep(vec2(0.),vec2(.05,.13),1.-q);a=g.x*g.y;p*=a;}else if(k>.5){a=smoothstep(.04,.96,texture2D(t,m).r);vec2 h=smoothstep(vec2(.002),vec2(.016),q)*smoothstep(vec2(.002),vec2(.016),1.-q);a*=h.x*h.y;p=min(p*min(1.,h.x*h.y*1.),vec3(a+.06))*smoothstep(0.,.08,a);}float w=o;if(e>.001){vec2 g=smoothstep(vec2(0.),vec2(e),f)*smoothstep(vec2(0.),vec2(e),1.-f);w*=g.x*g.y;}gl_FragColor=vec4(p*w,a*w);}'));
gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);'RCMFkoeu'.split('').forEach(n=>U[n]=gl.getUniformLocation(pr,n));gl.uniform1i(U.u,1)};init();
const TX={};const put=(n,src)=>{const f=!TX[n];if(f)TX[n]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,TX[n]);if(f)[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,...x));gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src)};
const pic=(n,u)=>new Promise(r=>{const i=new Image;i.onload=()=>{try{put(n,i);ready[n]=1;kick();r(1)}catch(e){fetch(u).then(x=>x.blob()).then(createImageBitmap).then(b=>{put(n,b);ready[n]=1;kick();r(1)}).catch(()=>{still.hidden=false;r(0)})}};i.onerror=()=>r(0);i.src=u});
const vid=(n,u)=>{const v=D.createElement('video');if(/^https?:/.test(u))v.crossOrigin='anonymous';v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='auto';v.src=u;vids[n]=v;last[n]=-1};
/* the second view is fetched only once the visitor is at the first */
let s1=false,s2=false,s3=false;
const load3=()=>{if(s3)return;s3=true;pic('far',B+'far.webp');pic('sheet',B+'people.webp').then(()=>{ready.people=1;if(s2)more()})};
const more=()=>{if(!calm&&level<3&&!vids.sheet){vid('sheet',B+'people.mp4');vid('walk',B+'walk.mp4');kick()}};
const load1=()=>{if(s1)return;s1=true;pic('nations',B+'nations2.webp').then(()=>{if(CROWD&&!calm&&level<3)Promise.all([pic('nfar',B+'nfar.webp'),pic('cmask',B+'cmask.webp')]).then(()=>{load3();vid('crowd',CROWD);kick()})})};
const load2=()=>{if(s2)return;s2=true;load3();if(ready.people)more()};
const size=()=>{const r=pin.getBoundingClientRect(),h=D.querySelector('.top'),hb=h?h.getBoundingClientRect().bottom-(parseFloat(getComputedStyle(h).paddingBottom)||0):0;W=r.width;H=r.height;hd=Math.max(0,hb);S.style.setProperty('--hd',hd+'px');dpr=Math.min(devicePixelRatio||1,level?1.25:2);if(W*dpr>2560)dpr=2560/W;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);gl.viewport(0,0,cv.width,cv.height)};
/* where the whole picture sits on the screen: phone shows it all, a wide screen travels down it */
const cam=(a,b,t)=>{/* a,b: top of the window at the start and the end, on a wide screen */const h=H-hd+10,k=Math.max(W/1080,h/1920),vis=h/k,lim=1920-vis,wide=vis<1180;const top=wide?mix(Math.min(a,lim),Math.min(b,lim),t):Math.min(lim,a?mix(390,150,t):0);return{k,ox:W/2-540*k,oy:hd-10-top*k}};
/* the first view: opens on the two men up close and waits there, then moves up to the gate */
const first=()=>{const h=H-hd+10,k=Math.max(W/1080,h/1920),vis=h/k,lim=Math.max(0,1920-vis),wide=vis<1180,t=wide?[.1,.375,.69,.705]:[.08,.26,.61,.62];
const m=Math.min(lim,MOV?1203:1215),g=Math.min(lim,wide?690:150),up=calm?(p<.3?0:1):smooth(t[0],t[1],p),top=mix(m,g,up);
return{t,up,A:{k,ox:W/2-540*k,oy:hd-10-top*k}}};
const quad=(tx,C,r,o)=>{gl.bindTexture(gl.TEXTURE_2D,TX[tx]);gl.uniform4f(U.R,(C.ox+r[0]*C.k)/W,(C.oy+r[1]*C.k)/H,r[2]*C.k/W,r[3]*C.k/H);gl.uniform4f(U.C,o.c[0],o.c[1],o.c[2],o.c[3]);const m=o.m||[0,0,0,0];gl.uniform4f(U.M,m[0],m[1],m[2],m[3]);gl.uniform4f(U.F,r[0]/1080,r[1]/1920,r[2]/1080,r[3]/1920);gl.uniform1f(U.k,o.k||0);gl.uniform1f(U.o,o.o===undefined?1:o.o);gl.uniform1f(U.e,o.e||0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
const nb=(b,w,h)=>[(b[0]+1)/w,(b[1]+1)/h,(b[2]-2)/w,(b[3]-2)/h];
const move=(x,y,d,q,side)=>{const z=1.02+(d?q*d*(side?.3:.55):0),far=side?side*q*16:0;return[PX+(x-PX)*z-mx*(6+d*95)+far,PY+(y-PY)*z+(d?q*d*40:0),z]};
let E=0,Q=0,CC=null,NC=null,MOV=false,LV=0,TV=0;
const miz=(o,fe)=>{const m=move(0,0,0,Q),z=m[2];quad('far',CC,[m[0],m[1],1080*z,1920*z],{c:[0,0,1,1],o,e:fe});
if(ready.sheet)LY.forEach(l=>{if(l.t==='walk'&&!ready.walk)return;const m=move(l.r[0],l.r[1],l.d,Q,l.side),w=l.t==='walk'?WW:SW,h=l.t==='walk'?WH:SH;let oo=o;if(l.side){const a=smooth(.72,1,E);oo=Math.min(1,a*6);m[0]+=l.side*(1-a)*700;if(!a)return}
quad(l.t,CC,[m[0],m[1],l.r[2]*m[2],l.r[3]*m[2]],{c:nb(l.c,w,h),m:l.m?nb(l.m,w,h):0,k:l.patch?2:1,o:oo,e:l.side?0:fe})})};
/* going in, in three depths: the court and its people come fastest, the Temple behind the wall slowest, and the Mizbeach shows through the open gate */
const at=(k,sx,sy,x,y)=>({k,ox:sx-x*k,oy:sy-y*k});
const moving=(A,up)=>{const e=smooth(0,1,E),s=Math.pow(11,e),a=1-1/s,k=A.k,T=cam(0,765,smooth(0,1,Q)),m=.36/(1-.704*a),w=(m-.36)/.64;
const G=[A.ox+540*k,A.oy+918*k],gx=mix(G[0],W/2,w),gy=mix(G[1],(hd+H)/2,w);
NC=at(k*s,gx,gy,540,918);CC=E>=1?T:at(mix(k,T.k,w)*m,mix(A.ox+539*k,T.ox+524*T.k,w),mix(A.oy+875*k,T.oy+565*T.k,w),524,565);
if(E<1){const F=at(k/(1-.3*a),A.ox+540*k+(gx-G[0])/2,A.oy+705*k+(gy-G[1])/2,540,705),fx=-12-mx*3;quad('nfar',F,[fx,-20,1104,1022.2],{c:[0,0,1,1]});
quad('crowd',F,[fx+521.3,-30.2,72.6,904.7],{c:nb([1372,674,71,885],CW,CH),m:nb([1448,674,35,442],CW,CH),k:1});
const x0=(NC.ox+(444-mx*6)*NC.k)*dpr,x1=(NC.ox+(638-mx*6)*NC.k)*dpr,y0=(NC.oy+796*NC.k)*dpr,y1=(NC.oy+1044*NC.k)*dpr;gl.enable(gl.SCISSOR_TEST);gl.scissor(Math.floor(x0),Math.floor(cv.height-y1),Math.ceil(x1-x0),Math.ceil(y1-y0))}
miz(1,0);
if(E<1){gl.disable(gl.SCISSOR_TEST);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,TX.cmask);gl.activeTexture(gl.TEXTURE0);
quad('crowd',NC,[-mx*6-12,-20,1104,1962.7],{c:nb([0,0,1080,1920],CW,CH),m:[0,0,1,1],k:3,o:1-smooth(.92,1,E)});
const o=1-smooth(.02,.17,e);if(o>0){const P=at(k/(1-1.35*Math.min(a,.6)),gx,gy,540,918),nr=Math.max(0,540-W/2/k);/* a narrow phone: the two men step in, so their faces are whole */MEN.forEach((l,i)=>quad('crowd',P,[l.r[0]+(i?-nr:nr)-mx*15,l.r[1]+up*56,l.r[2],l.r[3]],{c:nb(l.c,CW,CH),m:nb(l.m,CW,CH),k:1,o}))}}};
const paint=()=>{gl.clearColor(.059,.039,.027,1);gl.clear(gl.COLOR_BUFFER_BIT);
const V1=first(),A=V1.A,P=V1.t;E=calm?(p<.6?0:1):Math.max(0,Math.min(1,(p-P[1])/(P[2]-P[1])));Q=calm?.4:Math.max(0,Math.min(1,(p-P[3])/(1-P[3])));pin.style.setProperty('--bf',E.toFixed(2));
if(!MOV&&!E&&ready.crowd&&ready.nfar&&ready.cmask&&ready.far&&ready.sheet)MOV=true;if(MOV){const n=performance.now();LV=Math.min(1,LV+(TV?n-TV:0)/600);TV=n;moving(A,V1.up);if(LV<1&&E<1)quad('nations',A,[-mx*6-12,-20,1104,1962.7],{c:[0,0,1,1],o:1-LV});if(!shown){shown=true;S.classList.add('live')}return}
const e=smooth(0,1,E),T=cam(0,765,smooth(0,1,Q)),s0=A.k*GS,s=s0*Math.pow(T.k/s0,e),u=(s-s0)/(T.k-s0),cx=mix(A.ox+GX*A.k,T.ox+540*T.k,u),cy=mix(A.oy+GY*A.k,T.oy+960*T.k,u);
CC={k:s,ox:cx-540*s,oy:cy-960*s};const kn=s/GS;NC={k:kn,ox:cx-GX*kn,oy:cy-GY*kn};
if(ready.nations&&E<1){const z=[-mx*6-12,-20,1104,1962.7];quad('nations',NC,z,{c:[0,0,1,1]})}
const o=smooth(.2,.5,E),fe=.2*(1-u);
if(o>0&&ready.far)miz(o,fe);
if(!shown&&ready.nations){shown=true;S.classList.add('live')}};
/* buttons ride with their layer */
const spots=()=>{const f=vids.walk&&ready.walk?Math.floor(vids.walk.currentTime*24):-1,tab=D.querySelector('#gto'),tr=tab&&tab.getBoundingClientRect();
N.forEach(n=>{const C=n.v==='n'?NC:CC;let live=n.v==='n'?E<.04:E>.97;const m=n.v==='n'?[n.x-mx*6,n.y]:move(n.x,n.y,n.d,Q,n.side);const x=n.sx=C.ox+m[0]*C.k,y=n.sy=C.oy+m[1]*C.k;
if(y<hd+22||y>H-24||x<22||x>W-22)live=false;if(n.v==='c'&&(!ready.far||!ready.sheet))live=false;
if(n.walk&&open!==n&&!(f>=PAUSE[0]&&f<=PAUSE[1]))live=false;
if(tr&&tr.width&&x>tr.left-24&&y>tr.top-20&&y<tr.bottom+20)live=false;
if(n.zone){n.el.style.setProperty('--zw',n.zone[0]*C.k+'px');n.el.style.setProperty('--zh',n.zone[1]*C.k+'px')}
n.el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;n.el.classList.toggle('off',!live);if(!live&&open===n)hide()});
hint.classList.toggle('go',p>.03||!!open)};
const play=()=>{const go=on&&E>.12&&level<3;for(const n in vids){const v=vids[n],w=n==='crowd'?on&&E<.5&&level<3:go&&(!MOV||E>.5)&&!(n==='walk'&&((open&&open.walk)||level>1));if(w&&v.paused)v.play().catch(()=>{});else if(!w&&!v.paused)v.pause();
if(w&&v.readyState>=2){const fr=Math.floor(v.currentTime*(level?12:24));if(fr!==last[n]){last[n]=fr;try{put(n,v);ready[n]=1}catch(e){v.pause();delete vids[n]}}}}};
const run=t=>{raf=0;if(!on)return;const r=S.getBoundingClientRect(),g=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-H)));if(g>0||r.top<H*.4)load2();
p=ps===null||calm?g:ps+(g-ps)*.16;if(Math.abs(g-p)<.0004)p=g;ps=p;if(!calm){if(!matchMedia('(hover:hover)').matches)tx=Math.sin(t/4200)*.55;mx+=(tx-mx)*.06}
play();paint();spots();
if(t0&&((E>.97&&vids.sheet&&!vids.sheet.paused)||(E<.04&&vids.crowd&&!vids.crowd.paused))){const dt=t-t0;if(dt<400)slow=slow*.96+(dt>30?1:0)*.04;if(slow>.6&&level<3){level++;slow=0;size()}}t0=t;kick()};
const kick=()=>{if(on&&!raf)raf=requestAnimationFrame(run)};
new IntersectionObserver(x=>{const i=x[x.length-1].isIntersecting;if(i){load1();on=true;t0=0;size();kick()}else{on=false;for(const n in vids)vids[n].pause();hide()}},{rootMargin:'40% 0px'}).observe(S);
addEventListener('resize',()=>{size();kick()});D.addEventListener('visibilitychange',()=>{if(D.hidden)for(const n in vids)vids[n].pause();else{t0=0;kick()}});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse')tx=e.clientX/innerWidth*2-1},{passive:true});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();on=false;still.hidden=false});
window.TM={get p(){return p},get e(){return E},get level(){return level},get moving(){return MOV},vids,ready,get slow(){return slow}};
})();
