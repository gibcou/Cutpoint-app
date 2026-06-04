import React from 'react';
import { C } from '../data';
import { BackBtn, Card, Metric, PageHeader, ProgressBar } from '../components';

export default function EmployeeClientPortal({ client, setScreen }) {
  return (
    <div>
      <BackBtn label="← My Clients" onClick={()=>setScreen("emp_my_clients")} />
      <div style={{background:C.dark,margin:"-16px -16px 16px",padding:"20px 16px 16px",borderBottom:`2px solid ${C.gold}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:10,color:C.gold,fontWeight:600,letterSpacing:1,textTransform:"uppercase"}}>Client Portal View</div>
            <div style={{fontSize:20,fontWeight:800,color:C.white,fontFamily:"Georgia,serif"}}>{client.name}</div>
            <div style={{fontSize:11,color:C.g500,marginTop:2}}>{client.website}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:10,color:C.g500}}>Retainer</div>
            <div style={{fontSize:16,fontWeight:800,color:C.gold}}>${client.retainer.toLocaleString()}/mo</div>
          </div>
        </div>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        <Metric label="Site Score" value={String(client.score)} sub={client.score>=95?"Excellent":"Good"} color={client.score>=90?C.green:C.gold} />
        <Metric label="Uptime" value="99.9%" color={C.green} />
        <Metric label="Updates" value={`${client.updatesUsed}/${client.updatesMax}`} color={C.gold} />
      </div>
      {[
        {icon:"✍️",label:"Contract",value:`Active · Expires ${client.contractEnd}`},
        {icon:"📄",label:"Next Invoice",value:`${client.nextInvoice} · $${client.retainer.toLocaleString()}`},
        {icon:"✅",label:"Updates Used",value:`${client.updatesUsed} of ${client.updatesMax} this month`},
        {icon:"📧",label:"Contact Email",value:client.email},
      ].map((r,i)=>(
        <Card key={i} style={{padding:"10px 14px",display:"flex",alignItems:"center",gap:12}}>
          <span style={{fontSize:18}}>{r.icon}</span>
          <div style={{flex:1}}>
            <div style={{fontSize:10,color:C.g500,fontWeight:600,textTransform:"uppercase",letterSpacing:.5}}>{r.label}</div>
            <div style={{fontSize:12,fontWeight:700,color:C.dark}}>{r.value}</div>
          </div>
        </Card>
      ))}
      <div style={{marginBottom:14}}>
        <div style={{fontSize:11,color:C.g500,marginBottom:4}}>Monthly Update Usage</div>
        <ProgressBar used={client.updatesUsed} max={client.updatesMax} />
        <div style={{fontSize:10,color:C.g500,marginTop:3}}>{client.updatesUsed}/{client.updatesMax} updates · {client.updatesMax-client.updatesUsed} remaining</div>
      </div>
      <div style={{display:"flex",gap:8}}>
        <button style={{flex:1,background:C.dark,color:C.gold,border:`1px solid ${C.gold}`,borderRadius:8,padding:"10px 0",fontSize:12,fontWeight:700,cursor:"pointer"}}>Message Client</button>
        <button style={{flex:1,background:C.gold,color:C.dark,border:"none",borderRadius:8,padding:"10px 0",fontSize:12,fontWeight:700,cursor:"pointer"}}>View Requests</button>
      </div>
    </div>
  );
}
