import { useState } from 'react';
import Dashboard from './pages/Dashboard';
import Donors from './pages/Donors';
import Requests from './pages/Requests';
import Camps from './pages/Camps';
import BloodInventoryPage from './pages/BloodInventoryPage';
import SearchDonor    from './pages/SearchDonor';
import Reports        from './pages/Reports';
import Notifications  from './pages/Notifications';
import UsersRoles     from './pages/UsersRoles';
import CICDPipeline   from './pages/CICDPipeline';
import SystemLogs     from './pages/SystemLogs';
import Settings       from './pages/Settings';

export default function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  const renderPage = () => {
    switch(activePage) {
      case 'Dashboard':      return <Dashboard setActivePage={setActivePage} />;
      case 'Donors':         return <Donors />;
      case 'Requests':       return <Requests />;
      case 'Camps':          return <Camps />;
      case 'Blood Inventory':return <BloodInventoryPage />;
      case 'Search Donor':    return <SearchDonor />;
      case 'Reports':         return <Reports />;
      case 'Notifications':   return <Notifications />;
      case 'Users & Roles':   return <UsersRoles />;
      case 'CI/CD Pipeline':  return <CICDPipeline />;
      case 'System Logs':     return <SystemLogs />;
      case 'Settings':        return <Settings />;
    default: return <Dashboard />;
    }
  };

  const navItems = [
    { icon:"⊞", label:"Dashboard" },
    { icon:"👥", label:"Donors" },
    { icon:"📋", label:"Requests" },
    { icon:"🏕️", label:"Camps" },
    { icon:"🩸", label:"Blood Inventory" },
    { icon:"🔍", label:"Search Donor" },
    { icon:"📊", label:"Reports" },
    { icon:"🔔", label:"Notifications", badge:"5" },
    { icon:"👤", label:"Users & Roles" },
    { icon:"⚙️", label:"CI/CD Pipeline" },
    { icon:"📜", label:"System Logs" },
    { icon:"⚙️", label:"Settings" },
  ];

  return (
    <div style={{ display:"flex", height:"100vh", background:"#080b14", color:"#e8eaf4", fontFamily:"Outfit,sans-serif", overflow:"hidden" }}>

      {/* SIDEBAR */}
      <aside style={{ width:220, background:"#0d1020", borderRight:"1px solid rgba(255,255,255,0.06)", display:"flex", flexDirection:"column", flexShrink:0, overflowY:"auto" }}>
        <div style={{ padding:"18px 16px", borderBottom:"1px solid rgba(255,255,255,0.06)", display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:38, height:38, background:"linear-gradient(135deg,#ff3d5a,#c41230)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>🩸</div>
          <div>
            <div style={{ fontSize:10, color:"#6b7294" }}>Community Blood</div>
            <div style={{ fontSize:13, fontWeight:800, color:"#ff3d5a" }}>Donation Network</div>
          </div>
        </div>

        <div style={{ padding:"10px 8px", flex:1 }}>
          {navItems.map((item,i) => (
            <div key={i} onClick={() => setActivePage(item.label)}
              style={{
                display:"flex", alignItems:"center", gap:10, padding:"9px 12px",
                borderRadius:10, marginBottom:2, cursor:"pointer",
                background: activePage===item.label ? "linear-gradient(90deg,rgba(255,61,90,0.25),rgba(255,61,90,0.08))" : "transparent",
                color: activePage===item.label ? "#fff" : "#6b7294",
                fontWeight: activePage===item.label ? 600 : 400,
                borderLeft: activePage===item.label ? "2px solid #ff3d5a" : "2px solid transparent",
                fontSize:12.5, transition:"all 0.2s",
              }}>
              <span style={{ fontSize:14 }}>{item.icon}</span>
              <span style={{ flex:1 }}>{item.label}</span>
              {item.badge && <span style={{ background:"#ff3d5a", color:"#fff", fontSize:9, fontWeight:700, padding:"1px 6px", borderRadius:20 }}>{item.badge}</span>}
            </div>
          ))}
        </div>

        <div style={{ margin:"10px 12px 16px", background:"linear-gradient(135deg,rgba(255,61,90,0.1),rgba(180,20,50,0.06))", border:"1px solid rgba(255,61,90,0.2)", borderRadius:14, padding:16, textAlign:"center" }}>
          <div style={{ fontSize:40, marginBottom:8 }}>❤️</div>
          <div style={{ fontWeight:800, fontSize:13, marginBottom:4 }}>Every Drop Counts</div>
          <div style={{ fontSize:11, color:"#6b7294", marginBottom:12, lineHeight:1.5 }}>Be a hero. Donate blood.<br/>Save lives.</div>
          <button style={{ width:"100%", background:"linear-gradient(135deg,#ff3d5a,#c41230)", color:"#fff", border:"none", padding:"9px 12px", borderRadius:22, fontSize:12, fontWeight:700, cursor:"pointer" }}>♥ Register as Donor</button>
        </div>
      </aside>

      {/* MAIN */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* Topbar */}
        <header style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 20px", background:"rgba(10,13,24,0.95)", borderBottom:"1px solid rgba(255,255,255,0.06)", flexShrink:0 }}>
          <div style={{ flex:1, maxWidth:380, display:"flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:10, padding:"8px 14px" }}>
            <span style={{ color:"#4a5080" }}>🔍</span>
            <input placeholder="Search donors, requests, camps..." style={{ background:"none", border:"none", outline:"none", color:"#e8eaf4", fontSize:12, flex:1, fontFamily:"Outfit,sans-serif" }} />
          </div>
          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:10, padding:"8px 14px", fontSize:12, color:"#8b92b8" }}>📅 May 20 – May 27, 2025</div>
            <div style={{ width:36, height:36, background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
              🔔
              <div style={{ position:"absolute", top:4, right:4, width:14, height:14, background:"#ff3d5a", borderRadius:"50%", fontSize:8, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700 }}>5</div>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ width:34, height:34, borderRadius:"50%", background:"linear-gradient(135deg,#667eea,#764ba2)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, border:"2px solid #ff3d5a" }}>A</div>
              <div>
                <div style={{ fontSize:13, fontWeight:700 }}>Admin</div>
                <div style={{ fontSize:10, color:"#4a5080" }}>Super Admin</div>
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div style={{ flex:1, display:"flex", overflow:"hidden" }}>
          {renderPage()}
        </div>
      </div>
    </div>
  );
}