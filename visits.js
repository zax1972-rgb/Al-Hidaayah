'use strict';
// Unique visitors, through GoatCounter (no cookies, nothing personal). Only on the live website.
// A device is counted the first time it opens the site, and not again unless its browser data is cleared.
{
const GC='https://zax1972.goatcounter.com',PATH='/Al-Hidaayah/unique-visitors',KEY='hfiqh-counted';
const live=/\.github\.io$/.test(location.hostname);let n=0,mine=0,got=false;
try{mine=localStorage.getItem(KEY)?1:0}catch(e){mine=1}
window.drawVisits=()=>{const el=document.getElementById('visits'),v=got?Math.max(n,mine):0;if(!el)return;el.hidden=!v;
 if(v)el.innerHTML=ar()?`<span lang="ar">عدد زوار الموقع: <bdi>${v.toLocaleString('en-GB')}</bdi></span>`:`${v.toLocaleString('en-GB')} unique ${v===1?'visitor':'visitors'}`};
const read=()=>fetch(`${GC}/counter/${encodeURIComponent(PATH)}.json`).then(r=>r.ok||r.status===404?r.json().catch(()=>({})):Promise.reject()).then(j=>{n=parseInt(String(j.count_unique||j.count||0).replace(/\D/g,''),10)||0;got=true;drawVisits()}).catch(()=>{});
if(live){
 if(mine)read();else{
  window.goatcounter={no_onload:true};const s=document.createElement('script');s.async=true;s.dataset.goatcounter=GC+'/count';s.src='https://gc.zgo.at/count.js';
  // no_session: pupils on one school connection are still counted separately
  s.onload=()=>{try{if(!goatcounter.filter()){goatcounter.count({path:PATH,title:'Hanafi Fiqh Compendium: unique visitors',no_session:true});localStorage.setItem(KEY,'1');mine=1}}catch(e){}setTimeout(read,900)};
  s.onerror=read;document.head.append(s);
 }
}
}
