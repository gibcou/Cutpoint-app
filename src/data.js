
export const C = {
  dark:"#0A0A0A",gold:"#C8A96E",white:"#FFFFFF",
  g100:"#F7F7F7",g200:"#EBEBEB",g300:"#CCCCCC",g500:"#888888",g700:"#444444",
  green:"#1A5C2A",greenL:"#E8F5E9",red:"#CC2222",redL:"#FFEBEE",
  blue:"#1A3A5C",blueL:"#E3F2FD",purple:"#4A1A7C",purpleL:"#F3E5F5",
};

export const mockClients = [
  { id:1, name:"Phosphene VFX", website:"phosphene.tv", status:"active", employee:"Alex K.", employeeId:1, retainer:5000, nextInvoice:"Jul 1", score:98, updatesUsed:3, updatesMax:8, contractEnd:"Dec 2026", email:"contact@phosphene.tv", joined:"Jan 2026", totalPaid:30000 },
  { id:2, name:"Zero VFX", website:"zerovfx.com", status:"active", employee:"Maria S.", employeeId:2, retainer:6000, nextInvoice:"Jul 1", score:94, updatesUsed:1, updatesMax:8, contractEnd:"Mar 2027", email:"ep@zerovfx.com", joined:"Feb 2026", totalPaid:36000 },
  { id:3, name:"Barnstorm VFX", website:"barnstormvfx.com", status:"renewal", employee:"Alex K.", employeeId:1, retainer:5000, nextInvoice:"Jul 1", score:87, updatesUsed:6, updatesMax:8, contractEnd:"Jul 2026", email:"info@barnstormvfx.com", joined:"Jul 2025", totalPaid:60000 },
  { id:4, name:"Cantina Creative", website:"cantinacreative.com", status:"active", employee:"James T.", employeeId:3, retainer:5500, nextInvoice:"Jul 1", score:91, updatesUsed:2, updatesMax:8, contractEnd:"Jun 2027", email:"hello@cantinacreative.com", joined:"Jun 2026", totalPaid:11000 },
];

export const mockTeam = [
  { id:1, name:"Alex K.", initials:"AK", role:"Developer", clients:[1,3], tasksComplete:47, location:"Los Angeles, CA", type:"W2", salary:102000, startDate:"Jan 1, 2026", email:"alex@cutpointvfx.com", payPeriod:"Jun 1–15", gross:5000, tax:1240, net:3760, pto:12, ptoUsed:3 },
  { id:2, name:"Maria S.", initials:"MS", role:"Developer", clients:[2], tasksComplete:39, location:"New York, NY", type:"W2", salary:102000, startDate:"Feb 1, 2026", email:"maria@cutpointvfx.com", payPeriod:"Jun 1–15", gross:5000, tax:1240, net:3760, pto:12, ptoUsed:1 },
  { id:3, name:"James T.", initials:"JT", role:"Account Manager", clients:[4], tasksComplete:28, location:"Austin, TX", type:"W2", salary:102000, startDate:"Mar 1, 2026", email:"james@cutpointvfx.com", payPeriod:"Jun 1–15", gross:5000, tax:1240, net:3760, pto:12, ptoUsed:0 },
  { id:4, name:"Reza M.", initials:"RM", role:"Developer", clients:[2,3,4], tasksComplete:52, location:"Kuala Lumpur, MY", type:"Deel EOR", salary:84000, startDate:"Mar 15, 2026", email:"reza@cutpointvfx.com", payPeriod:"Jun 1–30", gross:7000, tax:0, net:7000, pto:14, ptoUsed:2 },
  { id:5, name:"Sophie L.", initials:"SL", role:"Developer", clients:[1,2], tasksComplete:44, location:"Toronto, ON, CA", type:"Deel EOR", salary:84000, startDate:"Apr 1, 2026", email:"sophie@cutpointvfx.com", payPeriod:"Jun 1–30", gross:7000, tax:0, net:7000, pto:14, ptoUsed:0 },
];

export const mockMessages = [
  { id:1, from:"Phosphene VFX", content:"Hey can we update the showreel on the homepage? New GoT project just wrapped.", time:"2h ago", unread:true, type:"client" },
  { id:2, from:"Zero VFX", content:"Monthly report looks great. Love the speed improvements.", time:"5h ago", unread:false, type:"client" },
  { id:3, from:"Alex K.", content:"Barnstorm update is done. Pushed live 10 mins ago.", time:"1h ago", unread:true, type:"internal" },
  { id:4, from:"Maria S.", content:"Zero VFX wants a new case study page — is that in scope?", time:"3h ago", unread:true, type:"internal" },
];

export const mockTasks = [
  { id:1, client:"Phosphene VFX", clientId:1, type:"Showreel Update", priority:"urgent", status:"new", submitted:"1h ago" },
  { id:2, client:"Barnstorm VFX", clientId:3, type:"Portfolio Update", priority:"normal", status:"in_progress", submitted:"3h ago" },
  { id:3, client:"Zero VFX", clientId:2, type:"Text Change", priority:"normal", status:"complete", submitted:"1d ago" },
  { id:4, client:"Cantina Creative", clientId:4, type:"Image Swap", priority:"normal", status:"new", submitted:"30m ago" },
];

export const mockInvoices = [
  { id:1, month:"June 2026", amount:5000, status:"paid", date:"Jun 1" },
  { id:2, month:"May 2026", amount:5000, status:"paid", date:"May 1" },
  { id:3, month:"July 2026", amount:5000, status:"unpaid", date:"Jul 1" },
];

export const USER_DB = [
  {
    email: "ceo@cutpointvfx.com", password: "admin123",
    role: "admin", accessLevel: "admin", jobTitle: "Chief Executive Officer",
    name: "CEO", initials: "CP", title: "Chief Executive Officer", location: "Wyoming, USA",
  },
  {
    email: "alex@cutpointvfx.com", password: "alex123",
    role: "employee", accessLevel: "standard", jobTitle: "Developer",
    teamId: 1, name: "Alex K.", initials: "AK", title: "Developer · W2", location: "Los Angeles, CA",
  },
  {
    email: "maria@cutpointvfx.com", password: "maria123",
    role: "employee", accessLevel: "standard", jobTitle: "Developer",
    teamId: 2, name: "Maria S.", initials: "MS", title: "Developer · W2", location: "New York, NY",
  },
  {
    email: "james@cutpointvfx.com", password: "james123",
    role: "employee", accessLevel: "standard", jobTitle: "Account Manager",
    teamId: 3, name: "James T.", initials: "JT", title: "Account Manager · W2", location: "Austin, TX",
  },
  {
    email: "reza@cutpointvfx.com", password: "reza123",
    role: "employee", accessLevel: "standard", jobTitle: "Developer",
    teamId: 4, name: "Reza M.", initials: "RM", title: "Developer · Deel EOR", location: "Kuala Lumpur, MY",
  },
  {
    email: "sophie@cutpointvfx.com", password: "sophie123",
    role: "employee", accessLevel: "standard", jobTitle: "Developer",
    teamId: 5, name: "Sophie L.", initials: "SL", title: "Developer · Deel EOR", location: "Toronto, ON, CA",
  },
  {
    email: "contact@phosphene.tv",
    password: "client123",
    role: "client",
    clientId: 1,
    name: "Phosphene VFX",
    initials: "PH",
    title: "Executive Producer",
    location: "New York, NY",
  },
  {
    email: "ep@zerovfx.com",
    password: "client123",
    role: "client",
    clientId: 2,
    name: "Zero VFX",
    initials: "ZV",
    title: "Executive Producer",
    location: "Boston, MA",
  },
  {
    email: "info@barnstormvfx.com",
    password: "client123",
    role: "client",
    clientId: 3,
    name: "Barnstorm VFX",
    initials: "BV",
    title: "Studio Owner",
    location: "Los Angeles, CA",
  },
  {
    email: "hello@cantinacreative.com",
    password: "client123",
    role: "client",
    clientId: 4,
    name: "Cantina Creative",
    initials: "CC",
    title: "Managing Director",
    location: "Los Angeles, CA",
  },
];

export const NAV = {
  admin:[
    {id:"admin_dashboard",icon:"⬛",label:"Home"},
    {id:"admin_clients",icon:"🏢",label:"Clients"},
    {id:"admin_messages_screen",icon:"💬",label:"Messages"},
    {id:"admin_revenue",icon:"📈",label:"Revenue"},
    {id:"admin_team",icon:"👥",label:"Team"},
  ],
  employee:[
    {id:"emp_dashboard",icon:"⬛",label:"Home"},
    {id:"emp_tasks",icon:"✅",label:"Tasks"},
    {id:"emp_messages",icon:"💬",label:"Messages"},
    {id:"emp_payroll",icon:"💰",label:"HR & Pay"},
    {id:"emp_profile",icon:"👤",label:"Profile"},
  ],
  client:[
    {id:"client_dashboard",icon:"⬛",label:"Home"},
    {id:"client_request",icon:"📝",label:"Request"},
    {id:"client_messages",icon:"💬",label:"Messages"},
    {id:"client_invoices",icon:"📄",label:"Invoices"},
    {id:"client_contracts",icon:"✍️",label:"Contracts"},
  ],
};
