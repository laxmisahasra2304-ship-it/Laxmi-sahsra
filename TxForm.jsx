import { useState } from 'react';
import { todayS, validDate, r2, CATS, uid } from '../utils.js';
import { Ic } from './ui.jsx';

export function TxForm({edit,onSave,onCancel}){
  const blank={date:todayS(),type:'out',cat:'',amt:'',note:''};
  const [f,setF]=useState(edit?{date:edit.date,type:edit.type,cat:edit.cat,amt:String(edit.amt),note:edit.note||''}:blank);
  const [e,setE]=useState({});
  const set=(k,v)=>setF(p=>({...p,[k]:v,...(k==='type'?{cat:''}:{})}));
  const submit=()=>{const er={},a=Number(f.amt.trim());
    if(!f.date)er.date='Please choose a date.';else if(!validDate(f.date))er.date='That is not a valid date.';else if(f.date>todayS())er.date='Future dates are not allowed.';
    if(!f.cat)er.cat='Please pick a category.';
    if(!f.amt.trim())er.amt='Please enter an amount.';else if(isNaN(a))er.amt='Amount must be a number.';else if(a<=0)er.amt='Amount must be greater than ₹0.';else if(a>10000000)er.amt='Amount is too large.';else if(Math.round(a*100)/100!==a)er.amt='Use at most 2 decimal places.';
    if(f.note.length>100)er.note='Keep the note under 100 characters.';
    setE(er);if(Object.keys(er).length)return;
    onSave({...(edit||{}),id:edit?edit.id:uid(),date:f.date,type:f.type,cat:f.cat,amt:r2(a),note:f.note.trim()});
    if(!edit){setF(blank)}};
  return <div className="card fade mx-auto max-w-xl"><h2 className="mb-4 text-lg font-bold">{edit?'Edit transaction':'Add a transaction'}</h2><div className="space-y-4">
    <div className="grid grid-cols-2 gap-2">{[['in','Money In','Plus'],['out','Money Out','Minus']].map(([v,l])=><button key={v} onClick={()=>set('type',v)} className="btn" style={f.type===v?{background:v==='in'?'var(--mintink)':'var(--red)',color:'#fff'}:{}}><Ic n={v==='in'?'ArrowDownLeft':'ArrowUpRight'} s={16}/>{l}</button>)}</div>
    <div><label className="lbl">Date</label><input type="date" className="inp" max={todayS()} value={f.date} onChange={x=>set('date',x.target.value)}/>{e.date&&<div className="err">{e.date}</div>}</div>
    <div><label className="lbl">Category</label><select className="inp" value={f.cat} onChange={x=>set('cat',x.target.value)}><option value="">Select a category…</option>{CATS[f.type].map(c=><option key={c}>{c}</option>)}</select>{e.cat&&<div className="err">{e.cat}</div>}</div>
    <div><label className="lbl">Amount (₹)</label><input className="inp" inputMode="decimal" placeholder="e.g. 150" value={f.amt} onChange={x=>set('amt',x.target.value)}/>{e.amt&&<div className="err">{e.amt}</div>}</div>
    <div><label className="lbl">Note (optional)</label><input className="inp" maxLength={120} placeholder="What was this for?" value={f.note} onChange={x=>set('note',x.target.value)}/>{e.note&&<div className="err">{e.note}</div>}</div>
    <div className="flex gap-2"><button className="btn btn-p flex-1" onClick={submit}><Ic n="Check" s={16}/>{edit?'Save changes':'Save transaction'}</button>{edit&&<button className="btn" onClick={onCancel}>Cancel</button>}</div></div></div>}
