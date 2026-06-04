import React from 'react';
import { C } from './data';

export function Badge({ label, color="gray" }) {
  const m = { green:{bg:C.greenL,text:C.green}, red:{bg:C.redL,text:C.red}, gold:{bg:"#FFF8E1",text:"#8B6914"}, blue:{bg:C.blueL,text:C.blue}, gray:{bg:C.g200,text:C.g700}, purple:{bg:C.purpleL,text:C.purple} };
  const s = m[color]||m.gray;
  return <span style={{background:s.bg,color:s.text,fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:20,letterSpacing:.5,textTransform:"uppercase"}}>{label}</span>;
}

export function Card({ children, style={}, onClick }) {
  return <div onClick={onClick} style={{background:C.white,borderRadius:12,border:`1px solid ${C.g200}`,padding:16,marginBottom:10,cursor:onClick?"pointer":"default",...style}}>{children}</div>;
}

export function Metric({ label, value, sub, color=C.dark }) {
  return (
    <div style={{background:C.white,border:`1px solid ${C.g200}`,borderRadius:10,padding:"12px 14px",flex:1}}>
      <div style={{fontSize:10,color:C.g500,fontWeight:600,textTransform:"uppercase",letterSpacing:.5,marginBottom:4}}>{label}</div>
      <div style={{fontSize:22,fontWeight:800,color,fontFamily:"Georgia,serif"}}>{value}</div>
      {sub&&<div style={{fontSize:10,color:C.g500,marginTop:2}}>{sub}</div>}
    </div>
  );
}

export function SectionHead({ title, action, onAction }) {
  return (
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
      <div style={{fontSize:13,fontWeight:700,color:C.dark,fontFamily:"Georgia,serif"}}>{title}</div>
      {action&&<button onClick={onAction} style={{fontSize:11,color:C.gold,background:"none",border:"none",cursor:"pointer",fontWeight:600}}>{action}</button>}
    </div>
  );
}

export function ProgressBar({ used, max }) {
  const pct = Math.min((used/max)*100,100);
  const color = pct>=87?C.red:pct>=62?C.gold:C.green;
  return <div style={{height:4,background:C.g200,borderRadius:2,overflow:"hidden"}}><div style={{height:"100%",width:`${pct}%`,background:color,borderRadius:2,transition:"width .3s"}}/></div>;
}

export function BackBtn({ label="← Back", onClick }) {
  return <button onClick={onClick} style={{background:"none",border:"none",color:C.gold,cursor:"pointer",fontSize:12,padding:"0 0 12px",fontWeight:600,display:"block"}}>{label}</button>;
}

export function PageHeader({ eyebrow, title, sub }) {
  return (
    <div style={{background:C.dark,margin:"-16px -16px 16px",padding:"20px 16px 16px",borderBottom:`2px solid ${C.gold}`}}>
      {eyebrow&&<div style={{fontSize:10,color:C.gold,fontWeight:600,letterSpacing:1,textTransform:"uppercase"}}>{eyebrow}</div>}
      <div style={{fontSize:20,fontWeight:800,color:C.white,fontFamily:"Georgia,serif"}}>{title}</div>
      {sub&&<div style={{fontSize:11,color:C.g500,marginTop:2}}>{sub}</div>}
    </div>
  );
}

export function InfoRow({ icon, label, value }) {
  return (
    <Card style={{padding:"10px 14px",display:"flex",alignItems:"center",gap:12}}>
      <span style={{fontSize:18}}>{icon}</span>
      <div style={{flex:1}}>
        <div style={{fontSize:10,color:C.g500,fontWeight:600,textTransform:"uppercase",letterSpacing:.5}}>{label}</div>
        <div style={{fontSize:12,fontWeight:700,color:C.dark}}>{value}</div>
      </div>
    </Card>
  );
}
