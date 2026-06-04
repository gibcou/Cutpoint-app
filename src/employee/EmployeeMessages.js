import React, { useState } from 'react';
import { C, mockMessages } from '../data';
import { Badge, Card, PageHeader } from '../components';

export default function EmployeeMessages() {
  const [active, setActive] = useState(null);
  const [input, setInput] = useState("");
  const [chatMsgs, setChatMsgs] = useState([
    { content:"Hey can we update the showreel? New GoT project just wrapped.", mine:false, time:"2h ago" },
    { content:"Absolutely — send the Vimeo link and I'll have it live today.", mine:true, time:"2h ago" },
  ]);
  if(active) return (
    <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 140px)"}}>
      <div style={{background:C.dark,margin:"-16px -16px 16px",padding:"14px 16px",borderBottom:`2px solid ${C.gold}`,display:"flex",alignItems:"center",gap:10}}>
        <button onClick={()=>setActive(null)} style={{background:"none",border:"none",color:C.gold,cursor:"pointer",fontSize:16}}>←</button>
        <div>
          <div style={{fontSize:14,fontWeight:800,color:C.white}}>{active.from}</div>
          <div style={{fontSize:10,color:C.g500}}>{active.type==="client"?"Client Thread":"Internal Team"}</div>
        </div>
      </div>
      <div style={{flex:1,overflowY:"auto"}}>
        {chatMsgs.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.mine?"flex-end":"flex-start",marginBottom:8}}>
            <div style={{maxWidth:"80%",background:m.mine?C.gold:C.g100,borderRadius:10,padding:"8px 12px",fontSize:12,color:C.dark}}>{m.content}</div>
          </div>
        ))}
      </div>
      <div style={{display:"flex",gap:8,paddingTop:8,borderTop:`1px solid ${C.g200}`}}>
        <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Type a message..." style={{flex:1,border:`1px solid ${C.g300}`,borderRadius:20,padding:"8px 14px",fontSize:12,outline:"none"}} />
        <button onClick={()=>{if(input.trim()){setChatMsgs(p=>[...p,{content:input,mine:true,time:"now"}]);setInput("");}}} style={{background:C.gold,color:C.dark,border:"none",borderRadius:20,padding:"8px 14px",fontSize:12,fontWeight:700,cursor:"pointer"}}>Send</button>
      </div>
    </div>
  );
  return (
    <div>
      <PageHeader eyebrow="Messages" title="All Threads" />
      <div style={{display:"flex",gap:8,marginBottom:12}}>
        {["All","Clients","Internal"].map(f=>(
          <button key={f} style={{flex:1,padding:"6px 0",fontSize:11,fontWeight:600,background:f==="All"?C.gold:C.g100,color:f==="All"?C.dark:C.g700,border:"none",borderRadius:6,cursor:"pointer"}}>{f}</button>
        ))}
      </div>
      {mockMessages.map(m=>(
        <Card key={m.id} onClick={()=>setActive(m)} style={{padding:"10px 14px",borderLeft:m.unread?`3px solid ${C.gold}`:`1px solid ${C.g200}`}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <span style={{fontSize:13,fontWeight:700}}>{m.from}</span>
              <Badge label={m.type==="client"?"Client":"Internal"} color={m.type==="client"?"blue":"purple"} />
            </div>
            <div style={{display:"flex",gap:6,alignItems:"center"}}>
              {m.unread&&<div style={{width:7,height:7,borderRadius:4,background:C.gold}}/>}
              <span style={{fontSize:10,color:C.g500}}>{m.time}</span>
            </div>
          </div>
          <div style={{fontSize:11,color:C.g700}}>{m.content}</div>
        </Card>
      ))}
    </div>
  );
}
