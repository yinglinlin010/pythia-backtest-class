export type Row=Record<string,any>;
const apiKey=import.meta.env.VITE_API_KEY||'';
export async function request(api:string,path:string,body?:unknown,signal?:AbortSignal):Promise<any>{
 const controller=new AbortController();let timedOut=false;
 const abort=()=>controller.abort();if(signal?.aborted)controller.abort();else signal?.addEventListener('abort',abort,{once:true});
 const timeout=setTimeout(()=>{timedOut=true;controller.abort()},path==='/health'?5000:body===undefined?15000:120000);
 try{
  const headers:Record<string,string>={'X-Pythia-Key':apiKey,...(body===undefined?{}:{'Content-Type':'application/json'})};
  const response=await fetch(api+path,{...(body===undefined?{}:{method:'POST',body:JSON.stringify(body)}),headers,signal:controller.signal});
  const data=await response.json().catch(()=>null);
  if(timedOut||controller.signal.aborted)throw new DOMException('Request aborted','AbortError');
  if(!response.ok){const detail=data?.detail;const message=typeof detail==='string'?detail:Array.isArray(detail)?detail.map((x:Row)=>`${x.loc?.slice(1).join(' / ')||'輸入'}：${x.msg}`).join('；'):detail?JSON.stringify(detail):`HTTP ${response.status}`;throw new Error(message)}
  return data;
 }catch(e){if(timedOut)throw new Error(body===undefined?'本機服務回應逾時，請確認服務已就緒後重試。':'等待服務回覆逾時。尚不能確定操作結果，請先更新工作與產物紀錄；畫面逾時不代表後端工作已取消。');throw e}
 finally{clearTimeout(timeout);signal?.removeEventListener('abort',abort)}
}
export const errorMessage=(e:unknown)=>e instanceof Error?e.message:String(e);
export const stateLabel=(value:unknown)=>({queued:'排隊中',running:'執行中',cancelling:'取消中',cancelled:'已取消',succeeded:'已完成',completed:'已完成',failed:'失敗',pending:'待處理',available:'可用',not_integrated:'未接入'} as Record<string,string>)[String(value)]||String(value||'未知');
export const numberText=(value:unknown,digits=2)=>typeof value==='number'&&Number.isFinite(value)?new Intl.NumberFormat('zh-TW',{maximumFractionDigits:digits}).format(value):'—';
export const pct=(value:unknown)=>typeof value==='number'&&Number.isFinite(value)?`${numberText(value*100,2)}%`:'—';
export function downloadRecord(name:string,data:unknown){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
