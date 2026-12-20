// All monetary quantities are IDR billion; volume is thousand tonnes.
export const MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const PERIODS=["FY 2026","Q1 2026","Q2 2026","Q3 2026","Q4 2026"] as const;
export type Period=typeof PERIODS[number];
export type Balance={cash:number;ar:number;inventory:number;ppe:number;ap:number;debt:number;equity:number};
export const assets=(b:Balance)=>b.cash+b.ar+b.inventory+b.ppe;
export const liabilities=(b:Balance)=>b.ap+b.debt;
export const OPEN:Balance={cash:48,ar:27,inventory:24,ppe:196,ap:22,debt:84,equity:189};
export const sum=(xs:number[])=>xs.reduce((a,b)=>a+b,0);
const avg=(a:number,b:number)=>(a+b)/2;
export const ratio=(n:number,d:number)=>d===0?0:n/d;
export const COSTS=["Raw materials","Energy & production","Logistics & distribution","Sales & marketing","Administration"] as const;
export const records=MONTHS.map((month,i)=>{
 const volume=[34,32,35,38,39,36,42,43,45,46,48,51][i];
 const revenue=volume*(0.92+i*0.004);
 const costs=[volume*0.275,volume*(0.29-i*0.0015),volume*0.105,volume*0.038,1.35+i*0.025];
 const cogs=sum(costs.slice(0,3)),opex=sum(costs.slice(3)),gross=revenue-cogs,ebitda=gross-opex;
 const depreciation=1.35,interest=0.47,tax=Math.max(0,(ebitda-depreciation-interest)*0.22);
 const net=ebitda-depreciation-interest-tax;
 const budgetRevenue=(35+i*1.2)*0.94,budgetCogs=budgetRevenue*0.69,budgetOpex=budgetRevenue*0.085;
 return {month,i,volume,revenue,costs,cogs,opex,gross,ebitda,depreciation,interest,tax,net,budgetRevenue,budgetCogs,budgetOpex,budgetEbitda:budgetRevenue-budgetCogs-budgetOpex};
});
export type Month = typeof records[number] & {opening:Balance;closing:Balance;cfo:number;cfi:number;cff:number;capex:number;dividend:number;debtChange:number;purchases:number};
export const ledger:Month[]=records.reduce<Month[]>((rows,r)=>{
 const opening=rows.at(-1)?.closing??OPEN;
 const ar=r.revenue*.87,inventory=r.cogs*.98,ap=r.cogs*.78;
 const capex=[2.5,3.2,5,2.4,3.1,4.5,4.8,2.8,4,5.5,3.6,7][r.i],debtChange=r.i===5?8:-1.15,dividend=r.i===11?6:0;
 const cfo=r.net+r.depreciation-(ar-opening.ar)-(inventory-opening.inventory)+(ap-opening.ap);
 const cfi=-capex,cff=debtChange-dividend;
 const closing={cash:opening.cash+cfo+cfi+cff,ar,inventory,ap,ppe:opening.ppe+capex-r.depreciation,debt:opening.debt+debtChange,equity:opening.equity+r.net-dividend};
 return [...rows,{...r,opening,closing,cfo,cfi,cff,capex,dividend,debtChange,purchases:r.cogs+(inventory-opening.inventory)}];
},[]);
export function selectPeriod(period:Period){const q=PERIODS.indexOf(period);return q===0?ledger:ledger.slice((q-1)*3,q*3)}
export function summarize(period:Period){
 const rows=selectPeriod(period),first=rows[0],last=rows.at(-1)!,opening=first.opening,closing=last.closing;
 const total=(k:keyof Month)=>sum(rows.map(r=>Number(r[k])));
 const revenue=total("revenue"),cogs=total("cogs"),opex=total("opex"),gross=total("gross"),ebitda=total("ebitda"),net=total("net"),volume=total("volume"),purchases=total("purchases");
 const days=sum(rows.map(r=>new Date(Date.UTC(2026,r.i+1,0)).getUTCDate()));
 const dso=ratio(avg(opening.ar,closing.ar),revenue)*days,dio=ratio(avg(opening.inventory,closing.inventory),cogs)*days,dpo=ratio(avg(opening.ap,closing.ap),purchases)*days;
 return {rows,opening,closing,revenue,cogs,opex,gross,ebitda,net,volume,days, purchases,depreciation:total("depreciation"),interest:total("interest"),tax:total("tax"),cfo:total("cfo"),cfi:total("cfi"),cff:total("cff"),capex:total("capex"),debtChange:total("debtChange"),dividend:total("dividend"),budgetRevenue:total("budgetRevenue"),budgetCogs:total("budgetCogs"),budgetOpex:total("budgetOpex"),budgetEbitda:total("budgetEbitda"),costs:COSTS.map((name,i)=>({name,value:sum(rows.map(r=>r.costs[i]))})),roa:ratio(net,avg(assets(opening),assets(closing))),roe:ratio(net,avg(opening.equity,closing.equity)),current:ratio(closing.cash+closing.ar+closing.inventory,closing.ap),der:ratio(liabilities(closing),closing.equity),dso,dio,dpo,ccc:dso+dio-dpo};
}
export const forecast=(growth:number,cogsPct:number,opexPct:number)=>{
 const base=summarize("FY 2026");return base.rows.map(r=>{const revenue=r.revenue*(1+growth/100),cogs=revenue*cogsPct/100,opex=revenue*opexPct/100,ebitda=revenue-cogs-opex,ebt=ebitda-r.depreciation-r.interest,net=ebt-Math.max(0,ebt*.22);return {month:r.month,revenue,cogs,opex,ebitda,net,actual:r.revenue}});
};
export const SCENARIOS=[{name:"Pessimistic",growth:-8,cogs:74,opex:10},{name:"Base case",growth:8,cogs:68,opex:9},{name:"Optimistic",growth:16,cogs:64,opex:8}];
export const npv=(rate:number,flows:number[])=>sum(flows.map((v,i)=>v/(1+rate)**i));
// Conventional projects: one initial outflow and nonnegative subsequent flows.
export function irr(flows:number[]):number|null{
 if(flows[0]>=0||flows.slice(1).some(x=>x<0)||!flows.slice(1).some(x=>x>0))return null;
 let lo=-.9999,hi=1;while(npv(hi,flows)>0&&hi<1e6)hi*=2;if(npv(lo,flows)<0||npv(hi,flows)>0)return null;
 for(let i=0;i<150;i++){const m=(lo+hi)/2;if(npv(m,flows)>0)lo=m;else hi=m}return (lo+hi)/2;
}
export function payback(flows:number[]):number|null{if(flows[0]>=0)return null;let balance=flows[0];for(let i=1;i<flows.length;i++){if(balance+flows[i]>=0&&flows[i]>0)return i-1+(-balance/flows[i]);balance+=flows[i]}return null}
export const money=(n:number)=>"Rp "+n.toLocaleString("en-US",{minimumFractionDigits:1,maximumFractionDigits:1})+" B";
export const num=(n:number,d=1)=>n.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
export const pct=(n:number)=>num(n*100)+"%";
