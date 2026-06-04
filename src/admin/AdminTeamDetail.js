import React, { useState } from 'react';
import { C, mockClients } from '../data';
import { BackBtn, Badge, Card, InfoRow, Metric, PageHeader, ProgressBar, SectionHead } from '../components';

const ACCESS_LEVELS = [
  {
    value: "standard",
    label: "Standard Employee",
    icon: "👤",
    color: "gray",
    desc: "Employee portal + assigned clients only. Cannot see other clients, revenue, or team data.",
  },
  {
    value: "senior",
    label: "Senior Employee",
    icon: "⭐",
    color: "blue",
    desc: "Employee portal + read-only view of all clients. Cannot access revenue, payroll of others, or team management.",
  },
  {
    value: "manager",
    label: "Manager / Admin",
    icon: "🔑",
    color: "gold",
    desc: "Full admin privileges. Identical access to CEO — all clients, team, revenue, payroll, and settings.",
  },
];

const JOB_TITLES = [
  "Developer",
  "Senior Developer",
  "Lead Developer",
  "Account Manager",
  "Senior Account Manager",
  "Project Manager",
  "Operations Manager",
  "Creative Director",
  "Head of Production",
  "Director of Operations",
  "VP of Client Success",
  "General Manager",
];

export default function AdminTeamDetail({ member, setScreen, onUpdateMember }) {
  const [tab, setTab] = useState("overview");
  const tabs = ["overview","access","payroll","clients","timeoff"];
  const memberClients = mockClients.filter(c=>member.clients.includes(c.id));
  const [timeOffItems] = useState([
    { dates:"Jul 4–5, 2026", days:2, type:"Holiday", status:"approved" },
    { dates:"Aug 11–15, 2026", days:5, type:"PTO", status:"pending" },
  ]);

  // Local editable state for title and access level
  const [editTitle, setEditTitle] = useState(member.jobTitle || member.role);
  const [editAccess, setEditAccess] = useState(member.accessLevel || "standard");
  const [saved, setSaved] = useState(false);
  const [showTitlePicker, setShowTitlePicker] = useState(false);

  const handleSave = () => {
    if (onUpdateMember) {
      onUpdateMember({ ...member, jobTitle: editTitle, accessLevel: editAccess });
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const hasChanges = editTitle !== (member.jobTitle || member.role) || editAccess !== (member.accessLevel || "standard");
  const currentAccess = ACCESS_LEVELS.find(a => a.value === editAccess) || ACCESS_LEVELS[0];

  return (
    <div>
      <BackBtn label="← Team" onClick={()=>setScreen("admin_team")} />
      <PageHeader eyebrow="Team Member" title={member.name} sub={`${member.jobTitle || member.role} · ${member.location}`} />

      {/* Avatar card */}
      <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:16,padding:"12px 14px",background:C.g100,borderRadius:12}}>
        <div style={{width:52,height:52,borderRadius:26,background:C.gold,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,color:C.dark,fontSize:18,flexShrink:0}}>{member.initials}</div>
        <div style={{flex:1}}>
          <div style={{fontSize:14,fontWeight:800,fontFamily:"Georgia,serif"}}>{member.name}</div>
          <div style={{fontSize:11,color:C.g500}}>{member.email}</div>
          <div style={{display:"flex",gap:6,marginTop:4,flexWrap:"wrap"}}>
            <Badge label={member.type} color={member.type==="W2"?"green":"purple"} />
            <Badge label={currentAccess.label} color={currentAccess.color} />
          </div>
        </div>
      </div>

      <div style={{display:"flex",gap:8,marginBottom:16}}>
        <Metric label="Clients" value={String(member.clients.length)} sub="Assigned" />
        <Metric label="Tasks Done" value={String(member.tasksComplete)} sub="All time" color={C.green} />
        <Metric label="Start Date" value={member.startDate.split(" ")[0]} sub={member.startDate.split(", ")[1]||""} />
      </div>

      {/* Tabs */}
      <div style={{display:"flex",gap:5,marginBottom:14,overflowX:"auto"}}>
        {tabs.map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{flexShrink:0,padding:"6px 10px",fontSize:10,fontWeight:700,background:tab===t?C.gold:C.g100,color:tab===t?C.dark:C.g700,border:"none",borderRadius:6,cursor:"pointer",textTransform:"capitalize",position:"relative"}}>
            {t==="access"?"🔑 Access":t}
            {t==="access"&&editAccess==="manager"&&<span style={{position:"absolute",top:-4,right:-4,width:8,height:8,borderRadius:4,background:C.gold,border:"2px solid white"}}/>}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ── */}
      {tab==="overview"&&(
        <>
          <InfoRow icon="💼" label="Job Title" value={member.jobTitle || member.role} />
          <InfoRow icon="🔑" label="Access Level" value={currentAccess.label} />
          <InfoRow icon="📍" label="Location" value={member.location} />
          <InfoRow icon="📧" label="Email" value={member.email} />
          <InfoRow icon="🗂️" label="Employment Type" value={member.type} />
          <InfoRow icon="📅" label="Start Date" value={member.startDate} />
          <InfoRow icon="💰" label="Annual Salary" value={`$${member.salary.toLocaleString()} USD`} />
          <InfoRow icon="👥" label="Assigned Clients" value={`${member.clients.length} active clients`} />
          <div style={{display:"flex",gap:8,marginTop:8}}>
            <button style={{flex:1,background:C.dark,color:C.gold,border:`1px solid ${C.gold}`,borderRadius:8,padding:"10px 0",fontSize:12,fontWeight:700,cursor:"pointer"}}>Message</button>
            <button onClick={()=>setTab("access")} style={{flex:1,background:C.gold,color:C.dark,border:"none",borderRadius:8,padding:"10px 0",fontSize:12,fontWeight:700,cursor:"pointer"}}>Edit Title & Access</button>
          </div>
        </>
      )}

      {/* ── ACCESS TAB ── */}
      {tab==="access"&&(
        <>
          {saved&&(
            <div style={{background:C.greenL,border:`1px solid ${C.green}`,borderRadius:8,padding:"10px 14px",marginBottom:14,display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:16}}>✅</span>
              <span style={{fontSize:12,fontWeight:700,color:C.green}}>Changes saved. Takes effect on {member.name.split(" ")[0]}'s next login.</span>
            </div>
          )}

          {/* Job Title */}
          <div style={{marginBottom:16}}>
            <div style={{fontSize:12,fontWeight:700,color:C.dark,marginBottom:6}}>Job Title</div>
            <div style={{position:"relative"}}>
              <button
                onClick={()=>setShowTitlePicker(!showTitlePicker)}
                style={{width:"100%",background:C.white,border:`1px solid ${C.g300}`,borderRadius:8,padding:"11px 14px",fontSize:13,color:C.dark,textAlign:"left",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center"}}
              >
                <span>{editTitle}</span>
                <span style={{color:C.g500,fontSize:12}}>{showTitlePicker?"▲":"▼"}</span>
              </button>
              {showTitlePicker&&(
                <div style={{position:"absolute",top:"100%",left:0,right:0,background:C.white,border:`1px solid ${C.g200}`,borderRadius:8,zIndex:20,boxShadow:"0 4px 16px rgba(0,0,0,0.12)",maxHeight:200,overflowY:"auto"}}>
                  {JOB_TITLES.map(t=>(
                    <button key={t} onClick={()=>{setEditTitle(t);setShowTitlePicker(false);}} style={{width:"100%",background:editTitle===t?"#FFF8E1":C.white,border:"none",borderBottom:`1px solid ${C.g100}`,padding:"10px 14px",fontSize:12,textAlign:"left",cursor:"pointer",color:C.dark,fontWeight:editTitle===t?700:400}}>
                      {editTitle===t&&"✓ "}{t}
                    </button>
                  ))}
                  <button onClick={()=>{const custom=window.prompt("Enter custom title:");if(custom&&custom.trim()){setEditTitle(custom.trim());setShowTitlePicker(false);}}} style={{width:"100%",background:C.g100,border:"none",padding:"10px 14px",fontSize:12,textAlign:"left",cursor:"pointer",color:C.gold,fontWeight:700}}>
                    + Enter custom title…
                  </button>
                </div>
              )}
            </div>
            <div style={{fontSize:10,color:C.g500,marginTop:4}}>This is the title shown on the employee's profile and in the team directory.</div>
          </div>

          {/* Access Level */}
          <div style={{marginBottom:16}}>
            <div style={{fontSize:12,fontWeight:700,color:C.dark,marginBottom:6}}>Access Level</div>
            {ACCESS_LEVELS.map(level=>{
              const isSelected = editAccess === level.value;
              const borderColor = isSelected ? (level.value==="manager"?C.gold:level.value==="senior"?C.blue:C.g300) : C.g200;
              const bgColor = isSelected ? (level.value==="manager"?"#FFF8E1":level.value==="senior"?C.blueL:C.greenL) : C.white;
              return (
                <div
                  key={level.value}
                  onClick={()=>setEditAccess(level.value)}
                  style={{border:`2px solid ${borderColor}`,borderRadius:10,padding:"12px 14px",marginBottom:8,cursor:"pointer",background:bgColor,transition:"all .15s"}}
                >
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <span style={{fontSize:18}}>{level.icon}</span>
                      <span style={{fontSize:13,fontWeight:700,color:C.dark}}>{level.label}</span>
                    </div>
                    <div style={{width:18,height:18,borderRadius:9,border:`2px solid ${isSelected?C.gold:C.g300}`,background:isSelected?C.gold:"transparent",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      {isSelected&&<div style={{width:8,height:8,borderRadius:4,background:C.dark}}/>}
                    </div>
                  </div>
                  <div style={{fontSize:11,color:C.g700,paddingLeft:26}}>{level.desc}</div>
                </div>
              );
            })}
          </div>

          {/* Manager warning */}
          {editAccess==="manager"&&(
            <div style={{background:"#FFF8E1",border:`1px solid ${C.gold}`,borderRadius:8,padding:"10px 14px",marginBottom:14}}>
              <div style={{fontSize:11,fontWeight:700,color:"#8B6914",marginBottom:3}}>⚠️ Manager Access Warning</div>
              <div style={{fontSize:11,color:C.g700}}>
                <strong>{member.name.split(" ")[0]}</strong> will have full admin privileges — identical to yours. They can view all client data, revenue, payroll records, and team information. They can also edit other employees' titles and access levels.
              </div>
            </div>
          )}

          {/* Save button */}
          <button
            onClick={handleSave}
            disabled={!hasChanges}
            style={{width:"100%",background:hasChanges?C.gold:C.g200,color:hasChanges?C.dark:C.g500,border:"none",borderRadius:10,padding:"13px 0",fontSize:13,fontWeight:800,cursor:hasChanges?"pointer":"not-allowed",marginTop:4,transition:"background .2s"}}
          >
            {saved?"✓ Saved!":hasChanges?"Save Changes":"No Changes"}
          </button>
          {hasChanges&&(
            <div style={{fontSize:10,color:C.g500,textAlign:"center",marginTop:6}}>
              Changes take effect on {member.name.split(" ")[0]}'s next login session.
            </div>
          )}
        </>
      )}

      {/* ── PAYROLL TAB ── */}
      {tab==="payroll"&&(
        <>
          <div style={{display:"flex",gap:8,marginBottom:14}}>
            <Metric label="Gross Pay" value={`$${member.gross.toLocaleString()}`} sub="Per period" color={C.dark} />
            <Metric label="Net Pay" value={`$${member.net.toLocaleString()}`} sub="After tax" color={C.green} />
          </div>
          <SectionHead title="Recent Pay Stubs" />
          {[
            { period:"Jun 1–15, 2026", date:"Jun 15" },
            { period:"May 16–31, 2026", date:"May 31" },
            { period:"May 1–15, 2026", date:"May 15" },
          ].map((p,i)=>(
            <Card key={i} style={{padding:"12px 14px"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                <div>
                  <div style={{fontSize:12,fontWeight:700}}>{p.period}</div>
                  <div style={{fontSize:10,color:C.g500}}>Paid {p.date} · {member.type==="W2"?"Direct Deposit via Gusto":"Deel Transfer"}</div>
                </div>
                <Badge label="Paid" color="green" />
              </div>
              <div style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderTop:`1px solid ${C.g200}`}}>
                {[["Gross",`$${member.gross.toLocaleString()}`,C.dark],["Tax",member.type==="W2"?`-$${member.tax.toLocaleString()}`:"N/A (Deel)",C.red],["Net",`$${member.net.toLocaleString()}`,C.green]].map(([l,v,col])=>(
                  <div key={l} style={{textAlign:"center"}}>
                    <div style={{fontSize:10,color:C.g500,textTransform:"uppercase",letterSpacing:.5}}>{l}</div>
                    <div style={{fontSize:12,fontWeight:800,color:col}}>{v}</div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
          {member.type==="Deel EOR"&&(
            <Card style={{padding:"12px 14px",background:C.purpleL,border:`1px solid ${C.purple}`}}>
              <div style={{fontSize:11,fontWeight:700,color:C.purple,marginBottom:4}}>Deel EOR Employee</div>
              <div style={{fontSize:11,color:C.g700}}>Payroll processed through Deel. Local taxes handled by Deel in {member.location.split(",").pop().trim()}.</div>
            </Card>
          )}
        </>
      )}

      {/* ── CLIENTS TAB ── */}
      {tab==="clients"&&(
        <>
          <SectionHead title="Assigned Clients" />
          {memberClients.map(cl=>(
            <Card key={cl.id} style={{padding:"12px 14px"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <div>
                  <div style={{fontSize:13,fontWeight:700}}>{cl.name}</div>
                  <div style={{fontSize:10,color:C.g500}}>{cl.website}</div>
                </div>
                <Badge label={cl.status==="renewal"?"Renewal":cl.status} color={cl.status==="renewal"?"gold":"green"} />
              </div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:C.g700,marginBottom:6}}>
                <span style={{fontWeight:700,color:C.green}}>${cl.retainer.toLocaleString()}/mo</span>
                <span>Updates: {cl.updatesUsed}/{cl.updatesMax}</span>
                <span>Score: <strong style={{color:cl.score>=90?C.green:C.gold}}>{cl.score}</strong></span>
              </div>
              <ProgressBar used={cl.updatesUsed} max={cl.updatesMax} />
            </Card>
          ))}
        </>
      )}

      {/* ── TIME OFF TAB ── */}
      {tab==="timeoff"&&(
        <>
          <div style={{display:"flex",gap:8,marginBottom:14}}>
            <Metric label="PTO Balance" value={`${member.pto-member.ptoUsed} days`} color={C.green} />
            <Metric label="Used YTD" value={`${member.ptoUsed} days`} color={C.gold} />
          </div>
          <SectionHead title="Time Off Requests" action="+ Approve New" />
          {timeOffItems.map(t=>(
            <Card key={t.dates} style={{padding:"12px 14px"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <div>
                  <div style={{fontSize:12,fontWeight:700}}>{t.dates}</div>
                  <div style={{fontSize:10,color:C.g500}}>{t.type} · {t.days} day{t.days>1?"s":""}</div>
                </div>
                <Badge label={t.status} color={t.status==="approved"?"green":"gold"} />
              </div>
              {t.status==="pending"&&(
                <div style={{display:"flex",gap:8,marginTop:8}}>
                  <button style={{flex:1,background:C.greenL,color:C.green,border:`1px solid ${C.green}`,borderRadius:6,padding:"6px 0",fontSize:11,fontWeight:700,cursor:"pointer"}}>✓ Approve</button>
                  <button style={{flex:1,background:C.redL,color:C.red,border:`1px solid ${C.red}`,borderRadius:6,padding:"6px 0",fontSize:11,fontWeight:700,cursor:"pointer"}}>✗ Deny</button>
                </div>
              )}
            </Card>
          ))}
        </>
      )}
    </div>
  );
}
