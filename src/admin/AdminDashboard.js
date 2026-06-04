import React from 'react';
import { C, mockClients } from '../data';
import { Badge, Card, Metric, PageHeader, SectionHead, ProgressBar } from '../components';

export default function AdminDashboard({ setScreen, setSelectedClient }) {
  return (
    <div>
      <PageHeader eyebrow="CutPoint Admin" title="Good morning, CEO" sub="Thursday, June 4, 2026" />
      <div style={{display:"flex",gap:8,marginBottom:10}}>
        <Metric label="MRR" value="$21.5K" sub="+2 clients this month" color={C.green} />
        <Metric label="Clients" value="4" sub="2 renewals due" color={C.gold} />
      </div>
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        <Metric label="Outstanding" value="$5K" sub="1 unpaid invoice" color={C.red} />
        <Metric label="Team" value="5" sub="All active" color={C.blue} />
      </div>
      <SectionHead title="Alerts" />
      {[
        { icon:"⚠️", text:"Barnstorm VFX contract renews in 28 days", color:"gold" },
        { icon:"💬", text:"3 unread messages across 2 clients", color:"blue" },
        { icon:"📝", text:"2 new update requests pending", color:"purple" },
        { icon:"💰", text:"July invoice due in 3 days — $5,000", color:"red" },
      ].map((a,i)=>(
        <Card key={i} style={{padding:"10px 14px",display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:16}}>{a.icon}</span>
          <span style={{fontSize:12,color:C.dark,flex:1}}>{a.text}</span>
          <Badge label={a.color==="red"?"Urgent":a.color==="gold"?"Soon":"New"} color={a.color} />
        </Card>
      ))}
      <SectionHead title="Active Clients" action="View All →" onAction={()=>setScreen("admin_clients")} />
      {mockClients.map(c=>(
        <Card key={c.id} onClick={()=>{setSelectedClient(c);setScreen("admin_client_detail");}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
            <div>
              <div style={{fontSize:13,fontWeight:700,color:C.dark}}>{c.name}</div>
              <div style={{fontSize:11,color:C.g500}}>{c.website} · {c.employee}</div>
            </div>
            <Badge label={c.status==="renewal"?"Renewal Due":"Active"} color={c.status==="renewal"?"gold":"green"} />
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
            <span style={{fontSize:12,fontWeight:700,color:C.green}}>${c.retainer.toLocaleString()}/mo</span>
            <span style={{fontSize:11,color:C.g500}}>Score: <strong style={{color:c.score>=90?C.green:C.gold}}>{c.score}</strong></span>
          </div>
          <ProgressBar used={c.updatesUsed} max={c.updatesMax} />
        </Card>
      ))}
    </div>
  );
}
