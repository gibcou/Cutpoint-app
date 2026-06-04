import React from 'react';
import { C, mockTeam } from '../data';
import { Badge, Card, Metric, PageHeader, SectionHead } from '../components';

export default function AdminTeamList({ setScreen, setSelectedMember }) {
  return (
    <div>
      <PageHeader eyebrow="Team" title="Team Management" sub="Tap any member to view full profile, payroll & clients" />
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        <Metric label="Headcount" value="5" sub="3 US · 2 International" />
        <Metric label="Monthly Payroll" value="$42K" sub="All-in cost" color={C.gold} />
      </div>
      <SectionHead title="Team Members" action="+ Invite" />
      {mockTeam.map(t=>(
        <Card key={t.id} onClick={()=>{setSelectedMember(t);setScreen("admin_team_detail");}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
            <div style={{display:"flex",gap:10,alignItems:"center"}}>
              <div style={{width:40,height:40,borderRadius:20,background:C.gold,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,color:C.dark,fontSize:13,flexShrink:0}}>{t.initials}</div>
              <div>
                <div style={{fontSize:13,fontWeight:700}}>{t.name}</div>
                <div style={{fontSize:10,color:C.g500}}>{t.role} · {t.location}</div>
              </div>
            </div>
            <Badge label={t.type} color={t.type==="W2"?"green":"purple"} />
          </div>
          <div style={{display:"flex",gap:16,paddingTop:8,borderTop:`1px solid ${C.g200}`}}>
            <div style={{fontSize:11,color:C.g700}}>👥 {t.clients.length} clients</div>
            <div style={{fontSize:11,color:C.g700}}>✅ {t.tasksComplete} tasks</div>
            <div style={{fontSize:11,color:C.g700}}>💰 ${(t.salary/12).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,",")}/mo</div>
          </div>
        </Card>
      ))}
      <Card style={{padding:"12px 14px",background:"#F5F0E8",border:`1px solid ${C.gold}`}}>
        <div style={{fontSize:12,fontWeight:700,marginBottom:4}}>Next Payroll Run</div>
        <div style={{fontSize:11,color:C.g700}}>Jun 15, 2026 · Gusto auto-process</div>
        <div style={{fontSize:12,fontWeight:700,color:C.green,marginTop:4}}>$21,000 net payroll</div>
      </Card>
    </div>
  );
}
