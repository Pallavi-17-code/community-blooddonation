import { useState } from 'react';

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode,       setDarkMode]      = useState(true);
  const [autoBackup,     setAutoBackup]    = useState(true);
  const [emailAlerts,    setEmailAlerts]   = useState(false);

  const Toggle = ({ value, onChange }) => (
    <div onClick={() => onChange(!value)} style={{ width:44, height:24, borderRadius:12, background: value?"#ff3d5a":"rgba(255,255,255,0.1)", cursor:"pointer", position:"relative", transition:"background 0.2s", flexShrink:0 }}>
      <div style={{ width:18, height:18, borderRadius:"50%", background:"#fff", position:"absolute", top:3, left: value?23:3, transition:"left 0.2s" }} />
    </div>
  );

  return (
    <div style={{ flex:1, overflowY:"auto", padding:"24px 20px" }}>
      <div style={{ marginBottom:20 }}>
        <h1 style={{ fontSize:22, fontWeight:800, color:"#fff" }}>Settings</h1>
        <p style={{ fontSize:12, color:"#6b7294", marginTop:4 }}>Configure system preferences and account settings</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        {/* General */}
        <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:20 }}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:16, color:"#ff3d5a" }}>⚙️ General</div>
          {[
            { label:"Push Notifications", desc:"Receive alerts for urgent requests", value:notifications, fn:setNotifications },
            { label:"Dark Mode",          desc:"Use dark theme (recommended)",        value:darkMode,       fn:setDarkMode       },
            { label:"Auto Backup",        desc:"Daily database backup at midnight",   value:autoBackup,     fn:setAutoBackup     },
            { label:"Email Alerts",       desc:"Send critical alerts via email",      value:emailAlerts,    fn:setEmailAlerts    },
          ].map((s,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 0", borderBottom: i<3?"1px solid rgba(255,255,255,0.05)":"none" }}>
              <div>
                <div style={{ fontSize:13, fontWeight:600 }}>{s.label}</div>
                <div style={{ fontSize:11, color:"#6b7294", marginTop:2 }}>{s.desc}</div>
              </div>
              <Toggle value={s.value} onChange={s.fn} />
            </div>
          ))}
        </div>

        {/* Profile */}
        <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:20 }}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:16, color:"#ff3d5a" }}>👤 Profile</div>
          {[
            { label:"Full Name",    value:"Admin User",         type:"text"     },
            { label:"Email",        value:"admin@blood.com",    type:"email"    },
            { label:"Phone",        value:"+1 234 567 8900",    type:"tel"      },
            { label:"Organization", value:"Blood Donation HQ",  type:"text"     },
          ].map((f,i) => (
            <div key={i} style={{ marginBottom:14 }}>
              <div style={{ fontSize:11, color:"#6b7294", marginBottom:6 }}>{f.label}</div>
              <input defaultValue={f.value} type={f.type}
                style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:8, padding:"9px 12px", color:"#e8eaf4", fontSize:13, outline:"none", fontFamily:"Outfit,sans-serif" }}
                onFocus={e => e.target.style.borderColor="rgba(255,61,90,0.5)"}
                onBlur={e  => e.target.style.borderColor="rgba(255,255,255,0.1)"} />
            </div>
          ))}
          <button style={{ width:"100%", background:"linear-gradient(135deg,#ff3d5a,#c41230)", color:"#fff", border:"none", padding:"10px", borderRadius:10, fontSize:13, fontWeight:700, cursor:"pointer", marginTop:4 }}>Save Changes</button>
        </div>

        {/* System Info */}
        <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:20, gridColumn:"span 2" }}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:16, color:"#ff3d5a" }}>🖥️ System Information</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
            {[
              { label:"Version",    value:"v2.1.0"      },
              { label:"Backend",    value:"Node.js 18"  },
              { label:"Database",   value:"MongoDB 6.0" },
              { label:"Container",  value:"Docker 24.0" },
            ].map((s,i) => (
              <div key={i} style={{ background:"rgba(255,255,255,0.03)", borderRadius:10, padding:14 }}>
                <div style={{ fontSize:11, color:"#6b7294", marginBottom:4 }}>{s.label}</div>
                <div style={{ fontSize:14, fontWeight:700, color:"#22d47e" }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}