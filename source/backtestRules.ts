export type Candle={date:string;open:number;high:number;low:number;close:number;ewma_forecast_pct:number|null};
export type Trade={signal:string;entry:string;exit:string;buy:number;sell:number;net:number;start:number;end:number};
export type Data={candles:Candle[];price_source:string;stock_name?:string|null};
export type Strategy='ewma'|'rsi'|'breakout'|'macd'|'smc';
export type SmcEvent={index:number;knownAt:number;kind:'SH'|'SL'|'HH'|'LH'|'HL'|'LL'|'BOS_UP'|'CHOCH_UP'|'BOS_DOWN'|'CHOCH_DOWN'|'SWEEP_HIGH'|'SWEEP_LOW'|'EQH'|'EQL'|'ENTRY_UP';level:number;from?:number};
export type SmcZone={kind:'OB_UP'|'OB_DOWN'|'FVG_UP'|'FVG_DOWN';start:number;knownAt:number;low:number;high:number;mitigatedAt:number|null};
export type SmcAnalysis={events:SmcEvent[];zones:SmcZone[]};

/**
 * Rule-based SMC interpretation. Swings are only confirmed after `span` bars
 * on the right have closed. BOS/CHoCH signals occur on the confirming close.
 * These are explicit chart heuristics, not a canonical SMC standard.
 */
export function analyzeSmc(c:Candle[],span=2):SmcAnalysis{
 const n=Math.max(2,Math.min(5,Math.floor(span))),events:SmcEvent[]=[],zones:SmcZone[]=[];
 type Pivot={index:number;price:number};let lastHigh:Pivot|null=null,lastLow:Pivot|null=null,trend=0;
 const highs:Pivot[]=[],lows:Pivot[]=[];
 const addOb=(kind:'OB_UP'|'OB_DOWN',from:number,to:number)=>{
  const start=Math.max(from,to-30);let candidate=-1;
  for(let k=to-1;k>=start;k--){if(kind==='OB_UP'?c[k].close<c[k].open:c[k].close>c[k].open){candidate=k;break}}
  if(candidate<0)return;
  const bar=c[candidate];let mitigatedAt:number|null=null;
  for(let k=to+1;k<c.length;k++){if(kind==='OB_UP'?c[k].low<=bar.high&&c[k].high>=bar.low:c[k].high>=bar.low&&c[k].low<=bar.high){mitigatedAt=k;break}}
  zones.push({kind,start:candidate,knownAt:to,low:bar.low,high:bar.high,mitigatedAt});
 };
 for(let i=0;i<c.length;i++){
  // A pivot at p becomes knowable only when the right-hand confirmation bars close.
  const p=i-n;
  if(p>=n){
   const left=c.slice(p-n,p),right=c.slice(p+1,i+1),bar=c[p];
   const isHigh=left.every(x=>bar.high>x.high)&&right.every(x=>bar.high>x.high);
   const isLow=left.every(x=>bar.low<x.low)&&right.every(x=>bar.low<x.low);
   if(isHigh){const pivot={index:p,price:bar.high};events.push({index:p,knownAt:i,kind:'SH',level:bar.high});const prior=highs.at(-1);if(prior){events.push({index:p,knownAt:i,kind:pivot.price>prior.price?'HH':'LH',level:bar.high});if(p-prior.index<=40&&Math.abs(pivot.price-prior.price)/Math.max(prior.price,pivot.price)<=.002)events.push({index:i,knownAt:i,kind:'EQH',level:(pivot.price+prior.price)/2,from:prior.index});}highs.push(pivot);lastHigh=pivot;}
   if(isLow){const pivot={index:p,price:bar.low};events.push({index:p,knownAt:i,kind:'SL',level:bar.low});const prior=lows.at(-1);if(prior){events.push({index:p,knownAt:i,kind:pivot.price>prior.price?'HL':'LL',level:bar.low});if(p-prior.index<=40&&Math.abs(pivot.price-prior.price)/Math.max(prior.price,pivot.price)<=.002)events.push({index:i,knownAt:i,kind:'EQL',level:(pivot.price+prior.price)/2,from:prior.index});}lows.push(pivot);lastLow=pivot;}
  }
  // Three-candle imbalance (fair value gap).
  if(i>=2){
   if(c[i].low>c[i-2].high){let mitigatedAt:number|null=null;for(let k=i+1;k<c.length;k++)if(c[k].low<=c[i-2].high){mitigatedAt=k;break}zones.push({kind:'FVG_UP',start:i-2,knownAt:i,low:c[i-2].high,high:c[i].low,mitigatedAt})}
   if(c[i].high<c[i-2].low){let mitigatedAt:number|null=null;for(let k=i+1;k<c.length;k++)if(c[k].high>=c[i-2].low){mitigatedAt=k;break}zones.push({kind:'FVG_DOWN',start:i-2,knownAt:i,low:c[i].high,high:c[i-2].low,mitigatedAt})}
  }
  if(i===0)continue;
  // Wick through a confirmed swing followed by a close back inside = liquidity sweep.
  if(lastHigh&&c[i].high>lastHigh.price&&c[i].close<lastHigh.price)events.push({index:i,knownAt:i,kind:'SWEEP_HIGH',level:lastHigh.price});
  if(lastLow&&c[i].low<lastLow.price&&c[i].close>lastLow.price)events.push({index:i,knownAt:i,kind:'SWEEP_LOW',level:lastLow.price});
  if(lastHigh&&c[i-1].close<=lastHigh.price&&c[i].close>lastHigh.price){
   const kind=trend<0?'CHOCH_UP':'BOS_UP';events.push({index:i,knownAt:i,kind,level:lastHigh.price,from:lastHigh.index});addOb('OB_UP',lastHigh.index,i);trend=1;lastHigh=null;
  }
  if(lastLow&&c[i-1].close>=lastLow.price&&c[i].close<lastLow.price){
   const kind=trend>0?'CHOCH_DOWN':'BOS_DOWN';events.push({index:i,knownAt:i,kind,level:lastLow.price,from:lastLow.index});addOb('OB_DOWN',lastLow.index,i);trend=-1;lastLow=null;
  }
 }
 // Long setup: sell-side liquidity sweep, confirmed bullish structure break,
 // then a later retest of the new bullish OB/FVG. Entry is signalled at that
 // retest close and filled by backtest() at the next session open.
 const sweeps=events.filter(e=>e.kind==='SWEEP_LOW');
 for(const br of events.filter(e=>e.kind==='BOS_UP'||e.kind==='CHOCH_UP')){
  if(!sweeps.some(s=>s.index<=br.index&&br.index-s.index<=10))continue;
  const candidates=zones.filter(z=>z.kind==='OB_UP'||z.kind==='FVG_UP').filter(z=>z.knownAt>=br.index&&z.knownAt<br.index+20);
  for(let i=br.index+1;i<Math.min(c.length,br.index+21);i++){
   const hit=candidates.find(z=>z.knownAt<i&&c.slice(z.knownAt+1,i).every(x=>x.close>=z.low)&&c[i].low<=z.high&&c[i].high>=z.low&&c[i].close>=z.low);
   if(hit){events.push({index:i,knownAt:i,kind:'ENTRY_UP',level:hit.low,from:br.index});break}
  }
 }
 return {events,zones};
}
function macdAt(c:Candle[],i:number){if(i<34)return null;let fast=c[0].close,slow=fast,signal=0,prev=0,cur=0;for(let j=1;j<=i;j++){fast+=2/13*(c[j].close-fast);slow+=2/27*(c[j].close-slow);const line=fast-slow;signal+=2/10*(line-signal);prev=cur;cur=line-signal}return {prev,cur}}
function signalAt(c:Candle[],i:number,strategy:Strategy,threshold:number){
 if(strategy==='macd'){const m=macdAt(c,i);return m!=null&&m.prev<=0&&m.cur>0}
 if(strategy==='smc')return false;
 if(strategy==='ewma'){const a=c[i-1]?.ewma_forecast_pct,b=c[i]?.ewma_forecast_pct;return a!=null&&b!=null&&a>threshold&&b<=threshold}
 if(strategy==='breakout'){if(i<20)return false;return c[i].close>Math.max(...c.slice(i-20,i).map(x=>x.high))}
 if(i<15)return false;const rsi=(end:number)=>{let gain=0,loss=0;for(let j=end-13;j<=end;j++){const d=c[j].close-c[j-1].close;gain+=Math.max(0,d);loss+=Math.max(0,-d)}return loss===0?(gain===0?50:100):100-100/(1+gain/loss)};return rsi(i-1)<threshold&&rsi(i)>=threshold;
}
export type ExitStrategy='rsi'|'ewma'|'breakdown'|'time'|'macd'|'smc';
function exitSignal(c:Candle[],i:number,strategy:ExitStrategy,threshold:number){
 if(strategy==='smc')return false;
 if(strategy==='macd'){const m=macdAt(c,i);return m!=null&&m.prev>=0&&m.cur<0}
 if(strategy==='ewma'){const a=c[i-1]?.ewma_forecast_pct,b=c[i]?.ewma_forecast_pct;return a!=null&&b!=null&&a<threshold&&b>=threshold}
 if(strategy==='breakdown'){return i>=20&&c[i].close<Math.min(...c.slice(i-20,i).map(x=>x.low))}
 if(strategy==='time'||i<15)return false;
 const rsi=(end:number)=>{let gain=0,loss=0;for(let j=end-13;j<=end;j++){const d=c[j].close-c[j-1].close;gain+=Math.max(0,d);loss+=Math.max(0,-d)}return loss===0?(gain===0?50:100):100-100/(1+gain/loss)};
 return rsi(i-1)>threshold&&rsi(i)<=threshold;
}
export function backtest(c:Candle[],threshold:number,holding:number,fee:number,tax:number,slip:number,strategy:Strategy,exitStrategy:ExitStrategy,exitThreshold:number){
 const trades:Trade[]=[],smc=strategy==='smc'||exitStrategy==='smc'?analyzeSmc(c,strategy==='smc'?threshold:2):null;let next=0,unfinished=0;
 const hasSmcEvent=(i:number,kinds:SmcEvent['kind'][])=>!!smc?.events.some(e=>e.index===i&&kinds.includes(e.kind));
 for(let i=2;i<c.length;i++){
  const entrySignal=strategy==='smc'?hasSmcEvent(i-1,['ENTRY_UP']):signalAt(c,i-1,strategy,threshold);
  if(i<next||!entrySignal)continue;
  let end=-1;
  if(exitStrategy==='time'){if(i+holding<c.length)end=i+holding}
  else for(let j=i;j<c.length-1;j++){const exit=exitStrategy==='smc'?hasSmcEvent(j,['BOS_DOWN','CHOCH_DOWN']):exitSignal(c,j,exitStrategy,exitThreshold);if(exit){end=j+1;break}}
  if(end<0){unfinished=1;break}
  const buy=c[i].open*(1+slip/10000),sell=c[end].open*(1-slip/10000),net=(sell*(1-fee/100-tax/100))/(buy*(1+fee/100))-1;
  trades.push({signal:c[i-1].date,entry:c[i].date,exit:c[end].date,buy,sell,net,start:i,end});next=end+1;
 }
 return {trades,unfinished};
}
