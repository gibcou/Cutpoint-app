import React, { useState } from 'react';
import { C, mockInvoices, mockTasks } from '../data';
import { BackBtn, Badge, Card, InfoRow, Metric, PageHeader, ProgressBar, SectionHead } from '../components';

export default function AdminClientDetail({ client, setScreen }) {
  const [tab, setTab] = useState("overview");
  const tabs = ["overview","invoices","messages","requests","contract"];
  const [chatMsgs, setChatMsgs] = useState([
    { content:"Hey can we update the showreel? New project just wrapped.", mine:false, time:"2h ago" },
    { content:"On it — send me the Vimeo link and I'll have it live today.", mine:true, time:"2h ago" },
  ]);
  const [input, setInput] = useState("");

  return (
    <div>
      <BackBtn label="← All Clients" onClick={() => setScreen("admin_clients")} />
      <PageHeader eyebrow="Client Profile" title={client.name} sub={`${client.website} · Assigned to ${client.employee}`} />

      <div style={{display:"flex",gap:8,marginBottom:16}}>
        <Metric label="Monthly Fee" value={`$${client.retainer.toLocaleString()}`} color={C.green} />
        <Metric label="Health Score" value={String(client.score)} sub={client.score>=95?"Excellent":client.score>=85?"Good":"Watch"} color={client.score>=90?C.green:C.gold} />
      </div>

      {/* Tabs */}
      <div style={{display:"flex",gap:6,marginBottom:14,overflowX:"auto"}}>
        {tabs.map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{flexShrink:0,padding:"6px 12px",fontSize:10,fontWeight:700,background:tab===t?C.gold:C.g100,color:tab===t?C.dark:C.g700,border:"none",borderRadius:6,cursor:"pointer",textTransform:"capitalize"}}>{t}</button>
        ))}
      </div>

      {tab==="overview"&&(
        <>
          <InfoRow icon="✍️" label="Contract" value={`Active · Expires ${client.contractEnd}`} />
          <InfoRow icon="📄" label="Next Invoice" value={`${client.nextInvoice} · $${client.retainer.toLocaleString()}`} />
          <InfoRow icon="✅" label="Updates Used" value={`${client.updatesUsed} of ${client.updatesMax} this month`} />
          <InfoRow icon="📧" label="Contact Email" value={client.email} />
          <InfoRow icon="📅" label="Client Since" value={client.joined} />
          <InfoRow icon="💰" label="Total Revenue" value={`$${client.totalPaid.toLocaleString()}`} />
          <div style={{marginBottom:14}}>
            <div style={{fontSize:11,color:C.g500,marginBottom:4}}>Monthly Update Usage</div>
            <ProgressBar used={client.updatesUsed} max={client.updatesMax} />
            <div style={{fontSize:10,color:C.g500,marginTop:3}}>{client.updatesUsed}/{client.updatesMax} updates used · {client.updatesMax-client.updatesUsed} remaining</div>
          </div>
          <div style={{display:"flex",gap:8}}>
            <button onClick={()=>setTab("messages")} style={{flex:1,background:C.dark,color:C.gold,border:`1px solid ${C.gold}`,borderRadius:8,padding:"10px 0",fontSize:12,fontWeight:700,cursor:"pointer"}}>Message</button>
            <button style={{flex:1,background:C.gold,color:C.dark,border:"none",borderRadius:8,padding:"10px 0",fontSize:12,fontWeight:700,cursor:"pointer"}}>Send Invoice</button>
          </div>
        </>
      )}

      {tab==="invoices"&&(
        <>
          <SectionHead title="Invoice History" action="+ New Invoice" />
          {mockInvoices.map(inv=>(
            <Card key={inv.id} style={{padding:"12px 14px"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <div>
                  <div style={{fontSize:12,fontWeight:700}}>{inv.month}</div>
                  <div style={{fontSize:10,color:C.g500}}>Due {inv.date} · Monthly Retainer</div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:14,fontWeight:800}}>${inv.amount.toLocaleString()}</div>
                  <Badge label={inv.status} color={inv.status==="paid"?"green":"red"} />
                </div>
              </div>
            </Card>
          ))}
        </>
      )}

      {tab==="messages"&&(
        <div style={{display:"flex",flexDirection:"column",height:360}}>
          <div style={{flex:1,overflowY:"auto",marginBottom:8}}>
            {chatMsgs.map((m,i)=>(
              <div key={i} style={{display:"flex",justifyContent:m.mine?"flex-end":"flex-start",marginBottom:8}}>
                <div style={{maxWidth:"80%",background:m.mine?C.gold:C.g100,color:C.dark,borderRadius:10,padding:"8px 12px",fontSize:12}}>{m.content}</div>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:8,borderTop:`1px solid ${C.g200}`,paddingTop:8}}>
            <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Message this client..." style={{flex:1,border:`1px solid ${C.g300}`,borderRadius:20,padding:"8px 14px",fontSize:12,outline:"none"}} />
            <button onClick={()=>{if(input.trim()){setChatMsgs(p=>[...p,{content:input,mine:true,time:"just now"}]);setInput("");}}} style={{background:C.gold,color:C.dark,border:"none",borderRadius:20,padding:"8px 14px",fontSize:12,fontWeight:700,cursor:"pointer"}}>Send</button>
          </div>
        </div>
      )}

      {tab==="requests"&&(
        <>
          <SectionHead title="Update Requests" />
          {mockTasks.filter(t=>t.clientId===client.id).map(t=>(
            <Card key={t.id} style={{padding:"12px 14px"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <div style={{fontSize:12,fontWeight:700}}>{t.type}</div>
                <div style={{display:"flex",gap:6}}>
                  <Badge label={t.priority} color={t.priority==="urgent"?"red":"gray"} />
                  <Badge label={t.status==="in_progress"?"In Progress":t.status==="complete"?"Complete":"New"} color={t.status==="complete"?"green":t.status==="in_progress"?"blue":"gold"} />
                </div>
              </div>
              <div style={{fontSize:10,color:C.g500}}>Submitted {t.submitted}</div>
            </Card>
          ))}
          {mockTasks.filter(t=>t.clientId===client.id).length===0&&(
            <div style={{textAlign:"center",padding:"20px 0",color:C.g500,fontSize:12}}>No requests this month</div>
          )}
        </>
      )}

      {tab==="contract"&&(
        <>
          <Card style={{padding:"12px 14px",background:"#F5F0E8",border:`1px solid ${C.gold}`}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
              <div>
                <div style={{fontSize:12,fontWeight:700}}>2026 Retainer Agreement</div>
                <div style={{fontSize:10,color:C.g500}}>Jan 1 – {client.contractEnd}</div>
              </div>
              <Badge label="Active" color="green" />
            </div>
            <div style={{fontSize:11,color:C.g700,marginBottom:10}}>
              <div>Monthly Fee: <strong>${client.retainer.toLocaleString()}/mo</strong></div>
              <div>Total Value: <strong>${(client.retainer*12).toLocaleString()}</strong></div>
              <div style={{marginTop:4,fontSize:10,color:C.red}}>Early termination: remaining balance due within 15 days</div>
            </div>
            <button style={{width:"100%",background:C.g100,color:C.dark,border:"none",borderRadius:6,padding:"7px 0",fontSize:11,fontWeight:600,cursor:"pointer"}}>⬇ Download Signed PDF</button>
          </Card>
          <Card style={{padding:"12px 14px"}}>
            <div style={{fontSize:12,fontWeight:700,marginBottom:4}}>Send Renewal Agreement</div>
            <div style={{fontSize:11,color:C.g500,marginBottom:10}}>Prepare and send a new contract for client signature directly through the app.</div>
            <button style={{width:"100%",background:C.gold,color:C.dark,border:"none",borderRadius:6,padding:"8px 0",fontSize:11,fontWeight:700,cursor:"pointer"}}>✍️ Create & Send Contract</button>
          </Card>
        </>
      )}
    </div>
  );
}
