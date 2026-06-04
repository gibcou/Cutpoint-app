import React, { useState } from 'react';
import { mockTasks, C } from '../data';
import { Badge, Card, PageHeader } from '../components';

export default function EmployeeTasks() {
  const [tasks, setTasks] = useState(mockTasks);
  const next = { new:"in_progress", in_progress:"complete" };
  return (
    <div>
      <PageHeader eyebrow="My Tasks" title="Task Queue" />
      {tasks.map(t=>(
        <Card key={t.id} style={{padding:"12px 14px"}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
            <div>
              <div style={{fontSize:13,fontWeight:700}}>{t.client}</div>
              <div style={{fontSize:10,color:C.g500}}>{t.type} · {t.submitted}</div>
            </div>
            <Badge label={t.status==="complete"?"Complete":t.status==="in_progress"?"In Progress":"New"} color={t.status==="complete"?"green":t.status==="in_progress"?"blue":"gold"} />
          </div>
          {t.status!=="complete"&&(
            <button onClick={()=>setTasks(p=>p.map(p=>p.id===t.id?{...p,status:next[p.status]||p.status}:p))} style={{width:"100%",background:t.status==="new"?C.gold:C.green,color:t.status==="new"?C.dark:C.white,border:"none",borderRadius:6,padding:"7px 0",fontSize:11,fontWeight:700,cursor:"pointer"}}>
              {t.status==="new"?"▶ Start Task":"✓ Mark Complete"}
            </button>
          )}
        </Card>
      ))}
    </div>
  );
}
