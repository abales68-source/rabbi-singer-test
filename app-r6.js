{
const $=i=>document.getElementById(i),D=document,R=D.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let tm;const say=t=>{const s=$('toast');s.textContent=t;s.hidden=false;clearTimeout(tm);tm=setTimeout(()=>s.hidden=true,5200)};
window.PAGES.forEach(p=>{if(p.v){let b='';p.v=p.v.split('; ').map(v=>{if(/^\d[\d:\-]*( to [\d:]+)?( \(|$)/.test(v))return b+' '+v;const m=v.match(/^(?:[I1-3]+ )?[A-Z][A-Za-z, ]*?(?= \d)/);if(m)b=m[0];return v}).join('; ')}});
const P=Object.fromEntries(window.PAGES.map(p=>[p.s,p])),IN={'/category/articles/':'answers','/category/faq/':'answers','/shop/':'books','/partners/':'give','/watch/':'watch','/category/radio-show/':'watch','/contact-us/':'contact','/lets-get-biblical-audio-series/':'audio'};
const MP='https://outreachjudaism.org/app/uploads/2014/04/';
const url=x=>x.slice(0,4)==='mp3:'?MP+encodeURI(x.slice(4))+'.mp3':x[0]==='/'?(IN[x]?'#'+IN[x]:P[x.slice(1,-1)]?'#a-'+x.slice(1,-1):'https://outreachjudaism.org'+x):x.length===11?'https://www.youtube.com/watch?v='+x:'#'+x;
const at=o=>{const x=window.OLD[o]||o;return `href="${url(x)}"${url(x)[0]==='#'?'':x.slice(0,4)==='mp3:'?' data-au':x.length===11&&x[0]!=='/'&&x[0]!=='#'?` data-yt="${x}"`:' target="_blank" rel="noopener"'}`};
const PB='<span class="pb"><svg width="20" height="24" viewBox="0 0 20 24" aria-hidden="true"><path d="M0 0l20 12L0 24z" fill="#241500"/></svg></span>';

/* full-length videos */
const Y=window.NEWEST,f=Y[0],HE=t=>/^[\u0590-\u05ff]/.test(t)?`<b lang="he" dir="rtl">${t}</b>`:`<b>${t}</b>`;
$('v1').href=url(f[0]);$('v1').dataset.yt=f[0];
$('v1').innerHTML=`<span class="th"><img src="pic/${f[0]}.webp" alt="" width="800" height="450">${PB}<i>${f[2]}</i></span><span><em class="nw">${f[3]}</em>${HE(f[1])}<span class="btn">Watch the full video</span></span>`;
const card=v=>`<a class="v" ${at(v[0])}><span class="th"><img src="pic/${v[0]}.webp" alt="" loading="lazy" width="800" height="450"><i>${v[2]}</i></span>${HE(v[1])}${v[3]?`<em>${v[3]}</em>`:''}</a>`;
$('vg').innerHTML=Y.slice(1).map(card).join('');$('vc').innerHTML=window.POPULAR.map(card).join('');

/* his own words: real footage, silent until tapped */
D.querySelectorAll('.clip').forEach(c=>{const k=c.dataset.c,o=window.CLIPS[k],about=c.id==='about';c.setAttribute('data-s','');
c.insertAdjacentHTML('afterbegin',`<div class="vd"><video muted loop playsinline preload="none" poster="media/w-${k}.jpg" data-src="media/w-${k}.mp4" aria-label="Rabbi Singer: ${o.t}"></video></div>`);
const b=`<button class="btn hear"><span>${about?'Hear him in Jerusalem':'Hear him say it'}</span><span>Stop the sound</span></button>`;
if(about)c.querySelector('.about').insertAdjacentHTML('beforeend',b);else c.insertAdjacentHTML('beforeend',`<figure class="qt"><blockquote>${o.q}</blockquote><cite>${o.s}</cite>${b}</figure>`)});
/* the picture slides so that he stays in the middle of his space. TRACK: where his head is, five times a second, in thousandths of the picture's width (read from the footage) */
const TRACK={"trinity":[487,465,440,414,392,379,376,381,394,414,442,476,515,557,595,625,645,654,655,651,645,639,633,629,626,624,623,622,619,615,608,598,586,571,554,534,510,481,450,420,398,385,384,392,406,419,426,425,416,401,386,376,377,387,407,433,464,500,540,583,623,655,677,687,689,684,676,666,656,648,642,637,635,637,643,653,663,671,671,662,645,621,591,560,528,496,466,440,420,407,399,396,394,394,394,394],"almah":[478,478,478,478,478,479,479,480,479,478,475,472,468,465,463,464,465,469,473,479,484,488,490,492,492,492,492,493,494,496,499,503,508,514,518,522,524,525,524,521,518,514,511,508,506,505,503,503,503,503,503,505,506,507,506,503,498,489,479,470,463,460,462,468,477,487,498,508,517,525,531,536,539,542,545,547,702,701,700,696,687,672,650,623,595,570,549,533,523,516,511,508,505],"bible":[554,541,523,499,475,455,446,449,463,489,522,557,588,610,620,618,606,589,573,561,554,552,552,552,553,554,555,555,555,554,551,545,537,526,514,503,494,489,488,491,497,502,499,486,458,418,373,330,294,266,248,238,239,251,276,312,356,402,445,483,514,537,551,560,566,570,575,579,584,587,589,588,583,573,560,546,533,520,506,491,478,466,457,450,446],"hotel":[460,457,452,446,440,434,429,425,421,418,415,412,409,406,405,405,407,409,411,414,417,420,423,426,430,436,446,457,469,478,483,483,482,481,483,488,494,499,502,500,494,483,468,450,432,416,405,400,399,401,405,410,416,420,423,425,426,426,429,435,443,453,463,469,472,470,462,450,436,423,412,404,400,398,397,398,400,401,401,399,393,386,379,374,373,378,388,403,422,441,460,475,485,491,495,496,497,498,500,501,503,504,503,498,488,472,452,432,416,405,400,400,404,413,424,438,453,466,476,482,485,486,487]},narrow=matchMedia('(max-width:860px),(max-aspect-ratio:1/1)');
const follow=(v,t)=>{const c=v.closest('.clip'),d=v.parentNode,T=TRACK[c.dataset.c],W=d.clientWidth,w=v.offsetWidth;if(!W||!w)return;const i=Math.min(T.length-1,Math.max(0,t*5)),j=Math.floor(i),n=T[Math.min(T.length-1,j+1)],h=(Math.abs(n-T[j])>120?T[j]:T[j]+(n-T[j])*(i-j))/1000,r=c.classList.contains('r'),s=narrow.matches?0:.3*W;
const x=Math.max(W-w-(r?s:0),Math.min(r?0:s,W*(narrow.matches?.5:r?.37:.63)-h*w));d.style.setProperty('--tx',x.toFixed(1)+'px');d.style.setProperty('--vw',w+'px')};
D.querySelectorAll('.clip video').forEach(v=>{v.muted=v.defaultMuted=v.playsInline=true;const at=()=>follow(v,v.currentTime);if(v.requestVideoFrameCallback){const f=(n,m)=>{follow(v,m.mediaTime);v.requestVideoFrameCallback(f)};v.requestVideoFrameCallback(f)}else v.addEventListener('play',()=>{const f=()=>{at();if(!v.paused)requestAnimationFrame(f)};f()});at();addEventListener('resize',at);v.addEventListener('seeked',at)});
/* a browser that won't start a silent video by itself gets another try at the first press */
D.addEventListener('pointerdown',()=>{if(!calm)D.querySelectorAll('.clip video').forEach(v=>{const r=v.getBoundingClientRect();if(v.src&&v.paused&&r.height&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})})},{once:true,passive:true});
let stopTalk=()=>{};
const quiet=v=>{v.muted=true;v.loop=true;v.closest('.clip').classList.remove('on')};
const vis=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;if(!calm||v.closest('.on'))v.play().catch(()=>{})}else{v.pause();if(!v.muted)quiet(v)}}),{rootMargin:'100px 0px',threshold:.1});
D.querySelectorAll('.clip video').forEach(v=>vis.observe(v));
const hushAll=()=>{stopTalk();D.querySelectorAll('.clip.on video').forEach(quiet);D.querySelectorAll('.s.on').forEach(stop)};

/* shorts: All is newest first, a topic is most watched first (window.VID in data.js). Two rows at a time, a page control below. Every short plays in its own place.
   A line in data.js with y:'YouTube id' plays from YouTube inside the page once window.YOUTUBE_HERE is true; until then its own file plays. */
const YT=window.YOUTUBE_HERE,YF=Object.fromEntries(window.NEWS.filter(n=>n.y).map(n=>[n.f,n.y]));
const G=window.SHORT_TOPICS,rank=g=>G.includes(g)?G.indexOf(g):G.length;
const VD=window.VID,vd=s=>VD[s.y]||VD[s.v]||['',0],S=[...window.NEWS,...window.OWN.map(o=>({y:o[0],t:o[1],g:o[2],w:o[3]}))].map((s,i)=>[s,i]).sort((x,y)=>rank(x[0].g)-rank(y[0].g)||x[1]-y[1]).map(x=>x[0]);
const newest=[...S].sort((a,b)=>vd(b)[0]<vd(a)[0]?-1:vd(b)[0]>vd(a)[0]?1:0),liked=[...S].sort((a,b)=>vd(b)[1]-vd(a)[1]);
const T=['All',...new Set(S.map(s=>s.g))];let topic='All',first=0;
const reel=$('reel'),pg=$('pgs'),cols=()=>innerWidth<620?2:innerWidth<900?3:innerWidth<1120?4:5;
const slots=(n,c,m)=>{if(n<=m)return[...Array(n).keys()];const k=m-4,l=Math.max(1,Math.min(n-1-k,c-(k>>1)));
if(c<m-2)return[...Array(m-2).keys(),-1,n-1];if(c>n-m+1)return[0,-1,...Array.from({length:m-2},(_,i)=>n-m+2+i)];return[0,-1,...Array.from({length:k},(_,i)=>l+i),-1,n-1]};
const arw=(d,t,off)=>`<button class="ar" data-p="${d}" aria-label="${t}"${off?' disabled':''}><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="${t[0]==='P'?'M14 3l-8 8 8 8':'M8 3l8 8-8 8'}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
const tile=s=>`<article class="s"${s.f?` data-f="${s.f}"`:''}${s.y?` data-y="${s.y}"`:''}><button class="fr" aria-label="Play here: ${s.t}"><img src="${s.f?`media/${s.f}.jpg`:`pic/${s.y}.webp`}" alt="" loading="lazy" width="720" height="1280">${PB}</button><div class="tx"><em>${s.g}${s.l?', '+s.l:''}</em><b>${s.t}</b><p>${s.d||s.w+' views on YouTube'}</p></div></article>`;
const drawS=()=>{const F=topic==='All'?newest:liked.filter(s=>s.g===topic),c=cols(),per=c*2,n=Math.ceil(F.length/per),p=Math.min(n-1,Math.floor(first/per));first=p*per;
reel.style.setProperty('--cols',c);reel.innerHTML=F.slice(first,first+per).map(tile).join('');
$('sc').innerHTML=T.map(t=>`<button data-t="${t}" aria-pressed="${t===topic}">${t} <i>${t==='All'?S.length:S.filter(s=>s.g===t).length}</i></button>`).join('');
pg.hidden=n<2;pg.innerHTML=arw(p-1,'Previous shorts',!p)+slots(n,p,c<3?5:9).map(k=>k<0?'<span aria-hidden="true">…</span>':`<button data-p="${k}" aria-label="Page ${k+1} of ${n}"${k===p?' aria-current="page"':''}>${k+1}</button>`).join('')+arw(p+1,'Next shorts',p===n-1);
$('pgt').textContent=F.length>per?`${first+1} to ${Math.min(F.length,first+per)} of ${F.length} shorts`:`${F.length} short${F.length>1?'s':''}`};
const turn=(k,b)=>{hushAll();reel.style.minHeight=Math.max(reel.offsetHeight,parseFloat(reel.style.minHeight)||0)+'px';first=k*cols()*2;drawS();
if(b){const c=b.classList.contains('ar')&&pg.querySelector(`[aria-label="${b.getAttribute('aria-label')}"]:not(:disabled)`)||pg.querySelector('[aria-current]');if(c)c.focus({preventScroll:true})}
if(reel.getBoundingClientRect().top<60)reel.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})};
pg.onclick=e=>{const b=e.target.closest('button');if(b)turn(+b.dataset.p,b)};
$('sc').onclick=e=>{const b=e.target.closest('button');if(!b)return;hushAll();topic=b.dataset.t;first=0;reel.style.minHeight='';drawS();const c=$('sc').querySelector('[aria-pressed=true]');if(c)c.focus({preventScroll:true})};
let cn=cols();addEventListener('resize',()=>{reel.style.minHeight='';if(cols()!==cn){cn=cols();hushAll();drawS()}});
/* a sideways swipe turns the page */
let sx=0,sy=0;reel.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
reel.addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;if(Math.abs(x)<60||Math.abs(x)<Math.abs(y)*1.6||pg.hidden)return;const b=pg.querySelectorAll('.ar')[x<0?1:0];if(!b.disabled)turn(+b.dataset.p)},{passive:true});
/* one player for every short on the site */
function stop(s){s.querySelectorAll('video').forEach(v=>{v.pause();v.remove()});s.querySelectorAll('.yt,.nt').forEach(x=>x.remove());s.querySelector('button.fr').hidden=false;s.classList.remove('on')}
function playIn(f){const s=f.closest('.s'),o=s.querySelector('video'),k=s.dataset.f,y=s.dataset.y||YF[k];if(o){o.paused?o.play().catch(()=>{}):o.pause();return}
if(s.classList.contains('on')){stop(s);return}
hushAll();s.classList.add('on');
if(y&&YT){const b=D.createElement('div'),v=D.createElement('iframe');b.className='fr yt';v.title=f.getAttribute('aria-label');v.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';v.allowFullscreen=true;v.referrerPolicy='strict-origin-when-cross-origin';v.src=`https://www.youtube.com/embed/${y}?playsinline=1&rel=0`;b.append(v);f.hidden=true;f.after(b);return}
if(!k){f.insertAdjacentHTML('beforeend','<span class="nt">This one is on YouTube. On the finished site it plays right here.</span>');return}
const v=D.createElement('video');v.src=window.FILES[k]||`media/${k}.mp4`;v.poster=`media/${k}.jpg`;v.playsInline=true;v.setAttribute('playsinline','');v.onended=()=>stop(s);f.append(v);v.play().catch(()=>{})}
reel.addEventListener('click',e=>{const b=e.target.closest('button.fr');if(b)playIn(b)});
new IntersectionObserver(e=>{if(!e[0].isIntersecting)reel.querySelectorAll('.s.on').forEach(stop)}).observe(reel);
drawS();

/* the big player: every YouTube video and every lecture opens here, on top of the page. Nobody is sent away.
   YouTube and his sound files play once window.YOUTUBE_HERE is true (the real site); this sandbox cannot load them, so it says so.
   YouTube's own player, with no autoplay: YouTube's help pages say autoplayed embeds add no views, and the ads pay the video's owner (read Dec 28, 2026). */
const PIC=new Set([...window.NEWEST,...window.POPULAR,...window.WATCH.flatMap(g=>g[3])].map(v=>v[0]).concat('JiBGqTZfCkY','uzfc4u_zeeM','S8af-NXROnI'));
const tv=$('tv');let from=null;
const shut=()=>{if(tv.hidden)return;tv.hidden=true;$('tvp').innerHTML='';R.style.overflow='';if(from&&from.isConnected)from.focus({preventScroll:true});from=null};
const open=a=>{hushAll();D.querySelectorAll('video.fv,#fv').forEach(v=>v.pause());from=a;const y=a.dataset.yt,b=a.querySelector('b'),t=(b||a).textContent.trim(),p=$('tvp');$('tvt').textContent=t;
if(YT&&y){const v=D.createElement('iframe');v.title=t;v.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';v.allowFullscreen=true;v.referrerPolicy='strict-origin-when-cross-origin';v.src=`https://www.youtube.com/embed/${y}?playsinline=1&rel=0`;p.innerHTML='<div class="scr"></div>';p.firstChild.append(v)}
else if(YT){p.innerHTML='<audio controls autoplay></audio>';p.firstChild.src=a.href}
else{p.innerHTML=`${y&&PIC.has(y)?`<div class="scr"><img src="pic/${y}.webp" alt=""></div>`:''}<p>On the finished site this ${y?'video':'lecture'} plays right here. This sandbox can’t load it.</p>${y?'':'<a class="btn" target="_blank" rel="noopener">Check it on his site for now</a>'}`;if(!y)p.querySelector('a').href=a.href}
if(y)p.insertAdjacentHTML('beforeend',`<div class="lk"><a class="btn sm" href="https://www.youtube.com/watch?v=${y}" target="_blank" rel="noopener">Like it on YouTube</a><a class="btn sm ghost" href="https://www.youtube.com/@ToviaSinger1?sub_confirmation=1" target="_blank" rel="noopener">Subscribe</a></div>`);
tv.hidden=false;R.style.overflow='hidden';tv.querySelector('.tvx').focus({preventScroll:true})};
D.addEventListener('click',e=>{const a=e.target.closest('a[data-yt],a[data-au]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();open(a)});
tv.onclick=e=>{if(e.target===tv||e.target.closest('.tvx'))shut()};
D.addEventListener('keydown',e=>{if(tv.hidden)return;if(e.key==='Escape')shut();else if(e.key==='Tab'){const L=[...tv.querySelectorAll('button,a,audio,iframe')],x=L[0],z=L[L.length-1];if(e.shiftKey&&D.activeElement===x){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();x.focus()}}});

/* stories, debates and answers */
const WV=Object.fromEntries(window.WATCH.flatMap(g=>g[3]).map(v=>[v[0],v]));Object.assign(WV,{JiBGqTZfCkY:['JiBGqTZfCkY','He helps a man who is struggling to leave Christianity','14 min',''],uzfc4u_zeeM:['uzfc4u_zeeM','The church converted these Jews. Now they’re coming back.','7 min','']});
const wc=v=>`<a class="v" ${at(v[0])}><span class="th"><img src="pic/${v[0]}.webp" alt="" loading="lazy" width="640" height="360">${v[2]?`<i>${v[2]}</i>`:''}${PB}</span><b>${v[1]}</b>${v[3]?`<em>${v[3]}</em>`:''}</a>`;
$('wl').innerHTML=window.WATCH.map(g=>`<section class="wg" id="w-${g[0]}"><h2>${g[1]}</h2><p>${g[2]}</p><div class="wgr">${g[3].map(wc).join('')}</div></section>`).join('');
$('wj').innerHTML=window.WATCH.map(g=>`<button data-w="${g[0]}">${g[0]==='nations'?'Noahides and leaving':g[0]==='answers'?'Answers':g[0]==='stories'?'Stories':g[0]==='more'?'Favorites':'Debates'}</button>`).join('');
$('wj').onclick=e=>{const b=e.target.closest('button');if(b)$('w-'+b.dataset.w).scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})};

/* start here: one path for each kind of visitor */
const PT=window.PATHS,pc=p=>`<a class="pt" href="#p-${p[0]}" style="--bg:url(pic/${p[3]}.webp)"><b>${p[1]}</b><span>${p[2]}</span></a>`;
$('st').innerHTML=PT.map(pc).join('');
const walk=p=>{$('ph').style.setProperty('--bg',`url(pic/${p[3]}.webp)`);$('pht').textContent=p[4];$('phl').textContent=p[5];
$('phs').innerHTML=p[6].map(([t,l,k,x])=>`<li><div class="sth"><h2>${t}</h2>${l?`<p>${l}</p>`:''}</div>${k==='v'?`<div class="wgr n${x.length}">${x.map(i=>wc(WV[i])).join('')}</div>`:k==='r'?`<ul class="qas">${x.map(s=>`<li><a href="#a-${s}"><b>${P[s].t}</b><span>${P[s].d}</span></a></li>`).join('')}</ul>`:`<div class="chips">${x.map(g=>`<button data-short="${g}">${g}</button>`).join('')}</div>`}</li>`).join('');
$('pho').innerHTML=PT.filter(q=>q!==p).map(pc).join('')};
$('phs').onclick=e=>{const b=e.target.closest('[data-short]');if(!b)return;topic=b.dataset.short;first=0;reel.style.minHeight='';drawS();location.hash='shorts'};
$('cf').onsubmit=e=>{e.preventDefault();$('cf').reset();say('This would go to his mailbox. In this sandbox nothing was sent or saved.')};

/* doors */
const DP=['home','','leaving','noahide'];
$('dg').innerHTML=window.DOORS.map((d,i)=>`<div class="dr"><button aria-expanded="false" aria-controls="d${i}"><b>${d[0]}</b><span>${d[1]}</span><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><path d="M17 4v26M4 17h26" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></button><ul id="d${i}" hidden>${d[2].map(x=>`<li><a class="ln" ${at(x[0])}><b>${x[1]}</b><span>${x[2]}</span></a></li>`).join('')}${DP[i]?`<li><a class="ln go" href="#p-${DP[i]}"><b>See the whole path, step by step</b></a></li>`:''}</ul></div>`).join('');
$('dg').onclick=e=>{const b=e.target.closest('.dr>button');if(!b)return;const o=b.parentElement,n=!o.classList.contains('on');D.querySelectorAll('.dr').forEach(r=>{const on=r===o&&n;r.classList.toggle('on',on);r.firstElementChild.setAttribute('aria-expanded',on);r.lastElementChild.hidden=!on})};

/* library: every shelf of his current site, one search */
const B=window.LIB,K=Object.keys(B);
{const has=new Set([...B.Articles,...B.FAQ].map(a=>a[2])),F=B.FAQ,end=F.pop();B.Articles.concat(F).forEach(a=>{const p=P[(a[2]||'').slice(1,-1)];if(p)a[3]=(a[3]||'')+' '+p.t+' '+p.g+' '+(p.v||'')});window.PAGES.forEach(p=>{if(!has.has('/'+p.s+'/'))F.push([p.t,p.g,'/'+p.s+'/',(p.v||'')])});F.push(end)}let tab='Questions',full=false;
const heb=t=>/[\u0590-\u05ff]/.test(t)?' lang="he" dir="rtl"':'';
let ql=null;
const near=t=>{const w=[...new Set(ASK.words(t).map(ASK.base).filter(x=>x.length>1&&!ASK.STOP.has(x)))];if(!w.length)return[];
return K.flatMap(k=>B[k].map(a=>{const h=ASK.words(a.join(' ').replace(/\/|-/g,' ')).map(ASK.base);return[a,k,w.filter(x=>h.includes(x)).length]})).filter(x=>x[2]>=Math.min(2,w.length)||(w.length===1&&x[2])).sort((x,y)=>y[2]-x[2])};
const lib=()=>{const L=ql||B[tab].map(a=>[a,tab]),n=full?L.length:10;
$('tabs').innerHTML=K.map(k=>`<button aria-pressed="${!ql&&k===tab}"${heb(k)}>${k}</button>`).join('');
$('hits').innerHTML=L.slice(0,n).map(([a,k])=>`<li><a class="ln" ${at(a[2])}><b${heb(a[0])}>${a[0]}</b><span>${ql?k+'. ':''}${a[1]}</span></a></li>`).join('');
$('all').hidden=L.length<=n;$('all').textContent=`Show all ${L.length}`};
const pick=k=>{tab=k;full=false;ql=null;lib()};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)pick(b.textContent)};$('all').onclick=()=>{full=true;lib()};lib();

/* the question box: finds his answer in answers.js. Typed words are never put on the page, saved or sent. */
const AN=window.ANSWERS,ans=$('ans'),TRY=['Is Isaiah 53 about Jesus?','Is the Trinity in the Bible?','Why don’t Jews believe in Jesus?'];
$('try').innerHTML=TRY.map(t=>`<button type="button">${t}</button>`).join('');
const link=(x,i)=>`<a class="btn${i?' ghost':''}" ${at(x[0])}>${x[1]}</a>`;
const also=(m,h)=>m.length?`<div class="also"><h4>${h}</h4><div class="chips">${m.map(i=>`<button type="button" data-i="${i}">${AN[i].q}</button>`).join('')}</div></div>`:'';
const full1=(a,m)=>`<article class="an${a.s?' has':''}"><div><em>${a.w?'He answers this one himself':'Rabbi Singer’s answer, in short'}</em><h3>${a.q}</h3>${a.a.map((p,i)=>`<p${i?'':' class="ld"'}>${p}</p>`).join('')}${a.v?`<p class="vs"><b>Look it up:</b> ${a.v}</p>`:''}<div class="row">${a.r.map(link).join('')}</div></div>${a.s?`<div class="s" data-f="${a.s}"><button class="fr" type="button" aria-label="Hear him answer: ${a.q}"><img src="media/${a.s}.jpg" alt="" width="720" height="1280">${PB}</button></div>`:''}</article>`;
/* a short that answers the typed words: its question, what it says and the verse come from shortsq.js */
const SQ=window.SHORTQ,NF=Object.fromEntries(window.NEWS.map(n=>[n.f,n]));
const shot=(f,l)=>`<div class="s" data-f="${f}"><button class="fr" type="button" aria-label="${l}: ${NF[f].t}"><img src="media/${f}.jpg" alt="" width="720" height="1280">${PB}</button>`;
const secs=l=>{const[m,s]=l.split(':').map(Number);return m?`${m} minute${m>1?'s':''}${s?` and ${s} seconds`:''}`:s+' seconds'};
const lead1=x=>`<article class="an has"><div><em>He answers this one in a short</em><h3>${x.q}</h3><p class="ld">${SQ[x.f].h}.</p>${SQ[x.f].v?`<p class="vs"><b>Look it up:</b> ${SQ[x.f].v}</p>`:''}<p class="vs">Press the picture to hear him. It takes ${secs(NF[x.f].l)}.</p></div>${shot(x.f,'Hear him answer')}</div></article>`;
const more1=(L,h)=>L&&L.length?`<div class="also"><h4>${h}</h4><div class="mini">${L.map(x=>shot(x.f,'Play')+`<b>${NF[x.f].t}</b><p>${SQ[x.f].h}.</p></div>`).join('')}</div></div>`:'';
const show=(r,typed)=>{hushAll();const a=r.hit===undefined?null:AN[r.hit];
const pa=r.path&&PT.find(q=>q[0]===r.path);
ans.innerHTML=(pa?`<div class="kind road1"><b>${pa[4]}.</b><p>${pa[5]}</p><a class="btn" href="#p-${pa[0]}">Take me there</a></div>`:'')+(r.say?`<div class="kind"><b>${r.say[0]}</b>${r.say.slice(1).map(p=>`<p>${p}</p>`).join('')}</div>`:'')+(r.lead?lead1(r.lead):'')+(a?full1(a):'')+more1(r.sh,r.lead||a?'More shorts on this':'These shorts come close')+also(r.more||[],a||r.lead?'Related questions':'Closest questions')+(a||r.lead||r.kind==='none'?'<p class="fine">Short summaries of what he wrote and said, for him to check. Nothing you type is saved.</p>':'');
ans.hidden=false;full=false;const n=!typed||/crisis|harm|threat|hate/.test(r.kind)?[]:near(a?typed+' '+a.q:typed);ql=n.length?n:null;lib();
ans.focus({preventScroll:true});ans.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})};
const put=i=>show({kind:'answer',hit:i,more:ASK.ask(AN[i].q).more.filter(x=>x!==i),sh:ASK.shorts(AN[i].q).filter(x=>x.f!==AN[i].s&&x.s>=.6).slice(0,3)},AN[i].q);
$('ask').onsubmit=e=>{e.preventDefault();const t=$('q').value;show(ASK.ask(t),t);$('q').blur()};
$('try').onclick=e=>{const b=e.target.closest('button');if(b){$('q').value=b.textContent;put(AN.findIndex(a=>a.q===b.textContent))}};
ans.onclick=e=>{const b=e.target.closest('[data-i]');if(b){$('q').value='';put(+b.dataset.i);return}
const f=e.target.closest('button.fr');if(f)playIn(f)};

/* taps */
const top=D.querySelector('.top'),mn=D.querySelector('.mn'),menu=o=>{top.classList.toggle('open',o);mn.setAttribute('aria-expanded',o)};mn.onclick=()=>menu(!top.classList.contains('open'));
D.addEventListener('click',e=>{if(!e.target.closest('.mn'))menu(false)});
D.addEventListener('click',e=>{const h=e.target.closest('.hear');if(h){const c=h.closest('.clip'),v=c.querySelector('video');if(c.classList.contains('on')){quiet(v);return}
hushAll();if(!v.src)v.src=v.dataset.src;c.classList.add('on');v.currentTime=0;v.muted=false;v.loop=false;v.onended=()=>{quiet(v);if(!calm)v.play().catch(()=>{})};v.play().catch(()=>{});return}
const s=e.target.closest('[data-say]');if(s)say(s.dataset.say);
const t=e.target.closest('[data-tab]');if(t){pick(t.dataset.tab);if(location.hash==='#audio')view();else location.hash='audio'}
const a=e.target.closest('a[href="#audio"]:not([data-tab])');if(a)pick('Free Audio');
const l=e.target.closest('a[href="#library"]');if(l)pick('Articles')});
D.querySelectorAll('[data-f]').forEach(f=>{if(f.tagName==='FORM')f.onsubmit=e=>{e.preventDefault();f.reset();say('This would join his newsletter list. In this sandbox nothing was sent or saved.')}});

/* question page */
$('src').innerHTML=window.SRC.map(s=>`<div class="src"><strong>${s[0]}</strong><p lang="he">${s[1]}</p><p>${s[2]}</p></div>`).join('')+'<p class="note">English: Jewish Publication Society, 1917.</p>';
$('words').innerHTML=window.WORDS;
$('nx').innerHTML=B.Questions.slice(1,5).map(x=>`<li><a ${at(x[2])}><strong>${x[0]}</strong><small>His video for now. In the finished site it gets a page like this one.</small></a></li>`).join('');

/* his answers by topic, and one page for each */
const Q=window.PAGES,TP=['All',...window.TOPICS];let tp='All';
const txt=Object.fromEntries(Q.map(p=>[p.s,ASK.words([p.t,p.g,p.d,p.v||'',...p.b.flat()].join(' ')).map(ASK.base)]));
const drawA=()=>{const w=ASK.words($('af').value).map(ASK.base).filter(x=>x&&!ASK.STOP.has(x)),ph=/\d/.test($('af').value)&&' '+w.join(' ')+' ',hit=p=>ph?(' '+txt[p.s].join(' ')+' ').includes(ph):w.every(x=>txt[p.s].some(y=>y===x||(x.length>3&&y.startsWith(x)))),L=Q.filter(p=>(tp==='All'||p.g===tp)&&hit(p));
$('at').innerHTML=TP.map(t=>`<button data-t="${t}" aria-pressed="${t===tp}">${t} <i>${t==='All'?Q.length:Q.filter(p=>p.g===t).length}</i></button>`).join('');
$('ac').textContent=L.length?L.length+(L.length===1?' page':' pages'):'Nothing with those words. Try one word, or ask the question box on the front page.';
$('al').innerHTML=L.map(p=>`<li><a href="#a-${p.s}"><em>${p.g}</em><b>${p.t}</b><span>${p.d}</span></a></li>`).join('')};
$('at').onclick=e=>{const b=e.target.closest('button');if(b){tp=b.dataset.t;drawA()}};$('af').oninput=()=>{tp='All';drawA()};drawA();
const SH={};window.ANSWERS.forEach(a=>{if(a.s)a.r.forEach(x=>{const k=x[0][0]==='/'&&x[0].slice(1,-1);if(k&&P[k]&&!SH[k])SH[k]=a.s})});
const read=p=>{const k=SH[p.s],m=Q.filter(x=>x.g===p.g&&x!==p),i=Q.filter(x=>x.g===p.g).indexOf(p),R=[...m.slice(i),...m.slice(0,i)].slice(0,4);
$('pt').textContent=p.t;$('pm').textContent=p.g==='His work'?'From his site':`${p.g}. From his ${p.x?'chart':'article'}, ${p.y}.`;
$('pa').innerHTML=`<p class="big">${p.d}</p>${p.x?window.CHARTS[p.x]:''}${p.b.map(x=>`<h2>${x[0]}</h2><p>${x[1]}</p>`).join('')}${p.n?`<p class="nb">${p.n}</p>`:''}${p.v?`<div class="look"><h2>Look it up</h2><ul>${p.v.split('; ').map(v=>`<li>${v}</li>`).join('')}</ul></div>`:''}<div class="row"><a class="btn" href="https://outreachjudaism.org/${p.s}/" target="_blank" rel="noopener">Read his full page</a></div><p class="note">A short version in plain words, for Rabbi Singer to check.</p>`;
$('ps').innerHTML=`${k?`<h2>Hear him say it</h2><div class="s" data-f="${k}"><button class="fr" type="button" aria-label="Play his short"><img src="media/${k}.jpg" alt="" width="720" height="1280">${PB}</button></div>`:''}<h2>${R.length?'Read next':'More answers'}</h2><ul class="pub">${R.map(x=>`<li><a href="#a-${x.s}">${x.t}</a></li>`).join('')}<li><a href="#answers">All his answers</a></li></ul>`};
$('ps').onclick=e=>{const f=e.target.closest('button.fr');if(f)playIn(f)};

/* gift page: sample amounts, nothing connected */
const GA=[18,36,100,180],usd=n=>'$'+(n%1?n.toFixed(2):n.toLocaleString('en-US'));
let gm=36,gw=0;const drawG=()=>{for(const i of['gta','ga'])$(i).innerHTML=GA.map(n=>`<button type="button" data-n="${n}" aria-pressed="${n===gm&&!oth()}">$${n}</button>`).join('');
$('gtb').textContent=gm?`Donate ${usd(gm)}`:'Donate';[...$('gf').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===gw));$('gb').textContent=gm?`Give ${usd(gm)}${gw?' every month':''}`:'Give'};
/* any other amount: the two boxes, on the side tab and on the page, stay the same */
const oth=()=>!!$('gao').value;const pickG=n=>{gm=n;$('gao').value=$('gtao').value='';drawG()};
for(const i of['gao','gtao'])$(i).oninput=e=>{const v=e.target.value.replace(/[^\d.]/g,'').replace(/(\.\d{0,2}).*/,'$1').slice(0,9);$('gao').value=$('gtao').value=v;gm=v?Math.round(parseFloat(v)*100)/100||0:0;drawG()};
$('ga').onclick=e=>{const b=e.target.closest('button');if(b){pickG(+b.dataset.n);$('ga').querySelector(`[data-n="${gm}"]`).focus()}};$('gf').onclick=e=>{const b=e.target.closest('button');if(b){gw=[...$('gf').children].indexOf(b);drawG()}};$('gb').onclick=()=>say(!gm?'Pick an amount first, or type one.':'This will open his secure donation form once it is connected. Nothing was charged.');drawG();
/* the Donate tab on the side: it opens only when it is clicked */
const gt=(on,back)=>{$('gtp').hidden=!on;$('gto').setAttribute('aria-expanded',on);$('gt').classList.toggle('on',on);if(on)$('gtx').focus({preventScroll:true});else if(back)$('gto').focus({preventScroll:true})};
$('gto').onclick=()=>gt($('gtp').hidden);$('gtx').onclick=()=>gt(false,true);$('gtb').onclick=()=>gt(false);
$('gta').onclick=e=>{const b=e.target.closest('button');if(b){pickG(+b.dataset.n);$('gta').querySelector(`[data-n="${gm}"]`).focus()}};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('gtp').hidden)gt(false,true)});
D.addEventListener('pointerdown',e=>{if(!$('gtp').hidden&&!$('gt').contains(e.target))gt(false)});

/* the shop: one product at a time. Pick the product on top, then its design, color and size */
{const DS=window.SHOP.flatMap(g=>g[2]),find=k=>DS.find(d=>d.k===k),fits=p=>DS.filter(d=>(p==='hat')===!!d.only);
let p='tee',k='av',c=CF('tee','navy'),z='',al=false,vw='';const ST={};
const open1={tee:'av',hoodie:'shema',sweat:'al',mug:'moshia',travel:'lo',bottle:'ani',tote:'moshia',phone:'av',notebook:'shuva',hat:'logo'};
const chips=()=>Object.keys(GOODS).map(g=>`<button type="button" data-p="${g}" aria-pressed="${g===p}"><span>${DRAW(find(open1[g]),g,CF(g,find(open1[g]).c))}</span>${GOODS[g]}</button>`).join('');
const groups=()=>window.SHOP.map(g=>[g[0],g[2].filter(d=>(p==='hat')===!!d.only)]).filter(g=>g[1].length).map(g=>`<h3>${g[0]}</h3>${g[1].map(d=>`<button type="button" data-k="${d.k}" aria-pressed="${d.k===k}">${d.t}</button>`).join('')}`).join('');
/* twelve colors first, and all of them on a press. Each one shows the product in that color */
const dot=x=>`<button type="button" data-c="${x}" aria-pressed="${x===c}" aria-label="${COLORS[x][3]}" title="${COLORS[x][3]}">${BARE(p,x)}</button>`,row=l=>`<div class="cl">${l.map(dot).join('')}</div>`;
const dots=()=>{const L=HAS[p],few=L.length>14&&!al;if(few){const f=L.slice(0,12);if(!f.includes(c))f[11]=c;return row(f)+`<button type="button" class="spa" data-all="1">Show all ${L.length} colors</button>`}
const b=L.filter(x=>COLORS[x][4]);return(b.length?`<h3>100% cotton</h3>${row(L.filter(x=>!COLORS[x][4]))}<h3>Cotton blends</h3>${row(b)}`:row(L))+(L.length>14?'<button type="button" class="spa" data-all="0">Show fewer colors</button>':'')};
const paint=()=>{const d=find(k),n=fits(p),sz=SIZES[p];
const VW=VIEWS(p);if(!VW.includes(vw))vw=VW[0];$('spm').innerHTML=`<div class="spb">${DRAW(d,p,c,vw)}</div>${VW.length>1?`<div class="spv" role="group" aria-label="Front or back">${VW.map(x=>`<button type="button" data-v="${x}" aria-pressed="${x===vw}">${DRAW(d,p,c,x)}<span>${x==='F'?'Front':'Back'}</span></button>`).join('')}</div>`:''}<p class="spk">Mock-up: our design on the printer’s own photo.</p>`;$('spt').textContent=GOODS[p];$('spp').innerHTML=PRICE[p]?`<b>$${PRICE[p]}</b> plus shipping`:'Price to come';
$('spw').innerHTML=`<b>${d.t}</b><span>${d.w} <a href="#${d.l}">Where it comes from</a></span>`;
$('spd').firstChild.textContent=d.t;$('spl').innerHTML=groups();$('spg').hidden=n.length<2;
$('spcn').textContent=COLORS[c][3];$('spm2').textContent=CLOTH(p,c);$('spc').innerHTML=dots();
$('sps').hidden=!sz;if(sz){$('spsl').textContent=p==='phone'?'Phone':'Size';$('spsn').textContent=z?z:'Pick one';$('spz').innerHTML=p==='phone'?`<select aria-label="Phone"><option value="">Pick your phone</option>${sz.map(x=>`<option${x===z?' selected':''}>${x}</option>`).join('')}</select>`:sz.map(x=>`<button type="button" data-z="${x}" aria-pressed="${x===z}">${x}</button>`).join('')}
$('spo').textContent=sz&&sz.length>1&&!z?(p==='phone'?'Pick your phone':'Pick a size'):'Order';
};
const keep=()=>{ST[p]=[k,c,z]};
const go=q=>{keep();p=q;vw='';const d=find(open1[p]);[k,c,z]=ST[p]||[d.k,CF(p,d.c),SIZES[p]&&SIZES[p].length===1?SIZES[p][0]:''];if(!ST[p]&&p!=='hat'&&ST._k)k=ST._k;paint();[...$('spn').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===p))};
$('sh').innerHTML=`<div class="spn" id="spn" role="group" aria-label="Products">${chips()}</div><div class="sp1"><div class="mk" id="spm"></div><div class="spi"><h2 id="spt" aria-live="polite"></h2><p class="spp" id="spp"></p><p class="spm2" id="spm2"></p><div class="spf" id="spg"><b id="spdl">Design</b><button type="button" id="spd" aria-expanded="false" aria-controls="spl"><span></span><i aria-hidden="true"></i></button><div id="spl" role="group" aria-labelledby="spdl" hidden></div></div><p class="spw" id="spw"></p><div class="spf"><p><b>Color</b> <span id="spcn"></span></p><div id="spc" role="group" aria-label="Color"></div></div><div class="spf" id="sps"><p><b id="spsl"></b> <span id="spsn"></span></p><div class="spz" id="spz" role="group" aria-label="Size"></div></div><button class="btn wide" id="spo" type="button"></button></div></div>`;
const list=on=>{$('spl').hidden=!on;$('spd').setAttribute('aria-expanded',on);if(on){const s=$('spl').querySelector('[aria-pressed=true]');if(s){$('spl').scrollTop=Math.max(0,s.offsetTop-90);s.focus({preventScroll:true})}}};
D.addEventListener('pointerdown',e=>{if(!$('spl').hidden&&!$('spg').contains(e.target))list(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('spl').hidden){list(false);$('spd').focus()}});
const back=(q,f)=>{const s=document.activeElement;f();const n=$('sh').querySelector(q);if(n)n.focus({preventScroll:true})};
$('sh').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const D1=b.dataset;
if(b.id==='spd')list($('spl').hidden);else if(D1.k){k=D1.k;if(p!=='hat')ST._k=k;list(false);paint();$('spd').focus({preventScroll:true})}
else if(D1.all){al=D1.all==='1';paint();const n=$('spc').querySelector(al?'[aria-pressed=true]':'.spa');n.focus({preventScroll:al});if(!al)n.scrollIntoView({block:'center'})}else if(D1.p){list(false);al=false;go(D1.p)}else if(D1.c)back(`#spc [data-c="${D1.c}"]`,()=>{c=D1.c;paint()});else if(D1.v)back(`#spm [data-v="${D1.v}"]`,()=>{vw=D1.v;paint()});else if(D1.z)back(`#spz [data-z="${D1.z}"]`,()=>{z=D1.z;paint()});
else if(b.id==='spo'){if(SIZES[p]&&!z){say(p==='phone'?'Pick your phone first.':'Pick a size first.');const f=$('spz').querySelector('button,select');if(f)f.focus()}else say(`Your pick: ${GOODS[p]}, ${COLORS[c][3].toLowerCase()}${z?', '+z:''}. Ordering gets connected later. Nothing was ordered.`)}});
$('sh').addEventListener('change',e=>{if(e.target.closest('#spz')){z=e.target.value;back('#spz select',paint)}});
paint()}

/* views */
const VS=['home','answers','page','watch','path','contact','books','give','shop','question','mission'],TT=D.title;
const view=()=>{shut();const h=decodeURIComponent(location.hash.slice(1)),pg=h.slice(0,2)==='a-'&&P[h.slice(2)],pt=h.slice(0,2)==='p-'&&PT.find(p=>p[0]===h.slice(2)),v=pg?'page':pt?'path':VS.includes(h)&&h!=='page'&&h!=='path'?h:'home';
if(pg)read(pg);if(pt)walk(pt);
VS.forEach(k=>$('v-'+k).hidden=k!==v);$('gt').hidden=v==='give';
D.title=pg?pg.t+' | '+TT:pt?pt[1]+' | '+TT:TT;
D.querySelectorAll('.bar a,.top nav a').forEach(a=>a.dataset.v&&(a.dataset.v===v||(v==='page'&&a.dataset.v==='answers'))?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
if(v!=='question')$('fv').pause();if(v!=='home')hushAll();
const t=v==='home'&&h&&h!=='home'&&$(h);if(t)t.scrollIntoView();else scrollTo({top:0,behavior:'instant'});tick()};
addEventListener('hashchange',view);

/* layers follow the scroll and the mouse */
const sc=[...D.querySelectorAll('[data-s]')].map(el=>({el,h:el.dataset.s==='in',p:null}));
let raf=0,mx=0,tx=0;
const tick=()=>{if(!raf)raf=requestAnimationFrame(run)};
const run=()=>{raf=0;let more=false;const H=innerHeight;
sc.forEach(s=>{const r=s.el.getBoundingClientRect();if(!r.height||r.bottom<-H*.3||r.top>H*1.3)return;
let t=s.h?-r.top/Math.max(1,r.height-H):(H-r.top)/(H+r.height);t=Math.max(0,Math.min(1,t));if(calm)t=s.h?0:.5;
s.p=s.p===null||calm?t:s.p+(t-s.p)*.15;if(Math.abs(t-s.p)>.0005)more=true;s.el.style.setProperty('--p',s.p.toFixed(4))});
mx+=(tx-mx)*.07;if(Math.abs(tx-mx)>.002)more=true;R.style.setProperty('--mx',mx.toFixed(3));if(more)tick()};
addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);
if(!calm)addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){tx=e.clientX/innerWidth*2-1;tick()}},{passive:true});

/* Rabbi Singer at his desk: real footage, picture on top and its outline below, joined here so the room can move behind him */
{const cv=$('cv'),gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true}),bt=$('talk'),TALK=$('home').dataset.talk;
const mk=u=>{const v=D.createElement('video');if(/^https?:/.test(u))v.crossOrigin='anonymous';v.playsInline=true;v.setAttribute('playsinline','');v.src=u;return v};
let v=null,tk=null,cur=null,on=true,busy=false,last=-1,lv=null,shown=false,dead=!gl;
if(!calm&&gl){v=cur=mk('media/him.mp4');v.muted=v.defaultMuted=v.loop=true;v.setAttribute('muted','')}
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 u;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(u.x,u.y*.5*.998)).rgb;float m=texture2D(t,vec2(u.x,.5+.001+u.y*.5*.997)).r;m=smoothstep(.18,.95,m);gl_FragColor=vec4(c*m,m);}'));
gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,...x))}
const see=y=>{shown=y;cv.hidden=!y;$('still').style.visibility=y?'hidden':''};
const draw=()=>{busy=false;if(!on||dead||!cur)return;if(cur.readyState>=2&&(cur!==lv||cur.currentTime!==last)){last=cur.currentTime;lv=cur;try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,cur);gl.drawArrays(gl.TRIANGLES,0,3);if(!shown)see(true)}catch(e){dead=true;see(false);return}}loop()};
const loop=()=>{if(!busy){busy=true;requestAnimationFrame(draw)}};
/* "Watch him answer": the same footage from its start, with his own voice, in the same place. It stops at the end, at a second press, or when the visitor moves on */
stopTalk=()=>{if(!bt.classList.contains('on'))return;bt.classList.remove('on');tk.pause();cur=v;if(v){if(on)v.play().catch(()=>{})}else see(false);loop()};
bt.onclick=()=>{if(bt.classList.contains('on')){stopTalk();return}hushAll();if(!tk){tk=mk(TALK);tk.onended=()=>stopTalk();tk.onplaying=()=>{if(!bt.classList.contains('on'))return;cur=tk;if(v)v.pause();loop()}}
bt.classList.add('on');try{tk.currentTime=0}catch(e){}tk.play().catch(()=>{if(tk.error||tk.paused){stopTalk();say('The sound could not start. Please press it once more.')}});if(D.querySelector('.hero').getBoundingClientRect().top<-innerHeight*.3)scrollTo({top:0,behavior:'smooth'})};
new IntersectionObserver(e=>{on=e[e.length-1].isIntersecting;if(on){if(v&&cur===v)v.play().catch(()=>{});loop()}else{stopTalk();if(v)v.pause()}}).observe($('home'));
['touchstart','pointerdown'].forEach(n=>D.addEventListener(n,()=>{if(v&&cur===v&&v.paused&&on)v.play().catch(()=>{})},{once:true,passive:true}));
cv.addEventListener('webglcontextlost',()=>{dead=true;see(false)});window.HIM={get cur(){return cur},get tk(){return tk}}}
view();
}
/* Instagram and TikTok: no account is linked until Rabbi Singer confirms which ones are his */
document.querySelectorAll('[data-soon]').forEach(b=>b.onclick=()=>{const t=document.getElementById('toast');t.textContent=`This will open his ${b.dataset.soon} once Rabbi Singer confirms the account.`;t.hidden=false;clearTimeout(b._t);b._t=setTimeout(()=>{t.hidden=true},6000)});
