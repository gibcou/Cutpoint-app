import React, { useState } from 'react';
import { C } from '../data';

export default function ClientMessages() {
  const [input,setInput]=useState("");
  const [msgs,setMsgs]=useState([
    {content:"Hey can we update the showreel? New GoT project just wrapped.",mine:false,time:"2h ago"},
    {content:"Absolutely — send the Vimeo link and I'll have it live today.",mine:true,time:"2h ago"},
    {content:"Here it is: vimeo.com/123456789 — start at 0:45",mine:false,time:"1h ago"},
    {content:"Got it. Live within the hour.",mine:true,time:"1h ago"},
  ]);
  return (
    <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 140px)"}}>
      <div style={{background:C.dark,margin:"-16px -16px 16px",padding:"16px 16px 14px",borderBottom:`2px solid ${C.gold}`}}>
        <div style={{fontSize:10,color:C.gold,fontWeight:600,letterSpacing:1,textTransform:"uppercase"}}>Messages</div>
        <div style={{fontSize:18,fontWeight:800,color:C.white,fontFamily:"Georgia,serif"}}>CutPoint Support</div>
        <div style={{fontSize:10,color:C.green,marginTop:2}}>● Alex K. is online</div>
      </div>
      <div style={{flex:1,overflowY:"auto"}}>
        {msgs.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.mine?"flex-end":"flex-start",marginBottom:8}}>
            {!m.mine&&<div style={{width:28,height:28,borderRadius:14,background:C.gold,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:C.dark,marginRight:8,flexShrink:0,alignSelf:"flex-end"}}>AK</div>}
            <div style={{maxWidth:"75%"}}>
              <div style={{background:m.mine?C.gold:C.g100,color:C.dark,borderRadius:m.mine?"12px 12px 2px 12px":"12px 12px 12px 2px",padding:"8px 12px",fontSize:12}}>{m.content}</div>
              <div style={{fontSize:9,color:C.g500,marginTop:2,textAlign:m.mine?"right":"left"}}>{m.time}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{display:"flex",gap:8,paddingTop:10,borderTop:`1px solid ${C.g200}`}}>
        <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Message CutPoint..." style={{flex:1,border:`1px solid ${C.g300}`,borderRadius:20,padding:"8px 14px",fontSize:12,outline:"none"}} />
        <button onClick={()=>{if(input.trim()){setMsgs(p=>[...p,{content:input,mine:true,time:"just now"}]);setInput("");}}} style={{background:C.gold,color:C.dark,border:"none",borderRadius:20,padding:"8px 14px",fontSize:12,fontWeight:700,cursor:"pointer"}}>Send</button>
      </div>
    </div>
  );
}
