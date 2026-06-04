import React from 'react';
import { C, mockMessages, mockTasks } from '../data';
import { Badge, Card, Metric, PageHeader, SectionHead } from '../components';

export default function EmployeeDashboard({ setScreen }) {
  return (
    <div>
      <PageHeader eyebrow="CutPoint Team" title="Hey Alex 👋" sub="2 clients assigned · 3 tasks pending" />
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        <Metric label="My Clients" value="2" sub="All active" color={C.green} />
        <Metric label="Open Tasks" value="3" sub="1 urgent" color={C.red} />
        <Metric label="Unread" value="2" color={C.gold} />
      </div>
      <SectionHead title="Task Queue" action="View All →" onAction={()=>setScreen("emp_tasks")} />
      {mockTasks.filter(t=>t.status!=="complete").slice(0,3).map(t=>(
        <Card key={t.id} onClick={()=>setScreen("emp_tasks")} style={{padding:"10px 14px"}}>
          <div style={{display:"flex",justifyContent:"space-between"}}>
            <div>
              <div style={{fontSize:12,fontWeight:700}}>{t.client}</div>
              <div style={{fontSize:10,color:C.g500}}>{t.type} · {t.submitted}</div>
            </div>
            <div style={{display:"flex",gap:6}}>
              <Badge label={t.priority} color={t.priority==="urgent"?"red":"gray"} />
              <Badge label={t.status==="in_progress"?"In Progress":"New"} color={t.status==="in_progress"?"blue":"gold"} />
            </div>
          </div>
        </Card>
      ))}
      <SectionHead title="Recent Messages" action="View All →" onAction={()=>setScreen("emp_messages")} />
      {mockMessages.slice(0,2).map(m=>(
        <Card key={m.id} onClick={()=>setScreen("emp_messages")} style={{padding:"10px 14px",borderLeft:m.unread?`3px solid ${C.gold}`:`1px solid ${C.g200}`}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
            <span style={{fontSize:12,fontWeight:700}}>{m.from}</span>
            <span style={{fontSize:10,color:C.g500}}>{m.time}</span>
          </div>
          <div style={{fontSize:11,color:C.g700}}>{m.content}</div>
        </Card>
      ))}
    </div>
  );
}
