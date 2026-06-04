import React, { useState } from 'react';
import { C } from '../data';
import { BackBtn, Badge, Card, PageHeader } from '../components';

export default function ClientContracts() {
  const [signing,setSigning]=useState(false);const [done,setDone]=useState(false);
  if(done) return (
    <div style={{textAlign:"center",padding:"60px 20px"}}>
      <div style={{fontSize:48,marginBottom:16}}>✅</div>
      <div style={{fontSize:18,fontWeight:800,fontFamily:"Georgia,serif",marginBottom:8}}>Contract Signed</div>
      <div style={{fontSize:12,color:C.g500,marginBottom:24}}>Saved in your app and emailed to you.</div>
      <button onClick={()=>{setDone(false);setSigning(false);}} style={{background:C.gold,color:C.dark,border:"none",borderRadius:8,padding:"10px 24px",fontSize:12,fontWeight:700,cursor:"pointer"}}>Done</button>
    </div>
  );
  if(signing) return (
    <div>
      <BackBtn onClick={()=>setSigning(false)} />
      <PageHeader eyebrow="Contract" title="Review & Sign" />
      <Card style={{padding:14,marginBottom:14,background:C.g100}}>
        <div style={{fontSize:11,color:C.g500,fontFamily:"Georgia,serif",lineHeight:1.8}}>
          <div style={{fontWeight:700,fontSize:13,color:C.dark,marginBottom:8}}>CUTPOINT MONTHLY RETAINER AGREEMENT</div>
          This Monthly Retainer Agreement is entered into between CutPoint LLC and Phosphene VFX effective January 1, 2027. Monthly Fee: $5,500 USD for 12 months. Early termination requires payment of remaining balance within 15 days. Full rebuild = $10,000 separate fee...
        </div>
      </Card>
      <div style={{marginBottom:14}}>
        <div style={{fontSize:12,fontWeight:700,marginBottom:6}}>Sign Here</div>
        <div style={{border:`2px dashed ${C.gold}`,borderRadius:8,height:80,display:"flex",alignItems:"center",justifyContent:"center",background:C.g100}}><span style={{fontSize:11,color:C.g500}}>Draw your signature</span></div>
      </div>
      <button onClick={()=>setDone(true)} style={{width:"100%",background:C.gold,color:C.dark,border:"none",borderRadius:10,padding:"13px 0",fontSize:13,fontWeight:800,cursor:"pointer"}}>✍️ Sign & Submit</button>
    </div>
  );
  return (
    <div>
      <PageHeader eyebrow="Contracts" title="Agreements" />
      {[
        {name:"2026 Retainer Agreement",period:"Jan 1 – Dec 31, 2026",status:"active",fee:"$5,000/mo"},
        {name:"2025 Retainer Agreement",period:"Jan 1 – Dec 31, 2025",status:"expired",fee:"$4,500/mo"},
      ].map((c,i)=>(
        <Card key={i} style={{padding:"12px 14px"}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
            <div><div style={{fontSize:12,fontWeight:700}}>{c.name}</div><div style={{fontSize:10,color:C.g500}}>{c.period} · {c.fee}</div></div>
            <Badge label={c.status} color={c.status==="active"?"green":"gray"} />
          </div>
          <button style={{width:"100%",background:C.g100,color:C.dark,border:"none",borderRadius:6,padding:"7px 0",fontSize:11,fontWeight:600,cursor:"pointer"}}>⬇ Download PDF</button>
        </Card>
      ))}
      <Card style={{padding:"12px 14px",border:`1px solid ${C.gold}`,background:"#FFF8E1",cursor:"pointer"}} onClick={()=>setSigning(true)}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
          <div><div style={{fontSize:12,fontWeight:700}}>2027 Renewal Agreement</div><div style={{fontSize:10,color:C.g500}}>Jan 1 – Dec 31, 2027 · $5,500/mo</div></div>
          <Badge label="Pending Signature" color="gold" />
        </div>
        <button style={{width:"100%",background:C.gold,color:C.dark,border:"none",borderRadius:6,padding:"7px 0",fontSize:11,fontWeight:700,cursor:"pointer"}}>✍️ Review & Sign</button>
      </Card>
    </div>
  );
}
