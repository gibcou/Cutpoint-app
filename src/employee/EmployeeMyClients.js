import React from 'react';
import { C, mockClients, mockTeam } from '../data';
import { Badge, Card, PageHeader, ProgressBar } from '../components';

export default function EmployeeMyClients({ user, setScreen, setSelectedClient }) {
  const teamMember = mockTeam.find(t=>t.id===user.teamId);
  const assignedClients = teamMember ? mockClients.filter(c=>teamMember.clients.includes(c.id)) : [];

  return (
    <div>
      <PageHeader eyebrow="My Clients" title="Client Portals" sub={`${assignedClients.length} clients assigned to you`} />
      <div style={{background:"#FFF8E1",border:`1px solid ${C.gold}`,borderRadius:10,padding:"10px 14px",marginBottom:14}}>
        <div style={{fontSize:11,color:"#8B6914",fontWeight:600}}>👁 Employee View</div>
        <div style={{fontSize:11,color:C.g700,marginTop:2}}>Tap a client to view their portal as they see it. All communication goes through you.</div>
      </div>
      {assignedClients.map(c=>(
        <Card key={c.id} onClick={()=>{setSelectedClient(c);setScreen("emp_client_portal");}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
            <div>
              <div style={{fontSize:13,fontWeight:700}}>{c.name}</div>
              <div style={{fontSize:10,color:C.g500}}>{c.website}</div>
            </div>
            <Badge label={c.status==="renewal"?"Renewal Due":"Active"} color={c.status==="renewal"?"gold":"green"} />
          </div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:6}}>
            <span style={{fontWeight:700,color:C.green}}>${c.retainer.toLocaleString()}/mo</span>
            <span style={{color:C.g500}}>Updates: {c.updatesUsed}/{c.updatesMax}</span>
            <span style={{color:C.g500}}>Score: <strong style={{color:c.score>=90?C.green:C.gold}}>{c.score}</strong></span>
          </div>
          <ProgressBar used={c.updatesUsed} max={c.updatesMax} />
        </Card>
      ))}
      {assignedClients.length===0&&(
        <div style={{textAlign:"center",padding:"40px 20px",color:C.g500,fontSize:12}}>No clients assigned yet.</div>
      )}
    </div>
  );
}
