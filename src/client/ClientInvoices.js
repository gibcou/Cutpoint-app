import React, { useState } from 'react';
import { C, mockInvoices } from '../data';
import { BackBtn, Badge, Card, PageHeader } from '../components';

export default function ClientInvoices() {
  const [paying,setPaying]=useState(false);const [paid,setPaid]=useState(false);
  if(paid) return (
    <div style={{textAlign:"center",padding:"60px 20px"}}>
      <div style={{fontSize:48,marginBottom:16}}>✅</div>
      <div style={{fontSize:18,fontWeight:800,fontFamily:"Georgia,serif",marginBottom:8}}>Payment Successful</div>
      <div style={{fontSize:12,color:C.g500,marginBottom:24}}>$5,000 paid · Receipt sent to your email.</div>
      <button onClick={()=>{setPaid(false);setPaying(false);}} style={{background:C.gold,color:C.dark,border:"none",borderRadius:8,padding:"10px 24px",fontSize:12,fontWeight:700,cursor:"pointer"}}>Done</button>
    </div>
  );
  if(paying) return (
    <div>
      <BackBtn label="← Invoices" onClick={()=>setPaying(false)} />
      <PageHeader eyebrow="Payment" title="Pay Invoice" />
      <Card style={{padding:16,marginBottom:14}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
          <div style={{fontSize:12,color:C.g500}}>July 2026 Retainer</div>
          <div style={{fontSize:18,fontWeight:800}}>$5,000.00</div>
        </div>
        <div style={{fontSize:11,color:C.g500}}>Due Jul 1, 2026 · CutPoint LLC</div>
      </Card>
      {[["Card on file","Visa •••• 4242","green"],["ACH Bank Transfer","Chase •••• 8821","blue"]].map(([l,d,col])=>(
        <Card key={l} style={{padding:"12px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:10,height:10,borderRadius:5,background:C[col]}}/>
          <div><div style={{fontSize:12,fontWeight:700}}>{l}</div><div style={{fontSize:10,color:C.g500}}>{d}</div></div>
        </Card>
      ))}
      <button onClick={()=>setPaid(true)} style={{width:"100%",background:C.gold,color:C.dark,border:"none",borderRadius:10,padding:"13px 0",fontSize:13,fontWeight:800,cursor:"pointer",marginTop:8}}>Pay $5,000.00</button>
      <div style={{fontSize:10,color:C.g500,textAlign:"center",marginTop:8}}>🔒 Secured by Stripe</div>
    </div>
  );
  return (
    <div>
      <PageHeader eyebrow="Invoices" title="Billing History" />
      {mockInvoices.map(inv=>(
        <Card key={inv.id} style={{padding:"12px 14px"}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
            <div><div style={{fontSize:12,fontWeight:700}}>{inv.month}</div><div style={{fontSize:10,color:C.g500}}>Due {inv.date}</div></div>
            <div style={{textAlign:"right"}}><div style={{fontSize:14,fontWeight:800}}>${inv.amount.toLocaleString()}</div><Badge label={inv.status} color={inv.status==="paid"?"green":"red"} /></div>
          </div>
          {inv.status==="unpaid"&&<button onClick={()=>setPaying(true)} style={{width:"100%",background:C.gold,color:C.dark,border:"none",borderRadius:6,padding:"8px 0",fontSize:12,fontWeight:700,cursor:"pointer"}}>Pay Now</button>}
        </Card>
      ))}
    </div>
  );
}
