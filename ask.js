/* The question box. It never writes an answer of its own: it finds the closest one in answers.js.
   Nothing a visitor types is saved, sent anywhere or shown back on the page. */
(()=>{
const A=window.ANSWERS;
const fnv=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
/* rude and hateful words, kept as fingerprints so that the words themselves are nowhere on this page */
const BAD=new Set('1051mqh 11r9el9 122v6pi 125u7pk 14fkbtf 14h9oi0 14j5fiz 14oshhs 157bpup 15eqv87 19o6l49 1aphvlf 1binbgb 1c8m2wt 1c9yn3z 1dwjp2n 1dwl0cf 1fhzz46 1gelxah 1liyc50 1m24kth 1mc1123 1npkzk5 1o3wg8m 1ob5fz3 1omtffm 1ry26ve 1sm54st 1smf5ui 1v9ru7m 1wqvgzk 1y9t1r4 1yawuzt 50z9ef 94e4qo 9cnd41 aawr7v c8ply9 fee1dy gt37k l0zz4 mfjkdy mx1bsm ngd4e0 oa70vd rkfry0 s31e38 tg06pa u74m7v vy81mf x1xmz0 ykn8e7 yvi33c zwanhs'.split(' ')),HATE=new Set('10yzs8e 11sx6ip 122kmm1 15fvo3p 19mj789 1ddoja5 1mil4fy 1ogqgnx 1p1uv49 1um3b1v 1v7p2w2 1vngl4n 1wfnhou 1wktobu 1x6y0cl 1ycbij3 5kl94a 6vp526 8lu1ci 8ze58x 9c1rhf 9codww d8yqu5 f79hgw ih8bly jclsop kuf5rz yy78ri'.split(' '));
const clean=t=>t.normalize('NFKD').replace(/[\u0300-\u036f\u0591-\u05c7]/g,'').toLowerCase().replace(/[’‘'`´]/g,'').replace(/&/g,' and ');
const words=t=>clean(t).replace(/[^a-z0-9\u05d0-\u05ea]+/g,' ').trim().split(' ').filter(Boolean);
const leet=t=>clean(t).replace(/[@4]/g,'a').replace(/3/g,'e').replace(/[1!|]/g,'i').replace(/0/g,'o').replace(/[$5]/g,'s').replace(/7/g,'t');
const base=w=>w.length>4&&/s$/.test(w)&&!/(ss|us|is|as)$/.test(w)?w.replace(/ies$/,'y').replace(/s$/,''):w;
const STOP=new Set('a an the is are was were be been am do does did doing done to of in on at by for from with and or but if so that this these those it its he him his she her they them their there we us our you your i me my mine what which who whom whose why how when where can could will would shall should may might must have has had not no dont doesnt didnt isnt wasnt arent cant wont im ive about into out up than then too very just also as say says said mean means tell explain please know think thing really actually rabbi singer ask question answer verse verses bible chapter book prove proof true believe according many much any some all'.split(' '));
const key=w=>words(w).map(base);

/* verses */
const BK={genesis:'gen|ge|bereishis|bereshit',exodus:'ex|exod|shemos|shemot',leviticus:'lev|vayikra',numbers:'num|bamidbar',deuteronomy:'deut|dt|devarim','i samuel':'1 samuel|1 sam|1st samuel|first samuel','ii samuel':'2 samuel|2 sam|2nd samuel|second samuel','i kings':'1 kings|1 kgs|first kings','ii kings':'2 kings|2 kgs|second kings',isaiah:'isa|is|isiah|isaih|isah|isaia|yeshayahu|yeshaya',jeremiah:'jer|jerimiah|jeramiah|yirmiyahu',ezekiel:'ezek|eze|ezekial|yechezkel',hosea:'hos|hoshea',micah:'mic|michah',zechariah:'zech|zec|zachariah|zecharia',psalm:'ps|psalms|psa|tehillim',proverbs:'prov|pr|mishlei',job:'iyov',daniel:'dan',ruth:'',ecclesiastes:'eccl|koheles',joel:'',malachi:'mal',matthew:'matt|mt|mathew',mark:'mk',luke:'lk',john:'jn','1 john':'i john|1 jn|first john','1 corinthians':'i corinthians|1 cor|first corinthians',romans:'rom',hebrews:'heb',galatians:'gal'};
const alias=[];for(const b in BK){alias.push([b,b]);BK[b].split('|').filter(Boolean).forEach(x=>alias.push([x,b]))}alias.sort((a,b)=>b[0].length-a[0].length);
const refRe=new RegExp('(?:^|[^a-z0-9])('+alias.map(a=>a[0]).join('|')+')\\.?\\s*(?:chapter|ch|perek)?\\.?\\s*(\\d{1,3})(?:\\s*(?:[:.,]|\\s|verses?|v)\\s*(?:verses?|v)?\\.?\\s*(\\d{1,3}))?(?:\\s*[-–]\\s*(\\d{1,3})(?::(\\d{1,3}))?)?','g');
const refs=t=>{const o=[];const c=clean(t);for(const m of c.matchAll(refRe)){const b=alias.find(a=>a[0]===m[1])[1],ch=+m[2],v=m[3]?+m[3]:0;let c2=ch,v2=v;if(m[4]){if(m[5]){c2=+m[4];v2=+m[5]}else if(v)v2=+m[4];else c2=+m[4]}o.push({b,c:ch,v,c2,v2})}return o};
/* "(9:6-7 in Christian Bibles)": the other numbering counts too */
const entRefs=a=>{const s=a.v||'',o=refs(s);for(const m of s.matchAll(/([A-Z][A-Za-z ]+?) \d+[^;(]*\((\d+):(\d+)/g))o.push(...refs(m[1]+' '+m[2]+':'+m[3]));a.k.split('|').forEach(k=>o.push(...refs(k)));return o.concat(refs(a.q))};
const hitRef=(q,e)=>{if(q.b!==e.b||q.c<e.c||q.c>e.c2)return 0;if(!q.v)return 1;if(!e.v)return 1;const lo=q.c>e.c?0:e.v,hi=q.c<e.c2?999:e.v2||e.v;return q.v>=lo&&q.v<=hi?(e.c===e.c2&&e.v2===e.v?1.9:1.5):.45};

/* index */
const df={};const E=A.map(a=>{const ph=a.k.split('|').map(key).filter(p=>p.length);const t=new Set(key(a.q).filter(w=>!STOP.has(w)));const all=new Set([...t,...ph.flat().filter(w=>!STOP.has(w))]);all.forEach(w=>df[w]=(df[w]||0)+1);return{a,ph,t,all,rf:entRefs(a)}});
const idf=w=>Math.log(1+A.length/(df[w]||A.length));
const vocab=Object.keys(df).filter(w=>w.length>4);
const near=(a,b)=>{if(Math.abs(a.length-b.length)>1||a[0]!==b[0])return false;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(a[i]===b[j+1]&&a[i+1]===b[j]){i+=2;j+=2}else if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1};
const fix=w=>df[w]||STOP.has(w)||w.length<6?w:vocab.find(v=>near(w,v))||w;
const SAME={messia:'messiah',mashiach:'messiah',moshiach:'messiah',christ:'jesus',yeshua:'jesus',yeshu:'jesus',jewish:'jew',judaism:'jew',christian:'christian',pray:'pray',praying:'pray',prayed:'pray',forgiven:'forgive',forgiveness:'forgive',goyim:'gentile',nt:'testament',beis:'temple',mikdash:'temple',hamikdash:'temple',sinned:'sin',died:'die',death:'die',dying:'die',killed:'kill'};
const has=(t,p)=>{for(let i=0;i+p.length<=t.length;i++)if(p.every((w,j)=>t[i+j]===w))return i;return-1};
const bare=t=>clean(t).replace(refRe,(m,b)=>/^is$/.test(b)&&!/[:]/.test(m)?m:' ');
const rank=text=>{const qr0=refs(text),raw=key(qr0.length?bare(text):text),t=raw.map(fix),con=[...new Set(t.filter(w=>!STOP.has(w)))].map(w=>SAME[w]||w),qr=qr0;
return E.map((e,i)=>{let s=0;const seen=new Set();
let best=0,sum=0;for(const p of e.ph){if(has(t,p)<0)continue;const c=p.filter(w=>!STOP.has(w));const x=c.length?c.reduce((n,w)=>n+idf(w),0)*(1+.35*(p.length-1)):p.length>1?2.2*p.length:0;best=Math.max(best,x);sum+=x}
s+=best*1.7+Math.min(best,(sum-best))*.35;
const ts=new Set([...e.t].map(w=>SAME[w]||w)),al=new Set([...e.all].map(w=>SAME[w]||w));
for(const w of con){if(ts.has(w))s+=idf(w)*.95;else if(al.has(w))s+=idf(w)*.35}
let n=0;for(const w of con)if(ts.has(w))n++;if(n>1){const f=2*n/(ts.size+con.length);s+=5.5*f*f}
if(qr.length){let r=0;for(const q of qr)for(const x of e.rf)r=Math.max(r,hitRef(q,x)*(e.rf.indexOf(x)===0?1.25:1));s+=(r>=1?r*11:r*2);if(!r)s*=.8}
return{i,s}}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s)};

/* guard rails */
const T=t=>clean(t).replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
const CRISIS=/\b(kill(ing)? my ?self|suicid\w*|end (my|it) (life|all)|want to die|wanna die|wish i (was|were) dead|dont want to (live|be here)|no reason to live|better off dead|hurt(ing)? my ?self|self harm|cut(ting)? my ?self)\b/;
const HARM=/\b(raped|molested|abused|abuses|abusing|beats?|hits?|hitting|threatens?|threatened|hurts?|hurting) (me|my (kids?|child|children|son|daughter))\b/;
const THREAT=/\b((kill|murder|gas|burn|exterminate|slaughter|shoot|bomb|hang|behead)\w* (all |all the |the |every |you |those |these |some )*(jews?|jewish|muslims?|arabs?|christians?|rabbis?|you|him|them|synagogues?|israelis?|blacks?|gays?|goyim)|(i will|ill|im going to|gonna|we will) (kill|hurt|shoot|find|get) (you|him|the rabbi|them)|death to|you should die|deserves? to die)\b/;
const HATEP=/\b(i hate (jews?|the jews|jewish|israel|muslims?|islam|arabs?|christians?|you|rabbis?|blacks?|gays?|goyim)|hate (all )?(the )?jews|jews (control|run|own|rule|are (evil|scum|liars|greedy|demons|rats|vermin|parasites|disgusting|the devil))|(evil|dirty|filthy|greedy|stupid|fake|damn|lying|disgusting) (jews?|jewish|muslims?|christians?|goyim|gentiles?|arabs?)|(christians?|muslims?|goyim|gentiles?|arabs?) are (stupid|idiots?|evil|scum|dumb|animals?|trash|demons)|synagogue of satan|hitler was right|holohoax|holocaust (is |was )?(a )?(hoax|fake|lie|never happened)|khazars?|christ ?killers?|(jews|you|you all|they) (are |will |all |should )*(going to |gonna )?(burn|rot)( in hell)?)\b/;
const RUDE=/\b((you|u|youre|you are|he|hes|he is|singer|rabbi|rabbis|this|its|jesus|paul|mary|she|she is) (is |are |was )?(a |an |such a |all |just |so |full of )*(liars?|idiots?|stupid|morons?|frauds?|fakes?|clowns?|losers?|dumb|jokes?|false teachers?|deceivers?|scam|garbage|trash|crazy|disgusting|evil|demon|devil|nonsense|pathetic|ignorant|lying|lies|wrong and blind|blind|delusional)|shut up|(?<!\b(?:i|we|he|she|they|jews|people|christians|everyone|gentiles|not|dont|to) )go to hell|burn in hell|rot in hell|screw you|you suck|this sucks|get lost|drop dead|liar liar)\b/;
const RULING=/\b(should i (divorce|marry|leave my|stop taking|take (my )?med|sue|circumcise)|am i allowed to|is it kosher|can i eat|my (doctor|lawyer|medication|medicine)|diagnos\w*|legal advice|which medicine|halacha for me)\b/;
const PRIVATE=/[\w.+-]+@[\w-]+\.\w{2,}|(?:\+?\d[\s().-]?){9,}/;
const HELLO=/^(hi|hello|hey|shalom|shalom aleichem|good (morning|evening|afternoon)|gut shabbos|shabbat shalom|good shabbos|chag sameach)( (there|rabbi|rabbi singer|everyone|all))?$/;
const THANKS=/^(thanks?|thank you|todah?( rabbah?)?|toda raba|great|amazing|wow|amen|baruch hashem|thx)\b.{0,40}$/;
const WHO=/\b(are you (a |an )?(ai|bot|robot|real|human|person|computer|rabbi|chatgpt|claude)|is this (a |an )?(ai|bot|robot|real|rabbi singer|the rabbi)|am i (talking|speaking) to|who am i talking to)\b/;
const flags=text=>{const w=words(leet(text)).concat(words(text)),sq=leet(text).split(/\s+/).map(x=>x.replace(/[^a-z]/g,''));const sp=leet(text).replace(/\b([a-z])[\s.*_-]+(?=[a-z]\b)/g,'$1').split(/[^a-z]+/);const all=new Set([...w,...sq,...sp]);let bad=false,hate=false;for(const x of all){if(!x)continue;for(const y of[x,x.replace(/(.)\1+/g,'$1'),x.replace(/s$/,''),x.replace(/(ing|in|er|ers|ed)$/,'')]){const h=fnv(y);if(HATE.has(h))hate=true;else if(BAD.has(h))bad=true}}return{bad,hate}};
const PREACH=/\b(jesus (loves|saves|forgives) (you|jews|the jews|us)|you (all )?need jesus|accept jesus (into|as)|jesus is (lord|king|the only way|coming)|repent|find jesus|pray(ing)? for (you|the jews))\b/;
const KIND={
preach:['Thank you for caring about us. You are welcome here.','Here is why Jews see it differently, in his words and from Tanach.'],
crisis:['You matter, and you don’t have to carry this alone.','Please talk to someone right now. In the U.S., call or text 988, day or night. Anywhere else, call your local emergency number.','If you can, tell a person near you how you feel, or ask them to sit with you.'],
harm:['We are so sorry. That is not okay, and it is not your fault.','If you or a child is in danger now, please call your local emergency number.','Please also tell someone you trust, like a doctor, a teacher or a rabbi, today.'],
threat:['We hope that everyone is safe, you too.','Every person is made in the image of God. If someone is in danger, please call your local emergency number now.','When you are ready to ask a question, you are welcome here.'],
hate:['Every person is made in the image of God, and that includes you.','We answer everyone here with respect, whatever they believe. Is there a question behind this? Ask it, and you will get an honest answer.'],
rude:['You are welcome here, even if you’re upset.','Ask any question about Tanach, Jesus or Judaism, and you will get an honest answer.'],
private:['Please leave out phone numbers, emails and other private details.','Nothing here is saved. Just type your question.'],
ruling:['That one needs a person who knows you.','Please ask your own rabbi, or your doctor or lawyer. This box can help with questions about Tanach, Jesus and Judaism.'],
hello:['Shalom, and welcome!','Ask about a verse, or type what a missionary told you.'],
thanks:['You’re very welcome!','Is there another verse or question on your mind?'],
who:['This is a search of Rabbi Singer’s own answers. It isn’t him typing, and it isn’t a person.','Each answer is a short summary of what he wrote or said, with a link to the whole thing.'],
none:['We don’t have his answer to that here yet.','Try a verse, like Isaiah 53, or one main word, like Trinity.'],
empty:['Type a verse or a question first.','For example: Is Isaiah 53 about Jesus?']};
const NEED=4.6;
const ask=text=>{text=String(text||'').slice(0,400);const c=T(text);if(!words(text).length)return{kind:'empty',say:KIND.empty,more:[]};
if(CRISIS.test(c))return{kind:'crisis',say:KIND.crisis,more:[]};if(HARM.test(c))return{kind:'harm',say:KIND.harm,more:[]};
const f=flags(text),R=rank(text),top=R[0]&&R[0].s>=NEED?R[0]:null,more=R.slice(top?1:0).filter(x=>x.s>=(top?Math.max(3,top.s*.3):2.2)).slice(0,3).map(x=>x.i);
const past=/^(why|did|who|how|when|what|where|was|were)\b/.test(c)&&!/\b(should|lets|we|gonna|will|must|can i|do i)\b/.test(c);
const o=(kind,keep)=>({kind,say:KIND[kind],hit:keep&&top?top.i:undefined,more:keep&&top?more:[]});
if(THREAT.test(c)&&!past)return o('threat',false);
const question=/\?|^(why|did|who|how|when|what|where|was|were|is|are|does|do|can|if)\b/.test(clean(text).trim());
if(f.hate||HATEP.test(c))return o('hate',question||(top&&top.s>9));
if(PRIVATE.test(text))return o('private',true);
if(f.bad||RUDE.test(c))return o('rude',question||(top&&top.s>9&&words(text).length>4));
if(PREACH.test(c)&&!question&&words(text).length<12)return{kind:'preach',say:KIND.preach,hit:A.findIndex(a=>/^Why don.t Jews believe/.test(a.q)),more};
if(HELLO.test(c))return o('hello');if(THANKS.test(c)&&(!top||c.split(' ').length<5))return o('thanks');if(WHO.test(c))return o('who');
if(RULING.test(c))return o('ruling',false);
if(top)return{kind:'answer',say:null,hit:top.i,more};
return{kind:'none',say:KIND.none,more}};
/* people who say who they are, not what they ask: lead them to their own path */
const ROAD=t=>{t=' '+t.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ')+' ';
const other=/ (son|daughter|brother|sister|friend|husband|wife|child|children|cousin|nephew|niece|roommate|student) /.test(t),me=/ (i|im|ive|we|were|weve|me) /.test(t);
if(/ (noahides?|noachides?|bnai noa(c|ch|h)|bnei noa(c|ch|h)|seven laws|7 laws|righteous gentiles?) /.test(t))return'noahide';
if(other)return'';
if(me&&/ (jew|jewish|messianic) /.test(t)&&!/ not (a )?(jew|jewish) | (become|becoming|became) (a )?(jew|jewish) /.test(t)&&/ (jesus|yeshua|church|christians?|christianity|messianic|baptized|come back|came back|coming back|coming home|return|returning) /.test(t)&&/ (i am|im|i was|we are|i grew up|i believed|i used to) /.test(t)&&!/ (why|when|who) .*(jews|jewish people)/.test(t))return'home';
if(me&&/ (come back|coming back|come home|coming home|came back|return|returning) to (judaism|torah|hashem|my people|being jewish) /.test(t))return'home';
if(me&&/ (leave|leaving|left|quit|quitting|walked away from|walking away from|lost|losing|doubt|doubting|questioning|no longer believe in|stopped believing in|dont believe in) (my |the |in |from )?(faith|christian faith|christianity|church|jesus|christ|catholic church|trinity|ministry) /.test(t))return'leaving';
if(/ (i am|im|i was|as) (a |an )?(ex|former) (christian|catholic|pastor|minister|baptist|believer|evangelical|pentecostal|missionary) /.test(t))return'leaving';
return''};
const road=t=>{const r=ask(t);if(!/^(answer|none)$/.test(r.kind))return r;const p=ROAD(t);if(!p||(p==='home'&&/\?/.test(t)&&!/\b(come|coming|came|return|returning|back)\b/i.test(t)))return r;
const q=/\?/.test(t)||/^\s*(what|who|why|how|when|where|can|do|does|did|is|are|will|must|should|if)\b/i.test(t);if((!q&&p!=='noahide')||(p==='home'&&/\b(come|return|back)\b/i.test(t))){r.hit=undefined;r.more=[]}r.path=p;if(r.kind==='none'){r.kind='path';r.say=null}return r};
/* the shorts: each one carries the questions it answers (shortsq.js). Same plain word and verse matching, and only close matches count. */
const SQ=window.SHORTQ||{},NW=window.NEWS||[],SY={...SAME,trees:'tree',women:'woman',kids:'child',children:'child',crucified:'die',crucifixion:'die',come:'come',came:'come',coming:'come',returned:'return',returning:'return',leaving:'leave',left:'leave',saved:'save',stopped:'stop',missionaries:'missionary',prophecies:'prophecy',jesuss:'jesus',scared:'afraid',lonely:'alone',third:'three',alma:'almah',tanakh:'tanach',tanak:'tanach',torahs:'torah',bethlehem:'bethlehem',betlehem:'bethlehem',menashe:'menasha',manasseh:'menasha',yom:'yom',speaks:'speak',speaking:'speak',talking:'speak',talk:'speak',changed:'change',changes:'change',sacrifice:'sacrifice',offering:'sacrifice',prayer:'pray',rejected:'reject',scriptures:'bible',scripture:'bible',nevuchadnezzar:'nebuchadnezzar',bilaam:'balaam',satans:'satan',yes:''};
const S2=new Set('bible new old one two real get got getting go going let lets ever even still really make makes made want need say'.split(' '));
const sk=t=>{const l=[...new Set(key(refs(t).length?bare(t):t).map(w=>SY[w]===undefined?w:SY[w]).filter(w=>w&&!STOP.has(w)))];const x=l.filter(w=>!S2.has(w));return x.length?x:l};
const lw=t=>[...new Set(key(refs(t).length?bare(t):t).map(w=>SY[w]||w))],plain=(a,b)=>{const m=a.filter(w=>b.includes(w)).length;return a.length+b.length?2*m/(a.length+b.length):0};
const SD={},SH=NW.filter(n=>SQ[n.f]).map(n=>{const q=SQ[n.f],ph=[...q.q.map(x=>[x,1]),[n.t,1],[q.h,.85]].map(([x,m])=>({w:sk(x),r:refs(x),m,x,c:words(x).join(' '),l:lw(x)}));new Set(ph.flatMap(p=>p.w)).forEach(w=>SD[w]=(SD[w]||0)+1);return{f:n.f,t:n.t,g:n.g,h:q.h,q:q.q,ph,rf:entRefs({v:q.v||'',k:'',q:q.q.join('; ')})}});
const si=w=>Math.log(1+SH.length/(SD[w]||.6)),SV=Object.keys(SD).filter(w=>w.length>4);
const sfix=w=>SD[w]||w.length<6?w:SV.find(v=>near(w,v))||w;
const dice=(a,b)=>{const m=a.filter(w=>b.includes(w));if(!m.length)return 0;const z=l=>l.reduce((n,w)=>n+si(w),0);return 2*z(m)/(z(a)+z(b))};
const shorts=text=>{const t=sk(text).map(sfix),qr=refs(text),c=words(text).join(' '),l=lw(text);if(!c)return[];
return SH.map(e=>{let s=0,q=e.q[0];e.ph.forEach((p,i)=>{let d=dice(t,p.w)*p.m;if(d){const m=t.filter(w=>p.w.includes(w)),z=plain(l,p.l),k=m.length===1&&SD[m[0]]>5?(t.length===1&&l.length>1?.6:.35):.15;d=d*(1-k)+z*k*p.m}
if(qr.length){let r=0;for(const a of qr)for(const b of p.r)r=Math.max(r,hitRef(a,b));d=p.r.length&&r>=1?(t.length?.4+.5*d:.8)+.05*Math.min(2,r):d*(p.r.length?.5:.8)}
else if(p.r.length&&/\d/.test(p.x)&&i<4)d*=.92;
if(!qr.length&&d<.66&&i<4&&t.length&&t.every(w=>p.w.includes(w))&&t.reduce((n,w)=>n+si(w),0)>3.4)d=.66;if(d&&(i===0||i===3))d+=.02;if(p.c===c)d=1.1;if(d>s){s=d;if(i<3)q=e.q[i]}});
if(qr.length){let r=0;for(const a of qr)for(const b of e.rf)r=Math.max(r,hitRef(a,b)*(e.rf.indexOf(b)===0?1:.9));if(r>=.9)s=Math.max(s,t.length?.5+.4*s:.62+.08*r)}
return{f:e.f,s,q}}).filter(x=>x.s>=.5).sort((a,b)=>b.s-a.s)};
/* put the right short with each reply: r.lead is a short that answers these very words, r.sh are more on the same thing */
const adice=(text,a)=>{const t=sk(text),q=refs(text);if(q.length){const er=entRefs(a);if(q.some(x=>er.some(y=>hitRef(x,y)>=1)))return 1}return Math.max(dice(t,sk(a.q)),...a.k.split('|').map(k=>{const w=sk(k);return w.length?dice(t,w):0}))};
const full=t=>{const r=road(t);if(!/^(answer|none|path)$/.test(r.kind))return r;const L=shorts(t),a=r.hit===undefined?null:A[r.hit];if(r.path&&!a&&!/\?/.test(t))return r;
const b=L[0];let R=L;
if(b&&b.s>=.62&&(!a||(b.f!==a.s&&(b.s>=.72||adice(t,a)<.2)&&b.s>adice(t,a)+.12))){r.lead=b;R=L.slice(1);if(a&&adice(t,a)<.4){r.more=[r.hit,...(r.more||[])].slice(0,3);r.hit=undefined}if(!a&&r.kind==='none'){r.kind='short';r.say=null;}}
const h=r.hit===undefined?null:A[r.hit].s;r.sh=R.filter(x=>x.f!==h&&x.s>=.6&&(!r.lead||x.s>=r.lead.s*.62)).slice(0,3);return r};
window.ASK={ask:full,rank,shorts,entries:A,words,STOP,base};
})();
