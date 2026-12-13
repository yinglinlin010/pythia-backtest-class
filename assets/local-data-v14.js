(() => {
 const originalFetch = window.fetch.bind(window);
 const cache = new Map();
 let loadQueue = Promise.resolve();
 function loadScript(path) { return new Promise((resolve,reject) => { const script=document.createElement('script'); script.src=path; script.onload=()=>{script.remove();resolve()}; script.onerror=()=>{script.remove();reject(new Error('沒有這個代號的資料'))}; document.head.appendChild(script); }); }
 window.fetch=async (input, options) => {
  const url=new URL(typeof input==='string'?input:input.url,location.href);
  if (!url.pathname.startsWith('/api/')) return originalFetch(input,options);
  try {
   if (url.pathname==='/api/stocks/search') {
    const q=(url.searchParams.get('q')||'').trim().toLowerCase();
    const matches=(window.__PYTHIA_CATALOG||[]).filter(x=>x.symbol.toLowerCase().includes(q)||x.name.toLowerCase().includes(q)).sort((a,b)=>(a.name.toLowerCase()!==q)-(b.name.toLowerCase()!==q)||a.symbol.localeCompare(b.symbol)).slice(0,20);
    return new Response(JSON.stringify({query:q,matches}),{headers:{'Content-Type':'application/json'}});
   }
   const match=url.pathname.match(/^\/api\/risk-replay\/(\d{4,6})(?:\.(?:TW|TWO))?$/i);
   if(match){const id=match[1]; if(!cache.has(id)){const task=loadQueue.then(async()=>{if(cache.has(id))return; await loadScript('data/'+id+'.js'); const data=window.__PYTHIA_DATA; let variance=null; data.candles=data.candles.map((c,i,all)=>{if(i>0){const r=Math.log(c.close/all[i-1].close);variance=variance===null?r*r:.94*variance+.06*r*r;}return {...c,ewma_forecast_pct:i>=20&&variance!==null?Math.sqrt(variance*252)*100:null};}); cache.set(id,data); delete window.__PYTHIA_DATA;}); loadQueue=task.catch(()=>{}); await task;}return new Response(JSON.stringify(cache.get(id)),{headers:{'Content-Type':'application/json'}});}
   return new Response(JSON.stringify({detail:'課堂版未提供此功能'}),{status:404,headers:{'Content-Type':'application/json'}});
  } catch(error){return new Response(JSON.stringify({detail:String(error)}),{status:404,headers:{'Content-Type':'application/json'}})}
 };
})();
