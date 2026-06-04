import React from 'react';
import { C, mockClients } from '../data';
import { Card, Metric, PageHeader, SectionHead } from '../components';

export default function AdminRevenue() {
  return (
    <div>
      <PageHeader eyebrow="Revenue" title="Financial Overview" />
      <div style={{display:"flex",gap:8,marginBottom:10}}>
        <Metric label="MRR" value="$21,500" color={C.green} />
        <Metric label="ARR" value="$258K" color={C.green} />
      </div>
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        <Metric label="Outstanding" value="$5,000" sub="1 invoice" color={C.red} />
        <Metric label="YTD" value="$127K" color={C.blue} />
      </div>
      <SectionHead title="June Payments" />
      {mockClients.map((c,i)=>(
        <Card key={i} style={{padding:"10px 14px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{fontSize:12,fontWeight:700}}>{c.name}</div>
              <div style={{fontSize:10,color:C.g500}}>Jun 1 · {i%2===0?"ACH":"Card"}</div>
            </div>
            <div style={{fontSize:14,fontWeight:800,color:C.green}}>${c.retainer.toLocaleString()}</div>
          </div>
        </Card>
      ))}
      <SectionHead title="Upcoming" />
      <Card style={{padding:"10px 14px"}}>
        <div style={{display:"flex",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:12,fontWeight:700}}>July Retainers — All Clients</div>
            <div style={{fontSize:10,color:C.g500}}>Auto-charge Jul 1 via Stripe</div>
          </div>
          <div style={{fontSize:14,fontWeight:800,color:C.gold}}>$21,500</div>
        </div>
      </Card>
    </div>
  );
}
