const logs = [
  { level:"INFO",    message:"User Admin logged in successfully",               time:"2025-05-27 11:45:00", service:"Auth"      },
  { level:"SUCCESS", message:"Deployment #47 completed successfully",           time:"2025-05-27 11:30:00", service:"CI/CD"     },
  { level:"INFO",    message:"New donor John Doe registered (O+)",              time:"2025-05-27 11:20:00", service:"Donors"    },
  { level:"WARNING", message:"Blood inventory O- below minimum threshold",      time:"2025-05-27 10:55:00", service:"Inventory" },
  { level:"INFO",    message:"Blood request fulfilled for A- at Green Life",    time:"2025-05-27 10:30:00", service:"Requests"  },
  { level:"ERROR",   message:"Build #45 failed - test suite error on line 42", time:"2025-05-25 15:20:00", service:"CI/CD"     },
  { level:"INFO",    message:"Camp 'Life Saver' scheduled for Jun 05",          time:"2025-05-27 09:10:00", service:"Camps"     },
  { level:"SUCCESS", message:"MongoDB backup completed successfully",           time:"2025-05-27 08:00:00", service:"Database"  },
];

const levelColor   = { INFO:"#4f8ef7", SUCCESS:"#22d47e", WARNING:"#fb923c", ERROR:"#ff3d5a" };
const levelBg      = { INFO:"rgba(79,142,247,0.12)", SUCCESS:"rgba(34,212,126,0.12)", WARNING:"rgba(251,146,60,0.12)", ERROR:"rgba(255,61,90,0.12)" };

export default function SystemLogs() {
  return (
    <div style={{ flex:1, overflowY:"auto", padding:"24px 20px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:800, color:"#fff" }}>System Logs</h1>
          <p style={{ fontSize:12, color:"#6b7294", marginTop:4 }}>Real-time application and server logs</p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {["All","INFO","SUCCESS","WARNING","ERROR"].map(f => (
            <button key={f} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.1)", color:"#8b92b8", padding:"6px 14px", borderRadius:8, fontSize:11, cursor:"pointer", fontWeight:500 }}>{f}</button>
          ))}
        </div>
      </div>

      <div style={{ background:"rgba(0,0,0,0.4)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, overflow:"hidden", fontFamily:"JetBrains Mono, monospace" }}>
        <div style={{ background:"rgba(255,255,255,0.03)", borderBottom:"1px solid rgba(255,255,255,0.06)", padding:"10px 16px", display:"flex", gap:8 }}>
          <div style={{ width:12, height:12, borderRadius:"50%", background:"#ff3d5a" }} />
          <div style={{ width:12, height:12, borderRadius:"50%", background:"#fb923c" }} />
          <div style={{ width:12, height:12, borderRadius:"50%", background:"#22d47e" }} />
          <span style={{ marginLeft:8, fontSize:11, color:"#4a5080" }}>system.log — blood-donation-network</span>
        </div>
        {logs.map((l,i) => (
          <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:12, padding:"10px 16px", borderBottom: i<logs.length-1?"1px solid rgba(255,255,255,0.04)":"none", transition:"background 0.15s" }}
            onMouseEnter={e => e.currentTarget.style.background="rgba(255,255,255,0.02)"}
            onMouseLeave={e => e.currentTarget.style.background="transparent"}>
            <span style={{ fontSize:10, color:"#4a5080", whiteSpace:"nowrap", marginTop:1, minWidth:145 }}>{l.time}</span>
            <span style={{ background:levelBg[l.level], color:levelColor[l.level], fontSize:9, fontWeight:800, padding:"2px 7px", borderRadius:4, flexShrink:0, letterSpacing:0.5 }}>{l.level}</span>
            <span style={{ background:"rgba(255,255,255,0.05)", color:"#6b7294", fontSize:9, padding:"2px 7px", borderRadius:4, flexShrink:0 }}>{l.service}</span>
            <span style={{ fontSize:12, color:"#c8cce0", flex:1 }}>{l.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}