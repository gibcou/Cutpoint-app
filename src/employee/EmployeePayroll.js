import React, { useState } from 'react';
import { C } from '../data';
import { Badge, Card, Metric, PageHeader } from '../components';

export default function EmployeePayroll() {
  const [tab, setTab] = useState("paystubs");
  return (
    <div>
      <PageHeader eyebrow="HR & Payroll" title="My Compensation" sub="Alex K. · Developer · W2 · CutPoint LLC" />
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        <Metric label="YTD Gross" value="$60,000" color={C.green} />
        <Metric label="YTD Net" value="$45,120" color={C.blue} />
      </div>
      <div style={{display:"flex",gap:6,marginBottom:14,overflowX:"auto"}}>
        {["paystubs","taxdocs","timeoff","benefits"].map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{flexShrink:0,padding:"6px 12px",fontSize:10,fontWeight:700,background:tab===t?C.gold:C.g100,color:tab===t?C.dark:C.g700,border:"none",borderRadius:6,cursor:"pointer",textTransform:"capitalize"}}>{t==="taxdocs"?"Tax Docs":t==="timeoff"?"Time Off":t.charAt(0).toUpperCase()+t.slice(1)}</button>
        ))}
      </div>
      {tab==="paystubs"&&[
        { period:"Jun 1–15, 2026", date:"Jun 15", gross:5000, tax:1240, net:3760 },
        { period:"May 16–31, 2026", date:"May 31", gross:5000, tax:1240, net:3760 },
        { period:"May 1–15, 2026", date:"May 15", gross:5000, tax:1240, net:3760 },
      ].map((p,i)=>(
        <Card key={i} style={{padding:"12px 14px"}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
            <div>
              <div style={{fontSize:12,fontWeight:700}}>{p.period}</div>
              <div style={{fontSize:10,color:C.g500}}>Paid {p.date} · Direct Deposit</div>
            </div>
            <Badge label="Paid" color="green" />
          </div>
          <div style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderTop:`1px solid ${C.g200}`}}>
            {[["Gross",`$${p.gross.toLocaleString()}`,C.dark],["Tax",`-$${p.tax.toLocaleString()}`,C.red],["Net",`$${p.net.toLocaleString()}`,C.green]].map(([l,v,col])=>(
              <div key={l} style={{textAlign:"center"}}>
                <div style={{fontSize:10,color:C.g500,textTransform:"uppercase",letterSpacing:.5}}>{l}</div>
                <div style={{fontSize:13,fontWeight:800,color:col}}>{v}</div>
              </div>
            ))}
          </div>
          <button style={{width:"100%",background:C.g100,color:C.dark,border:"none",borderRadius:6,padding:"7px 0",fontSize:11,fontWeight:600,cursor:"pointer",marginTop:6}}>⬇ Download PDF</button>
        </Card>
      ))}
      {tab==="taxdocs"&&(
        <>
          {[{name:"W-2 2025",type:"W2",year:2025,size:"124 KB"},{name:"Pay Summary Q1 2026",type:"Summary",year:2026,size:"48 KB"}].map((d,i)=>(
            <Card key={i} style={{padding:"12px 14px",display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:36,height:36,background:"#FFF8E1",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>🗂️</div>
              <div style={{flex:1}}>
                <div style={{fontSize:12,fontWeight:700}}>{d.name}</div>
                <div style={{fontSize:10,color:C.g500}}>{d.type} · {d.year} · {d.size}</div>
              </div>
              <button style={{background:C.gold,color:C.dark,border:"none",borderRadius:6,padding:"6px 12px",fontSize:11,fontWeight:700,cursor:"pointer"}}>Download</button>
            </Card>
          ))}
          <Card style={{padding:"12px 14px",background:C.g100,border:`1px dashed ${C.g300}`}}>
            <div style={{fontSize:11,color:C.g500,textAlign:"center"}}>W-2 for 2026 available January 2027</div>
          </Card>
        </>
      )}
      {tab==="timeoff"&&(
        <>
          <div style={{display:"flex",gap:8,marginBottom:14}}>
            <Metric label="PTO Balance" value="12 days" color={C.green} />
            <Metric label="Used YTD" value="3 days" color={C.gold} />
          </div>
          {[{dates:"Jul 4–5, 2026",days:2,type:"Holiday",status:"approved"},{dates:"Aug 11–15, 2026",days:5,type:"PTO",status:"pending"}].map((t,i)=>(
            <Card key={i} style={{padding:"12px 14px"}}>
              <div style={{display:"flex",justifyContent:"space-between"}}>
                <div>
                  <div style={{fontSize:12,fontWeight:700}}>{t.dates}</div>
                  <div style={{fontSize:10,color:C.g500}}>{t.type} · {t.days} day{t.days>1?"s":""}</div>
                </div>
                <Badge label={t.status} color={t.status==="approved"?"green":"gold"} />
              </div>
            </Card>
          ))}
          <button style={{width:"100%",background:C.gold,color:C.dark,border:"none",borderRadius:10,padding:"11px 0",fontSize:12,fontWeight:800,cursor:"pointer",marginTop:4}}>+ Request Time Off</button>
        </>
      )}
      {tab==="benefits"&&[
        {label:"Health Insurance",detail:"Blue Cross Blue Shield PPO",icon:"🏥",enrolled:true},
        {label:"Dental",detail:"Delta Dental · Employee only",icon:"🦷",enrolled:true},
        {label:"Vision",detail:"VSP Vision Care",icon:"👁️",enrolled:true},
        {label:"401(k)",detail:"Fidelity · 0% match currently",icon:"📈",enrolled:false},
      ].map((b,i)=>(
        <Card key={i} style={{padding:"12px 14px",display:"flex",alignItems:"center",gap:12}}>
          <span style={{fontSize:22}}>{b.icon}</span>
          <div style={{flex:1}}>
            <div style={{fontSize:12,fontWeight:700}}>{b.label}</div>
            <div style={{fontSize:10,color:C.g500}}>{b.detail}</div>
          </div>
          <Badge label={b.enrolled?"Enrolled":"Not Enrolled"} color={b.enrolled?"green":"gray"} />
        </Card>
      ))}
    </div>
  );
}
