import React, { useState } from 'react';
import { C } from '../data';
import { PageHeader } from '../components';

export default function ClientRequest({ setScreen }) {
  const [type,setType]=useState("");const [desc,setDesc]=useState("");const [priority,setPriority]=useState("normal");const [done,setDone]=useState(false);
  if(done) return (
    <div style={{textAlign:"center",padding:"60px 20px"}}>
      <div style={{fontSize:48,marginBottom:16}}>✅</div>
      <div style={{fontSize:18,fontWeight:800,fontFamily:"Georgia,serif",marginBottom:8}}>Request Submitted</div>
      <div style={{fontSize:12,color:C.g500,marginBottom:24}}>Alex will start within 1 business day. You'll be notified when it's done.</div>
      <button onClick={()=>{setDone(false);setScreen("client_dashboard");}} style={{background:C.gold,color:C.dark,border:"none",borderRadius:8,padding:"10px 24px",fontSize:12,fontWeight:700,cursor:"pointer"}}>Back to Dashboard</button>
    </div>
  );
  return (
    <div>
      <PageHeader eyebrow="Update Request" title="Submit a Request" />
      <div style={{marginBottom:14}}>
        <div style={{fontSize:12,fontWeight:700,marginBottom:6}}>Request Type</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
          {["Showreel Update","Portfolio Update","Text Change","Image Swap","Other"].map(t=>(
            <button key={t} onClick={()=>setType(t)} style={{padding:"7px 12px",fontSize:11,fontWeight:600,background:type===t?C.gold:C.g100,color:type===t?C.dark:C.g700,border:"none",borderRadius:6,cursor:"pointer"}}>{t}</button>
          ))}
        </div>
      </div>
      <div style={{marginBottom:14}}>
        <div style={{fontSize:12,fontWeight:700,marginBottom:6}}>Description</div>
        <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Describe what you need..." style={{width:"100%",border:`1px solid ${C.g300}`,borderRadius:8,padding:10,fontSize:12,height:80,resize:"none",outline:"none",boxSizing:"border-box"}} />
      </div>
      <div style={{marginBottom:14}}>
        <div style={{fontSize:12,fontWeight:700,marginBottom:6}}>Priority</div>
        <div style={{display:"flex",gap:8}}>
          {["normal","urgent"].map(p=>(
            <button key={p} onClick={()=>setPriority(p)} style={{flex:1,padding:"8px 0",fontSize:11,fontWeight:700,background:priority===p?(p==="urgent"?C.red:C.green):C.g100,color:priority===p?C.white:C.g700,border:"none",borderRadius:6,cursor:"pointer",textTransform:"capitalize"}}>{p}</button>
          ))}
        </div>
      </div>
      <button onClick={()=>{if(type&&desc)setDone(true);}} style={{width:"100%",background:type&&desc?C.gold:C.g300,color:C.dark,border:"none",borderRadius:10,padding:"13px 0",fontSize:13,fontWeight:800,cursor:type&&desc?"pointer":"not-allowed"}}>Submit Request</button>
    </div>
  );
}
