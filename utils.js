import { useState, useEffect } from 'react';

export const pad=n=>String(n).padStart(2,'0');
export const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
export const parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
export const todayS=()=>ymd(new Date());
export const addDays=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return ymd(d)};
export const diffDays=(a,b)=>Math.round((parse(a)-parse(b))/864e5);
export const validDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&ymd(parse(s))===s;
export const r2=n=>Math.round(n*100)/100;
export const inr=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:Number.isInteger(r2(n))?0:2,maximumFractionDigits:2}).format(r2(n));
export const fd=s=>parse(s).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
export const sum=a=>r2(a.reduce((s,t)=>s+t.amt,0));
export const inR=(t,a,b)=>t.date>=a&&t.date<=b;
export const CATS={in:['Pocket Money','Gifts','Rewards','Other Income'],out:['Food & Snacks','Travel','Books & Education','Entertainment','Shopping','Other Expenses']};
export const COL={'Food & Snacks':'#E59A3B','Travel':'#3B8EA5','Books & Education':'#6B5CA5','Entertainment':'#D1607A','Shopping':'#2B6A50','Other Expenses':'#8A9A91'};
export const uid=()=>Date.now()*1000+Math.floor(Math.random()*1000);
export function sampleData(){
  const t=todayS(),mk=(o,type,cat,amt,note)=>({id:uid()+o,date:addDays(t,-o),type,cat,amt,note,s:true});
  return [mk(29,'in','Pocket Money',1500,'Monthly pocket money'),mk(22,'in','Gifts',500,'Birthday gift from uncle'),mk(14,'in','Rewards',300,'Quiz competition prize'),mk(3,'in','Pocket Money',800,'Weekly top-up'),
  mk(27,'out','Food & Snacks',120,'Canteen lunch'),mk(25,'out','Books & Education',250,'Notebooks and pens'),mk(21,'out','Travel',80,'Bus pass top-up'),mk(18,'out','Entertainment',150,'Movie with friends'),mk(15,'out','Food & Snacks',90,'Samosas and chai'),mk(11,'out','Shopping',200,'Backpack repair'),mk(9,'out','Food & Snacks',110,'Snacks after school'),mk(6,'out','Travel',60,'Auto fare'),mk(5,'out','Food & Snacks',140,'Pizza share'),mk(4,'out','Entertainment',100,'Game store credit'),mk(2,'out','Food & Snacks',70,'Juice and chips'),mk(1,'out','Books & Education',180,'Reference book')];
}
export function useLS(k,init,ok){
  const [v,setV]=useState(()=>{try{const s=localStorage.getItem(k);if(s!==null){const p=JSON.parse(s);if(!ok||ok(p))return p}}catch(e){}return typeof init==='function'?init():init});
  useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},[k,v]);
  return [v,setV];
}
export function goalCalc(goal,saved){
  if(!goal)return null;
  const rem=r2(Math.max(0,goal.target-saved)),pct=Math.min(100,saved/goal.target*100),days=diffDays(goal.date,todayS());
  return {rem,pct,days,done:rem===0,saved:Math.min(saved,goal.target)};
}
export function buildAlerts(tx,goal,g,budget){
  const A=[],T=todayS(),ex=tx.filter(t=>t.type==='out');
  if(!goal)A.push({k:'info',t:'Set a savings goal to get a daily savings recommendation.'});
  else if(g.done)A.push({k:'good',t:`Goal reached! You have saved ${inr(goal.target)} for “${goal.name}”.`});
  else if(g.days<0)A.push({k:'warn',t:`Your deadline for “${goal.name}” has passed. You are still ${inr(g.rem)} short — update the date or keep saving.`});
  else if(g.days===0)A.push({k:'warn',t:`Your goal deadline is today and you still need ${inr(g.rem)}.`});
  else A.push({k:'info',t:`Save ${inr(Math.ceil(g.rem/g.days))} per day to reach your goal in ${g.days} day${g.days===1?'':'s'}.`});
  const tot=sum(ex);
  if(tot>0){const by={};ex.forEach(t=>by[t.cat]=(by[t.cat]||0)+t.amt);const [c,v]=Object.entries(by).sort((a,b)=>b[1]-a[1])[0];
    A.push({k:'info',t:`${c} accounts for ${Math.round(v/tot*100)}% of your total spending (${inr(v)} of ${inr(tot)}).`});}
  const cur=sum(ex.filter(t=>inR(t,addDays(T,-6),T))),prev=sum(ex.filter(t=>inR(t,addDays(T,-13),addDays(T,-7))));
  if(prev>0&&cur>prev)A.push({k:'warn',t:`Spending is up ${Math.round((cur-prev)/prev*100)}% versus the previous 7 days (${inr(cur)} vs ${inr(prev)}).`});
  else if(prev>0&&cur<prev)A.push({k:'good',t:`Nice! Spending is down ${Math.round((prev-cur)/prev*100)}% versus the previous 7 days.`});
  if(ex.length){const last=ex.reduce((m,t)=>t.date>m?t.date:m,'0'),gap=diffDays(T,last);if(gap>=3)A.push({k:'info',t:`You have not recorded an expense for ${gap} days. Remember to log your spending.`});}
  if(goal&&!g.done&&g.pct>=75)A.push({k:'good',t:`You are close! Only ${inr(g.rem)} left to reach “${goal.name}”.`});
  CATS.out.forEach(c=>{const w=sum(ex.filter(t=>t.cat===c&&inR(t,addDays(T,-6),T))),u=sum(ex.filter(t=>t.cat===c&&inR(t,addDays(T,-27),addDays(T,-7))))/3;
    if(u>0&&w>u*1.5&&w-u>=50)A.push({k:'warn',t:`You spent ${inr(w)} on ${c} this week — more than your usual ${inr(u)} a week.`});});
  if(budget>0){const m=sum(ex.filter(t=>t.date.slice(0,7)===T.slice(0,7)));if(m>budget)A.push({k:'warn',t:`You are ${inr(m-budget)} over your monthly budget.`});else if(m>=budget*.8)A.push({k:'warn',t:`You have used ${Math.round(m/budget*100)}% of your monthly budget.`});}
  return A;
}
export const okTx=a=>Array.isArray(a)&&a.every(t=>t&&validDate(t.date||'')&&(t.type==='in'||t.type==='out')&&typeof t.amt==='number'&&t.amt>0&&typeof t.cat==='string'&&Number.isFinite(t.id));
export const okGoal=g=>g===null||!!(g&&typeof g.name==='string'&&typeof g.target==='number'&&g.target>0&&validDate(g.date||''));
export const okNum=n=>typeof n==='number'&&n>=0;
export const okObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o)&&Object.values(o).every(v=>typeof v==='number'&&v>0);
export const okCh=c=>c===null||!!(c&&[7,15,30].includes(c.days)&&typeof c.target==='number'&&c.target>0&&validDate(c.start||''));
export const okPr=p=>!!p&&['system','light','dark'].includes(p.theme);
export const numIn=s=>{const n=Number(String(s).trim());return String(s).trim()&&!isNaN(n)&&n>0&&n<=10000000?r2(n):null};
