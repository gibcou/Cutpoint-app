import React from 'react';
import { C } from '../data';
import { Card, Metric, PageHeader, SectionHead } from '../components';

export default function ClientDashboard({ setScreen }) {
  return (
    <div>
      <div style={{background:C.dark,margin:"-16px -16px 16px",padding:"20px 16px 16px",borderBottom:`2px solid ${C.gold}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:10,color:C.gold,fontWeight:600,letterSpacing:1,textTransform:"uppercase"}}>CutPoint</div>
            <div style={{fontSize:20,fontWeight:800,color:C.white,fontFamily:"Georgia,serif"}}>Phosphene VFX</div>
            <div style={{fontSize:11,color:C.g500,marginTop:2}}>phosphene.tv · Managed by Alex K.</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:10,color:C.g500}}>Retainer</div>
            <div style={{fontSize:16,fontWeight:800,color:C.gold}}>$5,000/mo</div>
          </div>
        </div>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        <Metric label="Site Score" value="98" sub="Excellent" color={C.green} />
        <Metric label="Uptime" value="99.9%" color={C.green} />
        <Metric label="Updates" value="3/8" color={C.gold} />
      </div>
      <button onClick={()=>setScreen("client_request")} style={{width:"100%",background:C.gold,color:C.dark,border:"none",borderRadius:10,padding:"13px 0",fontSize:13,fontWeight:800,cursor:"pointer",marginBottom:14}}>+ Submit Update Request</button>
      <SectionHead title="Recent Activity" />
      {[
        {icon:"✅",text:"Homepage showreel updated",time:"Today"},
        {icon:"📊",text:"May 2026 report delivered",time:"Jun 1"},
        {icon:"🚀",text:"Speed score improved 94 → 98",time:"May 28"},
        {icon:"✍️",text:"Retainer agreement signed",time:"Jan 1"},
      ].map((a,i)=>(
        <Card key={i} style={{padding:"9px 14px",display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:16}}>{a.icon}</span>
          <div style={{flex:1}}>
            <div style={{fontSize:12,fontWeight:600}}>{a.text}</div>
            <div style={{fontSize:10,color:C.g500}}>{a.time}</div>
          </div>
        </Card>
      ))}
    </div>
  );
}
