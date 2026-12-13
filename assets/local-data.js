(() => {
 const originalFetch = window.fetch.bind(window);
 const cache = new Map();
 function loadScript(path) { return new Promise((resolve,reject) => { const script=document.createElement('script'); script.src=path; script.onload=()=>{script.remove();resolve()}; script.onerror=()=>{script.remove();reject(new Error('找不到本機股票資料'))}; document.head.appendChild(script); }); }
 window.fetch=async (input, options) => {
  const url=new URL(typeof input==='string'?input:input.url,location.href);
  if (!url.pathname.startsWith('/api/')) return originalFetch(input,options);
  try {
   if (url.pathname==='/api/stocks/search') {
    const q=(url.searchParams.get('q')||'').trim().toLowerCase();
    const matches=(window.__PYTHIA_CATALOG||[]).filter(x=>x.symbol.toLowerCase().includes(q)||x.name.toLowerCase().includes(q)).sort((a,b)=>(a.name.toLowerCase()!==q)-(b.name.toLowerCase()!==q)||a.symbol.localeCompare(b.symbol)).slice(0,20);
    return new Response(JSON.stringify({query:q,matches}),{headers:{'Content-Type':'application/json'}});
   }
   const match=url.pathname.match(/^\/api\/risk-replay\/(\d{4})(?:\.(?:TW|TWO))?$/i);
   if(match){const id=match[1]; if(!cache.has(id)){await loadScript('data/'+id+'.js'); cache.set(id,window.__PYTHIA_DATA); delete window.__PYTHIA_DATA;}return new Response(JSON.stringify(cache.get(id)),{headers:{'Content-Type':'application/json'}});}
   return new Response(JSON.stringify({detail:'課堂版未提供此功能'}),{status:404,headers:{'Content-Type':'application/json'}});
  } catch(error){return new Response(JSON.stringify({detail:String(error)}),{status:404,headers:{'Content-Type':'application/json'}})}
 };
})();
