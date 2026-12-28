'use strict';
const VER=(document.currentScript.src.split('?v=')[1]||'');
const $=(s,e=document)=>e.querySelector(s),main=$('#main'),nav=$('#nav'),reader=$('#reader');
const IM={A:['Abu Hanifah','أبو حنيفة','d. 150 AH','ت 150هـ'],Y:['Abu Yusuf','أبو يوسف','d. 182 AH','ت 182هـ'],M:['Muhammad','محمد','al-Shaybani, d. 189 AH','الشيباني ت 189هـ'],Z:['Zufar','زفر','d. 158 AH','ت 158هـ']};
const OT={S:["Al-Shafi'i",'الشافعي'],K:['Malik','مالك']};
const FILL={A:'#457b67',Y:'#4b70a2',M:'#a5544d',Z:'#ecda8f'};
const SH='https://shamela.ws/book/11820/',SCAN='https://archive.org/details/AlHidayahVol5/Al%20Hidayah%20Vol-';
const T={
 en:{search:'Search the issues',langs:['English','العربية','Both'],menu:'Chapters',conts:'All the issues',book:'Read al-Hidayah',about:'About',subs:'Sub-issues',openall:'Open all chapters',closeall:'Close all chapters',fcont:'Find an issue',under:'Part of',subn:'sub-issues',issues:'issues',cmp:'Issues explained',all:'Every ruling in the matn',filter:'Filter the rulings',dl:'Daleel',dshow:'Show the daleel',dhide:'Hide the daleel',qshow:"Show the book's words",qhide:"Hide the book's words",note:"Al-Marghinani's note",oth:'Other schools, as al-Hidayah reports them',others:'Other schools',only:'Only where the imams differ',vol:'Volume',page:'Page',none:'No issue matches those words. Try one word, or search inside the book from “Read al-Hidayah”.',pick:'Turn on at least one imam at the top to see his view.',fail:'This could not be loaded. Check your internet connection and try again.',prev:'Previous chapter',next:'Next chapter',pp:'Previous page',np:'Next page',close:'Close book',sham:'Shamela',scan:'Bushra scan',hn:'These are the rulings of the matn, Bidayat al-Mubtadi, as they stand in al-Hidayah. Each opens its place in the book.',all4:'The Hanafi ruling',inbook:'Search the whole book in Arabic',go:'Search',jump:'Go',found:'Pages found',busy:'Reading the book…',nof:'Nothing found in the book.',more:'Showing the first 80 pages.',big:'Larger text',small:'Smaller text',nosay:'No separate view is noted here for',key:'Bold green is the matn, the rest is commentary. Press and hold a word for its meaning.',edition:'Bushra'},
 ar:{search:'ابحث في المسائل',langs:['English','العربية','معًا'],menu:'الكتب',conts:'فهرس المسائل',book:'قراءة الهداية',about:'عن الموسوعة',subs:'مسائل فرعية',openall:'فتح جميع الكتب',closeall:'إغلاق الجميع',fcont:'ابحث عن مسألة',under:'من مسألة',subn:'مسألة فرعية',issues:'مسألة',cmp:'المسائل المشروحة',all:'جميع مسائل المتن',filter:'تصفية المسائل',dl:'الدليل',dshow:'إظهار الأدلة',dhide:'إخفاء الأدلة',qshow:'إظهار نص الكتاب',qhide:'إخفاء نص الكتاب',note:'تنبيه المصنف',oth:'المذاهب الأخرى كما نقلها صاحب الهداية',others:'المذاهب الأخرى',only:'ما اختلف فيه الأئمة فقط',vol:'الجزء',page:'الصفحة',none:'لا توجد مسألة بهذه الكلمات. جرب كلمة واحدة، أو ابحث في نص الكتاب من صفحة «قراءة الهداية».',pick:'اختر إمامًا واحدًا على الأقل من الأعلى.',fail:'تعذر التحميل. تحقق من الاتصال ثم حاول مرة أخرى.',prev:'الكتاب السابق',next:'الكتاب التالي',pp:'الصفحة السابقة',np:'الصفحة التالية',close:'إغلاق الكتاب',sham:'الشاملة',scan:'مصورة البشرى',hn:'هذه مسائل متن «بداية المبتدي» كما وردت في الهداية، وكل مسألة تفتح موضعها في الكتاب.',all4:'مذهب الحنفية',inbook:'ابحث في الكتاب كله',go:'بحث',jump:'انتقال',found:'عدد الصفحات',busy:'جارٍ البحث في الكتاب…',nof:'لا توجد نتائج في الكتاب.',more:'تظهر أول 80 صفحة.',big:'تكبير الخط',small:'تصغير الخط',nosay:'لم يُذكر هنا قول مستقل لـ',key:'المتن بالأخضر الغليظ وما سواه شرح. اضغط مطولًا على الكلمة لمعناها.',edition:'البشرى'}};
const IC={tah:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM9 14a3 3 0 0 0 3 3',sal:'M5 21V11c0-4 4-5 7-8 3 3 7 4 7 8v10zM9 21v-7a3 3 0 0 1 6 0v7',zak:'M4 8c0-4 11-4 11 0s-11 4-11 0zM4 8v5c0 4 11 4 11 0V8M9 16v2c0 4 11 4 11 0v-5c0-2-2-3-5-3',saw:'M19 15A8 8 0 1 1 10 4a7 7 0 0 0 9 11zM17 4l.8 2.2L20 7l-2.2.8L17 10l-.8-2.2L14 7l2.2-.8z',haj:'M4 7l8-4 8 4v11l-8 3-8-3zM4 7l8 3 8-3M12 10v11M4 11l8 3 8-3',udh:'M7 9a3 3 0 0 1 5-2 3 3 0 0 1 5 2 3 3 0 0 1 0 6H8a3 3 0 0 1-1-6zM9 15v5M16 15v5M17 10l4-1-1 4-2 1',dhb:'M4 20L20 4c0 7-4 11-9 11zM7 17l3 3',syd:'M3 12c4-6 10-6 14-1l4-4v10l-4-4c-4 5-10 5-14-1zM8 11h.01',aym:'M7 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v8-4a1.5 1.5 0 0 1 3 0v5c0 5-3 7-6 7-4 0-5-2-8-7-1-2 1-3 2-2z',buy:'M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6zM2 14c1 3 5 3 6 0M16 14c1 3 5 3 6 0',srf:'M4 8h14l-3-3M20 16H6l3 3',rhn:'M8 11a4 4 0 1 1 0 .1zM15 12h7M19 12v4M22 12v3',shr:'M9 11a3 3 0 1 0 0-.1zM3 20c0-7 12-7 12 0M16 5a3 3 0 0 1 0 6M17 14c3 0 4 3 4 6',ija:'M12 3a9 9 0 1 0 .1 0zM12 7v5l4 2',gha:'M3 11l9-7 9 7M6 9v11h12V9M10 20v-6h4v6',waq:'M12 21c0-5 0-8-1-11M11 10C8 6 5 6 3 8c3-1 5 0 8 2M11 10C9 5 11 3 14 3c-2 2-3 4-3 7M11 10c4-3 8-2 9 1-3-2-6-2-9-1M6 21h12',was:'M12 3v6M5 15v-3h14v3M12 9v6M9 3h6M3 15h4v5H3zM10 15h4v5h-4zM17 15h4v5h-4z',nik:'M9 9a6 6 0 1 0 .1 0zM15 9a6 6 0 1 1-1 11M12 4l3-2 3 2-3 4z',tal:'M12 21v-7M12 14C12 9 6 10 5 4M12 14c0-5 6-4 7-10M3 6l2-3 3 2M16 5l3-2 2 3',rad:'M12 20C5 15 3 12 3 9a4 4 0 0 1 9-2 4 4 0 0 1 9 2c0 3-2 6-9 11z',jin:'M8 20L4 16a3 3 0 0 1 0-4l8-8a3 3 0 0 1 4 0l4 4a3 3 0 0 1 0 4l-8 8a3 3 0 0 1-4 0zM9 12h.01M12 9h.01M12 15h.01M15 12h.01M12 12h.01',hud:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12h6',siy:'M6 21V3M6 4c5-2 7 3 13 1v9c-6 2-8-3-13-1',qad:'M13 4l6 6M10 7l6 6M11 6l6 6M13 10L4 19M12 21h9',itq:'M9 12a4 4 0 0 1-4 4 4 4 0 0 1 0-8M15 12a4 4 0 0 0 4 4 4 4 0 0 0 0-8M12 4V2M8 5L7 3M16 5l1-2',sar:'M6 11V8a6 6 0 0 1 12 0v3M4 11h16v10H4zM12 15v3',doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',hib:'M4 10h16v11H4zM3 6h18v4H3zM12 6v15M12 6C8 6 7 2 9 2s3 2 3 4c0-2 1-4 3-4s1 4-3 4',muz:'M12 21V9M12 13C8 13 6 10 6 7c4 0 6 2 6 6M12 11c0-4 2-6 6-6 0 4-2 6-6 6M5 21h14',ash:'M7 3h10l-1 9a4 4 0 0 1-8 0zM12 16v5M8 21h8',krh:'M12 3a9 9 0 1 0 .1 0zM5.6 5.6l12.8 12.8',mwt:'M3 20h18M5 20l5-9 4 5 2-3 4 7M17 7h.01M17 4a3 3 0 1 0 .1 0',khu:'M12 3a5 5 0 1 0 .1 0zM12 13v8M9 18h6',laq:'M10 4a6 6 0 1 0 .1 0zM15 15l6 6',hjr:'M12 3a9 9 0 1 0 .1 0zM7 12h10'};
const AL={muk:'itq',wal:'shr',mzn:'buy',kaf:'doc',wak:'shr',slh:'doc',iqr:'doc',mdr:'srf',wad:'sar',shf:'gha',qis:'was',ikr:'hjr',shd:'aym',daw:'qad',diy:'buy'};
const PART=[['Worship','العبادات','tah sal zak saw haj'],['Marriage and family','الأحوال الشخصية','nik rad tal'],['Oaths, penalties and the state','الأيمان والحدود والسير','aym hud sar siy laq'],['Trade and property','المعاملات','shr waq buy srf kaf'],['Judges and courts','القضاء','qad shd wak daw iqr slh'],['Contracts and rights','العقود والحقوق','mdr wad hib ija ikr hjr gha shf qis muz rhn'],['Food and daily life','الذبائح والحظر والإباحة','dhb syd udh krh mwt ash'],['Injury and inheritance','الجنايات والوصايا','jin diy was khu'],['Slavery in classical law','أحكام الرق','itq muk wal mzn']];
const svg=(d,k='ic')=>`<svg class="${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,icon=i=>svg(IC[AL[i]||i]||IC.doc);
const BK='M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',LS='M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',OUT='M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',INF='M12 3a9 9 0 1 0 .1 0zM12 11v5M12 8h.01';
let D,CH=[],M={},st={lang:'both',on:'AYMZ',o:true,d:false,q:false,fs:0};
try{Object.assign(st,JSON.parse(localStorage.getItem('hfiqh')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('hfiqh',JSON.stringify(st))}catch(e){}};
const ar=()=>st.lang==='ar',t=k=>T[ar()?'ar':'en'][k];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tw=(en,a)=>(st.lang!=='ar'?`<span>${esc(en)}</span>`:'')+(st.lang!=='en'?`<span lang="ar">${esc(a)}</span>`:'');
const one=(en,a)=>ar()?`<span lang="ar">${esc(a)}</span>`:`<span>${esc(en)}</span>`;
const both=k=>tw(T.en[k],T.ar[k]),lab=k=>one(T.en[k],T.ar[k]);
const base=s=>s.replace(/[\u064b-\u0655\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
const norm=s=>base(s.toLowerCase()).replace(/['’‘`-]/g,'');
const cache={},get=u=>cache[u]||(cache[u]=fetch(u+'?v='+VER).then(r=>r.ok?r:fetch(u),()=>fetch(u)).then(r=>{if(!r.ok)throw Error(u);return r.json()}).catch(e=>{delete cache[u];throw e}));
const count=c=>c.babs.reduce((a,b)=>a+b.m.length,0);
const on=()=>Object.keys(IM).filter(s=>st.on.includes(s));
// references: the page in this site's text, and the scanned page of the Bushra edition
const refs=(k,s,e,b)=>{const [v,p]=D.pg[k],L=ar()?' lang="ar"':'';return `<div class="refs"><a class="ref"${L} href="#p-${k}-${s}-${e}">${svg(BK,'bk')}${ar()?'الهداية':'Al-Hidayah'} <bdi>${v}/${p}</bdi></a>${b?`<a class="ref"${L} target="_blank" rel="noopener" href="${scan(b)}">${svg(OUT,'bk')}${t('edition')} <bdi>${b[0]}/${b[2]}</bdi></a>`:''}</div>`};
const scan=b=>`${SCAN}${b[0]}/page/n${b[1]-1}/mode/1up`;

function chrome(){
 const h=document.documentElement;h.lang=ar()?'ar':'en';h.dir=ar()?'rtl':'ltr';document.body.className=st.lang==='both'?'lang2':'lang1';
 $('.brand').innerHTML=ar()?'<span lang="ar">موسوعة الفقه الحنفي</span><small lang="ar">من كتاب الهداية</small>':'<span>Hanafi Fiqh Compendium</span><small>from al-Hidayah</small>';
 $('#q').placeholder=t('search');$('#q').setAttribute('aria-label',t('search'));$('#menu b').textContent=t('menu');
 $('#lang').innerHTML=['en','ar','both'].map((l,i)=>`<button data-l="${l}" aria-pressed="${st.lang===l}">${t('langs')[i]}</button>`).join('');
 $('#schools').innerHTML=Object.entries(IM).map(([k,v])=>`<button class="sw ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}">${ar()?v[1]:v[0]}</button>`).join('');
}
function drawNav(cur){
 const C=i=>CH.find(c=>c.id===i),at=x=>x===cur?' aria-current="page"':'';document.body.dataset.page=cur||'home';
 nav.innerHTML=`<a class="ct" href="#contents"${at('contents')}>${svg(LS)}${lab('conts')}</a><a class="ct" href="#book"${at('book')}>${svg(BK)}${lab('book')}</a>`+testNav(at('revise'))+PART.map(p=>`<h2>${one(p[0],p[1])}</h2>`+p[2].split(' ').map(C).map(c=>`<a href="#c-${c.id}"${at(c.id)}>${icon(c.id)}${one(c.en,c.ar)}<small>${count(c)}</small></a>`).join('')).join('')+
 `<h2>${one('More','المزيد')}</h2><a href="#about"${at('about')}>${svg(INF)}${lab('about')}</a>`;
 const o=$('[aria-current]',nav);if(o&&nav.scrollHeight>nav.clientHeight)nav.scrollTop=Math.max(0,o.offsetTop-nav.clientHeight/2);
}
const TIP=()=>st.tip?'':`<div class="tip">${one("Press and hold any Arabic word to see its meaning in Lane's Lexicon.",'اضغط مطولًا على أي كلمة عربية لترى معناها في معجم لين.')}<button data-a="tip" aria-label="${ar()?'إخفاء':'Hide this tip'}">×</button></div>`;
const banner=(i,en,a,sub)=>`<div class="ban"><span class="med">${i}</span><div><h1>${tw(en,a)}</h1>${sub?`<p>${sub}</p>`:''}</div></div>`;
const duo=(en,a)=>st.lang==='both'?`<div class="duo"><p>${esc(en)}</p><p lang="ar">${esc(a)}</p></div>`:ar()?`<p lang="ar">${esc(a)}</p>`:`<p>${esc(en)}</p>`;
const KIND={H:['Hadith','حديث'],A:['The Companions and early Muslims','أثر'],R:['Reasoning','تعليل'],I:['Consensus','إجماع']};
function kind(k){if(k[0]!=='Q')return `<span class="kd">${one(...KIND[k])}</span>`;const [a,b]=k.slice(1).split(':');return `<a class="kd q" target="_blank" rel="noopener" href="https://quran.com/${+a}/${+b}">${one("Qur'an",'القرآن')} <bdi>${+a}:${+b}</bdi></a>`}
const evs=(m,w)=>m.ev.filter(e=>w==='*'?e[0]==='*':e[0]!=='*'&&[...e[0]].some(x=>w.includes(x)));
const daleel=L=>L.map(e=>`<div class="ev">${kind(e[1])}${ar()?'':`<p>${esc(e[2])}</p>`}${st.lang==='en'?'':`<blockquote lang="ar">${esc(e[6])}</blockquote>`}<div class="src"><a class="ref"${ar()?' lang="ar"':''} href="#p-${e[3]}-${e[4]}-${e[5]}">${svg(BK,'bk')}${ar()?'الهداية':'Al-Hidayah'} <bdi>${D.pg[e[3]].join('/')}</bdi></a></div></div>`).join('');
const opened=new Set();
const names=(w,i)=>[...w].map(x=>IM[x][i]);
const join=(w,l)=>{const n=names(w,l?1:0);return l?n.join(' و'):n.length<3?n.join(' and '):n.slice(0,-1).join(', ')+' and '+n.at(-1)};
function cells(m){
 const O=m.ops.filter(o=>o[0]==='*'||[...o[0]].some(x=>st.on.includes(x))),n=O.length;
 let h=n?`<div class="cells" style="--n:${n};--n2:${Math.min(2,n)}">`+O.map(o=>{const w=o[0],k=m.id+'-'+w,L=evs(m,w),all=w==='*',mx=!all&&w.length>1;
  return `<section class="cell ${all?'X':w[0]}${mx?' m2':''}"${mx?` style="--g:${[...w].filter(x=>x!=='Z'||w.length<2).map(x=>FILL[x]).join(',')+(w.replace('Z','').length<2?','+FILL[w.replace('Z','')]:'')}"`:''}><h4>${all?both('all4'):tw(join(w,0),join(w,1))}</h4>${duo(o[1],o[2])}${L.length?`<details class="dl" data-k="${k}"${st.d||opened.has(k)?' open':''}><summary>${lab('dl')}</summary><div>${daleel(L)}</div></details>`:''}</section>`}).join('')+`</div>`:`<p class="note" style="padding:12px 16px">${t('pick')}</p>`;
 const said=m.ops.map(o=>o[0]).join(''),miss=said==='*'?[]:['A','Y','M'].filter(x=>!said.includes(x)&&st.on.includes(x));
 if(miss.length)h+=`<p class="nosay"${ar()?' lang="ar"':''}>${ar()?t('nosay')+join(miss.join(''),1):t('nosay')+' '+join(miss.join(''),0)}.</p>`;
 if(st.o&&m.oth)h+=`<div class="oth"><h4>${lab('oth')}</h4>${m.oth.map(o=>`<div><b>${one(...OT[o[0]])}</b><div class="two">${ar()?'':`<p>${esc(o[1])}</p>`}${st.lang==='en'?'':`<p lang="ar">${esc(o[2])}</p>`}</div></div>`).join('')}</div>`;
 if(m.note)h+=`<div class="pref"><h4>${both('note')}</h4>${ar()?'':`<p>${esc(m.note[0])}</p>`}${st.lang==='en'?'':`<p lang="ar">${esc(m.note[1])}</p>`}</div>`;
 return h+`<div class="iss">${st.q?`<blockquote lang="ar">${esc(m.q)}</blockquote>`:''}${refs(m.k,m.a,m.z,m.b)}</div>`;
}
function masala(m){
 const P=m.p&&M[m.p],h='#m-'+m.id;
 return `<article class="mas" id="i-${m.id}">${P?`<p class="und">${t('under')} <a href="#m-${P.id}">${one(P.en,P.ar)}</a></p>`:''}<h3>${ar()?'':`<a href="${h}">${esc(m.en)}</a>`}${st.lang==='en'?'':`<a lang="ar" href="${h}">${esc(m.ar)}</a>`}</h3>${cells(m)}`+
 (m.s?`<div class="subs"><h4>${lab('subs')}</h4>${m.s.map(i=>M[i]).map(x=>`<details data-k="${x.id}"${opened.has(x.id)?' open':''}><summary>${tw(x.en,x.ar)}</summary>${cells(x)}</details>`).join('')}</div>`:'')+`</article>`;
}
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k&&!(st.d&&e.target.classList.contains('dl')))e.target.open?opened.add(k):opened.delete(k)},true);
const btn=(a,v,l)=>`<button class="btn" data-a="${a}" aria-pressed="${v}">${l}</button>`;
const tools=()=>btn('d',st.d,t(st.d?'dhide':'dshow'))+btn('q',st.q,t(st.q?'qhide':'qshow'))+btn('o',st.o,t('others'));
function home(){
 drawNav('');const n=Object.keys(M).length,d=Object.values(M).filter(m=>m.ops[0][0]!=='*').length;
 main.innerHTML=TIP()+`<div class="hero"><h1><span lang="ar">موسوعة الفقه الحنفي</span>${ar()?'':"<span>Abu Hanifah and his students side by side, from al-Marghinani's al-Hidayah</span>"}</h1>
 <div class="arches">${Object.entries(IM).map(([k,v])=>`<button class="arch ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}"><i></i><span>${ar()?'':`<strong>${v[0]}</strong>`}${st.lang==='en'?'':`<strong lang="ar">${v[1]}</strong>`}<small${ar()?' lang="ar"':''}>${(ar()?v[3]:v[2]).replace(', ',',<br>')}</small></span></button>`).join('')}</div>
 <p>${one(`${n} issues explained, ${d} of them where the imams differ, and ${D.nr.toLocaleString('en')} rulings of the matn. Tap an arch to show or hide that imam.`,`${n} مسألة مشروحة، منها ${d} مسألة اختلف فيها الأئمة، و${D.nr} مسألة من المتن. اضغط على المحراب لإظهار قول الإمام أو إخفائه.`)}</p><a class="cta" href="#contents">${svg(LS)}${lab('conts')}</a> <a class="cta" href="#book">${svg(BK)}${lab('book')}</a>${testCta()}<div id="inst" hidden></div></div>`+
 PART.map(p=>`<h2>${tw(p[0],p[1])}</h2><div class="home">${p[2].split(' ').map(i=>CH.find(c=>c.id===i)).map(c=>`<a href="#c-${c.id}"><span class="med">${icon(c.id)}</span><span class="nm">${tw(c.en,c.ar)}</span></a>`).join('')}</div>`).join('')+'<p id="visits" hidden></p>';
 if(window.drawInst)drawInst();if(window.drawVisits)drawVisits();
}
let cOpen=null,only=false;
function contents(){
 drawNav('contents');if(!cOpen)cOpen=new Set(innerWidth>900?CH.map(c=>c.id):['tah']);
 const n=Object.values(M).filter(m=>!m.p).length;
 main.innerHTML=banner(svg(LS),T.en.conts,T.ar.conts,`${n} ${t('issues')}, ${Object.keys(M).length-n} ${t('subn')}`)+`<div class="bar"><input class="fld" id="cf" type="search" style="flex:1 1 220px;width:auto;min-width:0" placeholder="${t('fcont')}" aria-label="${t('fcont')}"><button class="btn" id="op"></button><button class="btn" id="pf" aria-pressed="${only}">${t('only')}</button></div><div id="cl"></div>`;
 const lb=()=>{$('#op').textContent=cOpen.size===CH.length?t('closeall'):t('openall')};
 const draw=()=>{const w=norm($('#cf').value).split(/\s+/).filter(Boolean),flt=w.length||only,hit=(m,c)=>(!only||m.ops[0][0]!=='*')&&w.every(x=>norm([m.en,m.ar,c.en,c.ar].join(' ')).includes(x)),li=(m,no)=>`<li><a href="#m-${m.id}"><b>${no}</b>${tw(m.en,m.ar)}</a></li>`;
  $('#cl').innerHTML=PART.map(p=>{const h=p[2].split(' ').map(i=>CH.find(c=>c.id===i)).map(c=>{let k=0;
   const body=c.babs.map(b=>{const L=b.m.map(i=>M[i]).map(m=>{const no=++k,ss=(m.s||[]).map((i,j)=>[M[i],no+'.'+(j+1)]).filter(x=>hit(x[0],c)||(!only&&hit(m,c)));return hit(m,c)||ss.length?li(m,no)+(ss.length?`<li class="sb"><ul>${ss.map(x=>li(...x)).join('')}</ul></li>`:''):''}).join('');return L?`<h4>${tw(b.en,b.ar)}</h4><ul>${L}</ul>`:''}).join('');
   return body&&`<details class="ch" data-c="${c.id}"${flt||cOpen.has(c.id)?' open':''}><summary>${icon(c.id)}${tw(c.en,c.ar)}</summary>${body}<a class="go" href="#c-${c.id}">${one('Open this chapter','فتح هذا الكتاب')}</a>${testLink(c)}</details>`}).join('');return h&&`<h2>${tw(p[0],p[1])}</h2><div class="chs">${h}</div>`}).join('')||`<p class="note">${t('none')}</p>`};
 draw();lb();$('#cf').oninput=draw;
 $('#op').onclick=()=>{cOpen=new Set(cOpen.size===CH.length?[]:CH.map(c=>c.id));draw();lb()};
 $('#pf').onclick=e=>{only=!only;e.currentTarget.setAttribute('aria-pressed',only);draw()};
 $('#cl').addEventListener('toggle',e=>{const c=e.target.dataset.c;if(!c||$('#cf').value||only)return;e.target.open?cOpen.add(c):cOpen.delete(c);lb()},true);
}
let tab='cmp';
function chapter(id){
 const c=CH.find(x=>x.id===id);if(!c)return home();drawNav(id);
 const O=PART.flatMap(p=>p[2].split(' ')),ix=O.indexOf(id),go=(i,l,k)=>{const x=CH.find(c=>c.id===O[i]);return x?`<a class="${k}" href="#c-${x.id}"><small>${t(l)}</small>${one(x.en,x.ar)}</a>`:'<span></span>'};
 main.innerHTML=banner(icon(id),c.en,c.ar,`${count(c)} ${t('issues')}, ${c.nr} ${ar()?'مسألة من المتن':'rulings of the matn'}`)+testBar(c)+`<div class="bar"><div class="seg tabs"><button data-tab="cmp" aria-pressed="${tab==='cmp'}">${t('cmp')}</button><button data-tab="all" aria-pressed="${tab==='all'}">${t('all')}</button></div>${tab==='cmp'?tools():''}</div>${tab==='cmp'&&c.babs.length>1?`<div class="chips">${c.babs.map((x,i)=>`<button data-bab="${i}">${one(x.en,x.ar)}</button>`).join('')}</div>`:''}<div id="body"></div><div class="pn">${go(ix-1,'prev','pv')}${go(ix+1,'next','nx')}</div>`;
 const b=$('#body');
 if(tab==='cmp')b.innerHTML=c.babs.map((x,i)=>`<h2 id="bab${i}">${tw(x.en,x.ar)}</h2>`+x.m.map(i=>masala(M[i])).join('')).join('');else rulings(c,b);
}
async function rulings(c,b){
 b.innerHTML=`<p class="note">${t('hn')}</p><input class="fld" id="hf" lang="ar" type="search" aria-label="${t('filter')}" placeholder="${t('filter')}" style="margin:0 0 16px"><div class="toc wide X"></div>`;const bx=$('.toc',b);let L;
 try{L=await get(`rulings/${c.id}.json`)}catch(e){bx.innerHTML=`<p class="note">${t('fail')}</p>`;return}
 const draw=f=>{f=norm(f.trim());bx.innerHTML=L.map(([h,R])=>{const g=R.filter(x=>norm(x[3]).includes(f));return g.length?`<section><h3><span lang="ar">${esc(h)}</span> <small style="color:inherit">${g.length}</small></h3><ol>${g.map(x=>`<li><a lang="ar" href="#p-${x[0]}-${x[1]}-${x[2]}"><span>${esc(x[3])}</span><small>${D.pg[x[0]].join('/')}</small></a></li>`).join('')}</ol></section>`:''}).join('')||`<p class="note">${t('nof')}</p>`};
 draw('');$('#hf').oninput=e=>draw(e.target.value);
}
function results(q){
 const w=norm(q).split(/\s+/).filter(Boolean);drawNav('');
 const h=Object.values(M).filter(m=>{const c=CH.find(x=>x.id===m.ch),s=norm([m.en,m.ar,c.en,c.ar,...m.ops.flatMap(o=>[o[1],o[2]])].join(' '));return w.every(x=>s.includes(x))});
 const sc=m=>w.filter(x=>norm(m.en+' '+m.ar).includes(x)).length;h.sort((a,b)=>sc(b)-sc(a));
 document.body.dataset.page='search';main.innerHTML=`<h1 class="plain">${h.length} ${t('issues')}</h1><div class="bar">${tools()}</div>`+(h.length?h.slice(0,60).map(masala).join(''):`<p class="note">${t('none')}</p>`);
}
function book(){
 drawNav('book');
 main.innerHTML=banner(svg(BK),'Al-Hidayah','الهداية شرح بداية المبتدي')+`<div class="note" style="margin-top:18px">${ar()?'':"<p>By Burhan al-Din al-Marghinani (d. 593 AH), his commentary on his own matn, Bidayat al-Mubtadi. The whole Arabic text is here.</p>"}${st.lang==='en'?'':'<p lang="ar">تأليف برهان الدين علي بن أبي بكر المرغيناني (ت 593هـ)، شرح فيه متنه «بداية المبتدي». والكتاب هنا بنصه الكامل.</p>'}</div>
 <form class="bar" id="bs"><input class="fld" lang="ar" style="flex:1 1 200px;width:auto;min-width:0" name="w" aria-label="${t('inbook')}" placeholder="${t('inbook')}"><button class="btn">${t('go')}</button></form><div id="res"></div>
 <div class="toc X">${PART.map(p=>`<section><h3>${tw(p[0],p[1])}</h3><ol style="max-height:none">${p[2].split(' ').map(i=>CH.find(c=>c.id===i)).map(c=>`<li><a href="#p-${c.rg[0]}">${tw(c.en,c.ar)}<small>${D.pg[c.rg[0]].join('/')}</small></a></li>`).join('')}</ol></section>`).join('')}</div>`;
 $('#bs').onsubmit=e=>{e.preventDefault();inside(new FormData(e.target).get('w'),$('#res'))};
}
const flat=p=>p[2].map(x=>x[0]==='\u0001'?x.slice(1):x).join('\n');
let run=0;
async function inside(w,box){
 w=base(w.trim()).replace(/\s+/g,' ');if(w.length<2)return;const me=++run;box.innerHTML=`<p class="note" role="status">${t('busy')}</p>`;
 try{const h=[];let n=0;const N=Math.ceil(D.pg.length/D.chunk);
  for(let i=0;i<N;i+=8){const pk=await Promise.all([...Array(Math.min(8,N-i)).keys()].map(x=>get(`book/${i+x}.json`)));if(me!==run)return;
   pk.forEach((ps,j)=>ps.forEach((p,y)=>{const f=flat(p),m=[];if(!base(f).includes(w))return;let b='';for(let q=0;q<f.length;q++){const c=base(f[q]);if(c){b+=c;m.push(q)}}const at=b.indexOf(w);if(at>=0){n++;if(h.length<80)h.push([(i+j)*D.chunk+y,f,m[at],m[at+w.length-1]+1])}}))}
  box.innerHTML=n?`<div class="toc X" style="margin-bottom:26px;grid-template-columns:1fr"><section><h3>${t('found')}: ${n}</h3>${n>80?`<p class="note" style="padding:0 14px">${t('more')}</p>`:''}<ol>${h.map(([k,f,a,z])=>{const s=Math.max(0,f.lastIndexOf(' ',Math.max(0,a-50)));return `<li><a lang="ar" href="#p-${k}-${a}-${z}"><span>${esc(f.slice(s,a))}<mark>${esc(f.slice(a,z))}</mark>${esc(f.slice(z,z+80))}</span><small>${D.pg[k].join('/')}</small></a></li>`}).join('')}</ol></section></div>`:`<p class="note" role="status">${t('nof')}</p>`;
 }catch(e){box.innerHTML=`<p class="note" role="status">${t('fail')}</p>`}
}
function about(){
 drawNav('about');const V=Object.values(M),n=V.length,e=V.reduce((a,m)=>a+m.ev.length,0);
 main.innerHTML=banner(svg(INF),'About this compendium','عن هذه الموسوعة')+(ar()?'':`<div class="note"><p>It explains ${n} issues and sub-issues of Hanafi law, all from one book: al-Hidayah by Burhan al-Din al-Marghinani (d. 593 AH). It sets the views of Abu Hanifah, Abu Yusuf, Muhammad al-Shaybani and Zufar side by side, with ${e} pieces of daleel. Where the book gives one ruling without a dispute among them, it is shown once as the Hanafi ruling. The other tab in each chapter lists every ruling of the matn, ${D.nr.toLocaleString('en')} in all, in Arabic; that list was separated by a program, so a few entries may be cut short or missing.</p><p>The short summaries in Arabic and English are not al-Marghinani's words. They were written by an AI, Claude, from the linked passages, and no scholar has checked them. They are study notes, not fatwas. The view later Hanafis rely on for fatwa may differ from what is shown first: al-Marghinani's own notes on this appear where they were found in the passage, and later books such as Radd al-Muhtar should be checked. Ask a qualified scholar before acting on a ruling or teaching it.</p><p>The daleel is what al-Marghinani quotes for each side. He often quotes hadith by meaning, and being quoted there does not make a hadith sound: al-Zayla'i's Nasb al-Rayah examines them. The views of al-Shafi'i and Malik are as he reports them, and their own books may say otherwise.</p><p>The chapters on penalties, war and slavery describe classical law as the book records it.</p><p>Each chapter has a test. Where the imams differ, the student matches each imam to his view as al-Hidayah gives it. For the other issues he picks the ruling, and the wrong choices there were written by Claude, not taken from the book. The record of issues to revise stays in the browser on that device.</p><p>The number of visitors on the home page is counted with GoatCounter, without cookies. Each device is counted once.</p><p>Press and hold any Arabic word to read it in Edward Lane's Arabic–English Lexicon (1863–93). The root of each word was worked out by a program, without looking at the sentence, so it is sometimes wrong: when another root is possible it is offered beside the first. Lane finished his work as far as the letter qaf, so entries for the later letters are much shorter. He records classical usage, and a word's meaning in fiqh may be narrower. Names and small grammar words have a short note, written by Claude, in place of an entry.</p><p>The Arabic text is the al-Maktabah al-Shamilah edition (ed. Talal Yusuf, Dar Ihya' al-Turath al-'Arabi), taken through the <a href="https://github.com/OpenITI">OpenITI corpus</a>, CC BY-NC-SA 4.0, for non-commercial use. “Al-Hidayah 1/21” gives its volume and page. “Bushra 1/60” gives the volume and page of the eight-volume Maktabat al-Bushra edition and opens the scanned page on the Internet Archive. Those page numbers were matched by a program and may be a page out. The scan of volume 8 is missing printed pages 369 to 384, so passages there have no scan link.</p></div>`)+
 (st.lang==='en'?'':`<div class="note" lang="ar"><p>تشرح هذه الموسوعة ${n} مسألة أصلية وفرعية من الفقه الحنفي، كلها من كتاب الهداية لبرهان الدين المرغيناني (ت 593هـ)، وتعرض أقوال أبي حنيفة وأبي يوسف ومحمد وزفر متجاورة، مع ${e} دليلًا. وما ذكره الكتاب دون خلاف بينهم عُرض مرة واحدة على أنه مذهب الحنفية. وفي كل كتاب تبويب آخر يجمع مسائل المتن، وعددها ${D.nr}، وقد فُصلت آليًّا فقد يكون بعضها مختصرًا أو ساقطًا.</p><p>الخلاصات ليست من كلام المرغيناني، بل كتبها الذكاء الاصطناعي (Claude) من المواضع المحال إليها، ولم يراجعها أحد من أهل العلم. وهي للدراسة لا للفتوى، وقد يكون المفتى به عند المتأخرين غير المذكور أولًا، فليراجع رد المحتار ونحوه، وليُسأل أهل العلم قبل العمل أو التدريس.</p><p>والدليل هو ما استدل به المصنف لكل قول، وكثيرًا ما يروي الحديث بالمعنى، وذكره لا يعني صحته، وقد خرّج الزيلعي أحاديثه في «نصب الراية». وأقوال الشافعي ومالك منقولة كما ذكرها المصنف، وقد يكون المعتمد في كتبهم خلافها.</p><p>لكل كتاب اختبار. فإذا اختلف الأئمة طابق الطالب بين كل إمام وقوله كما في الهداية، وإلا اختار الحكم، والخيارات الخاطئة كتبها الذكاء الاصطناعي وليست من الكتاب. وسجل المراجعة محفوظ في المتصفح على الجهاز نفسه.</p><p>يُحسب عدد الزوار في الصفحة الرئيسية بخدمة GoatCounter دون ملفات تعريف الارتباط، ويُعد كل جهاز مرة واحدة.</p><p>اضغط مطولًا على أي كلمة عربية لتقرأ معناها بالإنجليزية في معجم إدوارد لين. وقد استُخرج جذر كل كلمة آليًّا دون نظر في السياق، فقد يخطئ أحيانًا، وإذا احتملت الكلمة جذرًا آخر عُرض بجانبه. ومواد الحروف بعد القاف في المعجم مختصرة. وللأعلام والحروف تنبيه قصير كتبه الذكاء الاصطناعي بدل المادة.</p><p>النص العربي من المكتبة الشاملة (تحقيق طلال يوسف، دار إحياء التراث العربي) عن طريق مشروع OpenITI برخصة CC BY-NC-SA 4.0 للاستعمال غير التجاري. ورقم «الهداية» لجزء هذه الطبعة وصفحتها، ورقم «البشرى» لطبعة مكتبة البشرى في ثمانية أجزاء ويفتح الصفحة المصورة في أرشيف الإنترنت، وقد طوبقت الأرقام آليًّا فقد تختلف بصفحة. وقد سقطت من مصورة الجزء الثامن الصفحات 369-384، فلا رابط لمواضعها.</p></div>`);
}
// the book, page by page
let back='#home',lastFocus;
async function openPage(k,s,e){
 const N=D.pg.length;if(!(k>=0&&k<N))return location.replace('#book');
 if(reader.hidden)lastFocus=document.activeElement;const want=location.hash;let pg;
 try{pg=(await get(`book/${Math.floor(k/D.chunk)}.json`))[k%D.chunk]}catch(x){pg=null}
 if(location.hash!==want)return;
 reader.hidden=false;reader.style.setProperty('--fs',st.fs||0);document.body.style.overflow='hidden';
 const [v,p]=D.pg[k],b=D.bu[k];let body='',o=0;
 if(pg)body=pg[2].map((x,j)=>{const hd=x[0]==='\u0001',y=hd?x.slice(1):x,a=o;o+=y.length+1;
   const cut=new Set([0,y.length]),R=pg[3].filter(r=>r[0]===j),q=[Math.max(0,s-a),Math.min(y.length,e-a)],hl=s>=0&&q[1]>q[0]&&s<a+y.length;
   R.forEach(r=>{cut.add(r[1]);cut.add(r[2])});if(hl)q.forEach(z=>cut.add(z));
   const C=[...cut].sort((x,y)=>x-y);let h='';for(let i=0;i<C.length-1;i++){let z=esc(y.slice(C[i],C[i+1]));if(R.some(r=>C[i]>=r[1]&&C[i]<r[2]))z=`<b>${z}</b>`;if(hl&&C[i]>=q[0]&&C[i]<q[1])z=`<mark>${z}</mark>`;h+=z}
   return hd?`<h3>${h}</h3>`:`<p>${h}</p>`}).join('');
 else body=`<p>${t('fail')}</p>`;
 const vs=[...new Set(D.pg.map(x=>x[0]))];
 reader.setAttribute('aria-label',ar()?'الهداية':'Al-Hidayah');
 reader.innerHTML=`<header><button class="btn" data-a="close">${t('close')}</button><div class="ttl">${one('Al-Hidayah','الهداية')}<small>${t('vol')} ${v}, ${t('page')} ${p}</small></div><div class="seg"><button data-fs="-1" aria-label="${t('small')}">A−</button><button data-fs="1" aria-label="${t('big')}">A+</button></div>${b?`<a class="btn" target="_blank" rel="noopener" href="${scan(b)}">${t('edition')} ${b[0]}/${b[2]}</a>`:''}<a class="btn" target="_blank" rel="noopener" href="${SH}${k+D.sh}">${t('sham')}</a></header>
 <div class="leaf" tabindex="0"><article lang="ar"><p class="key"${ar()?' lang="ar"':''}>${t('key')}</p>${body}<div class="fol">${v}/${p}</div></article></div>
 <footer><button class="btn" data-go="${k-1}" ${k?'':'disabled'}>${t('pp')}</button><form class="bar" style="margin:0"><label>${t('vol')} <select name="v">${vs.map(x=>`<option${x===v?' selected':''}>${x}</option>`).join('')}</select></label><label>${t('page')} <input name="p" inputmode="numeric" value="${p}"></label><button class="btn">${t('jump')}</button></form><button class="btn" data-go="${k+1}" ${k<N-1?'':'disabled'}>${t('np')}</button></footer>`;
 const leaf=$('.leaf',reader),mk=$('mark',reader);leaf.focus({preventScroll:true});if(mk)leaf.scrollTop=mk.getBoundingClientRect().top-leaf.getBoundingClientRect().top-90;
 reader.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>location.replace('#p-'+b.dataset.go));
 const goto=(v,p)=>{let z=D.pg.findIndex(x=>x[0]===v);D.pg.forEach((x,i)=>{if(x[0]===v&&x[1]<=p&&D.pg[z][1]!==x[1])z=i});location.replace('#p-'+z)};
 $('form',reader).onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);goto(+f.get('v'),parseInt(f.get('p').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)))||0)};
 $('select',reader).onchange=e=>goto(+e.target.value,0);
}
let shown=null;
function route(keep){
 const h=location.hash.slice(1),y=scrollY;nav.classList.remove('open');$('#shade').hidden=true;$('#menu').setAttribute('aria-expanded','false');
 if(h.startsWith('p-')&&!keep){if(shown===null){shown=back='#book';book()}const a=h.split('-').slice(1).map(Number);return openPage(a[0],a.length>2?a[1]:-1,a[2]||0)}
 const was=!reader.hidden;reader.hidden=true;reader.innerHTML='';document.body.style.overflow='';
 if(was&&!keep&&location.hash===shown){lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true});return}
 if(!keep){if(shown!==location.hash)tab='cmp';shown=back=location.hash||'#home'}
 if($('#q').value.trim().length>1&&keep)results($('#q').value);
 else if(h.startsWith('m-')&&M[h.slice(2)]){const m=M[h.slice(2)];drawNav(m.ch);const c=CH.find(x=>x.id===m.ch);main.innerHTML=`<div class="bar"><a class="btn" href="#c-${c.id}">${one('All of '+c.en,'جميع '+c.ar)}</a>${tools()}</div>`+masala(m)}
 else if(h.startsWith('c-'))chapter(h.slice(2));
 else if(h.startsWith('t-'))testPage(h.slice(2),keep);
 else if(h==='revise')revisePage();
 else ({contents,book,about}[h]||home)();
 scrollTo(0,keep?y:0);
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.l){st.lang=d.l;save();chrome();route(true)}
 else if(d.s){st.on=Object.keys(IM).filter(s=>s===d.s?!st.on.includes(s):st.on.includes(s)).join('');save();chrome();route(true)}
 else if(d.a==='close')location.hash=back;
 else if(d.a){st[d.a]=!st[d.a];if(d.a==='d'&&!st.d)for(const k of [...opened])if(k.includes('-'))opened.delete(k);save();route(true)}
 else if(d.tab){tab=d.tab;route(true)}
 else if(d.fs){st.fs=Math.max(-2,Math.min(5,(st.fs||0)+ +d.fs));save();reader.style.setProperty('--fs',st.fs)}
 else if(d.bab)$('#bab'+d.bab).scrollIntoView({block:'start'});
 else if(b.id==='menu'){const o=nav.classList.toggle('open');$('#shade').hidden=!o;b.setAttribute('aria-expanded',o)}
});
const shut=()=>{nav.classList.remove('open');$('#shade').hidden=true;$('#menu').setAttribute('aria-expanded','false')};
$('#shade').onclick=shut;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented){if(!reader.hidden)location.hash=back;else shut()}
 if(!reader.hidden&&e.key==='Tab'){const f=[...reader.querySelectorAll('button:not(:disabled),a,input,select,[tabindex]')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
let tm;$('#q').oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>route(true),180)};
nav.addEventListener('click',e=>{const a=e.target.closest('a');if(a){$('#q').value='';if(a.getAttribute('href')===location.hash)route()}});
main.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&!a.getAttribute('href').startsWith('#p-'))$('#q').value=''});
addEventListener('hashchange',()=>route());
chrome();
get('data.json').then(d=>{D=d;CH=d.chapters;M=Object.fromEntries(d.issues.map(x=>[x.id,x]));route()}).catch(()=>{main.innerHTML=`<p class="note">${t('fail')}</p>`});
