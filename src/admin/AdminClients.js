import React, { useState } from 'react';
import { C, mockClients } from '../data';
import { Badge, Card, PageHeader, ProgressBar } from '../components';

export default function AdminClients({ setScreen, setSelectedClient }) {
  const [search, setSearch] = useState("");
  const filtered = mockClients.filter(c=>c.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <PageHeader eyebrow="Clients" title="All Clients" sub={`${mockClients.length} active · $${mockClients.reduce((a,c)=>a+c.retainer,0).toLocaleString()}/mo total`} />
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search clients..." style={{width:"100%",border:`1px solid ${C.g300}`,borderRadius:8,padding:"9px 14px",fontSize:12,outline:"none",marginBottom:14,boxSizing:"border-box"}} />
      {filtered.map(c=>(
        <Card key={c.id} onClick={()=>{setSelectedClient(c);setScreen("admin_client_detail");}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
            <div>
              <div style={{fontSize:13,fontWeight:700}}>{c.name}</div>
              <div style={{fontSize:10,color:C.g500}}>{c.website} · {c.employee}</div>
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
      <button style={{width:"100%",background:C.gold,color:C.dark,border:"none",borderRadius:10,padding:"12px 0",fontSize:13,fontWeight:800,cursor:"pointer"}}>+ Add New Client</button>
    </div>
  );
}
