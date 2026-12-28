'use strict';
// Serves the saved copy of the compendium when there is no internet. The page (inst.js) does the saving.
// Other sites share this address, so only this one cache is ever touched.
const C='hidaayah-offline',LIST='__saved';
const root=()=>self.registration.scope;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const saved=async()=>{const c=await caches.open(C),l=await c.match(root()+LIST);return l?{c,l:await l.json()}:null};
const pick=(s,p)=>s.l.files[p]?s.c.match(root()+p+'?h='+s.l.files[p][0]):undefined;
const page=async r=>{
 const s=await saved();if(!s)return fetch(r);
 const net=fetch(r).then(x=>x.ok?x:Promise.reject(x));net.catch(()=>{});
 try{return await Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))])}catch(e){return await pick(s,'index.html')||net}
};
const file=async(r,p,v)=>{
 const s=await saved();
 if(s&&(!v||v===s.l.ver)){const m=await pick(s,p);if(m)return m}
 try{return await fetch(r)}catch(e){const m=s&&await pick(s,p);if(m)return m;throw e}
};
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!r.url.startsWith(root()))return;
 const p=decodeURIComponent(u.href.split(/[?#]/)[0].slice(root().length));
 if(r.mode==='navigate'){if(p===''||p==='index.html')e.respondWith(page(r));return}
 if(p==='files.json'||p==='sw.js'||u.searchParams.has('h'))return;
 e.respondWith(file(r,p,u.searchParams.get('v')));
});
