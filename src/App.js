import React, { useState } from 'react';
import './App.css';
import { C, NAV } from './data';
import LoginScreen from './LoginScreen';
import AdminDashboard from './admin/AdminDashboard';
import AdminClients from './admin/AdminClients';
import AdminClientDetail from './admin/AdminClientDetail';
import AdminRevenue from './admin/AdminRevenue';
import AdminTeamList from './admin/AdminTeamList';
import AdminTeamDetail from './admin/AdminTeamDetail';
import AdminMessages from './admin/AdminMessages';
import EmployeeDashboard from './employee/EmployeeDashboard';
import EmployeeTasks from './employee/EmployeeTasks';
import EmployeeMessages from './employee/EmployeeMessages';
import EmployeePayroll from './employee/EmployeePayroll';
import EmployeeMyClients from './employee/EmployeeMyClients';
import EmployeeClientPortal from './employee/EmployeeClientPortal';
import ClientDashboard from './client/ClientDashboard';





export default function App() {
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState(null);
  const [selectedClient, setSelectedClient] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    if (loggedInUser.role === 'admin') setScreen('admin_dashboard');
    if (loggedInUser.role === 'employee') setScreen('emp_dashboard');
    if (loggedInUser.role === 'client') setScreen('client_dashboard');
  };

  if (!user) return <LoginScreen onLogin={handleLogin} />;

  const Nav = ({ role }) => (
    <div style={{position:"fixed",bottom:0,left:0,right:0,background:C.dark,borderTop:`2px solid ${C.gold}`,display:"flex",justifyContent:"space-around",padding:"8px 4px 4px"}}>
      {(NAV[role] || []).map(item => (
        <button key={item.id} onClick={() => setScreen(item.id)} style={{background:"none",border:"none",color:screen===item.id?C.gold:C.g500,cursor:"pointer",textAlign:"center",padding:4,fontSize:18}}>
          <div>{item.icon}</div>
          <div style={{fontSize:9,fontWeight:700,marginTop:2}}>{item.label}</div>
        </button>
      ))}
      <button onClick={() => setUser(null)} style={{background:"none",border:"none",color:C.g500,cursor:"pointer",textAlign:"center",padding:4,fontSize:18}}>
        <div>🚪</div>
        <div style={{fontSize:9,fontWeight:700,marginTop:2}}>Logout</div>
      </button>
    </div>
  );

  const SCREENS = {
    admin_dashboard: <AdminDashboard setScreen={setScreen} setSelectedClient={setSelectedClient} />,
    admin_clients: <AdminClients setScreen={setScreen} setSelectedClient={setSelectedClient} />,
    admin_client_detail: <AdminClientDetail client={selectedClient} setScreen={setScreen} />,
    admin_revenue: <AdminRevenue />,
    admin_team: <AdminTeamList setScreen={setScreen} setSelectedMember={setSelectedMember} />,
    admin_team_detail: <AdminTeamDetail member={selectedMember} setScreen={setScreen} onUpdateMember={() => {}} />,
    admin_messages_screen: <AdminMessages />,
    emp_dashboard: <EmployeeDashboard setScreen={setScreen} />,
    emp_tasks: <EmployeeTasks />,
    emp_messages: <EmployeeMessages />,
    emp_payroll: <EmployeePayroll />,
    emp_my_clients: <EmployeeMyClients user={user} setScreen={setScreen} setSelectedClient={setSelectedClient} />,
    emp_client_portal: <EmployeeClientPortal client={selectedClient} setScreen={setScreen} />,
    client_dashboard: <ClientDashboard setScreen={setScreen} />
    
    
    
  };

  return (
    <div className="App">
      <div style={{padding:16,paddingBottom:80}}>
        {SCREENS[screen] || <div>Screen not found</div>}
      </div>
      <Nav role={user.role} />
    </div>
  );
}
