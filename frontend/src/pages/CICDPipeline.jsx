const runs = [
  { id:"#47", branch:"main",    status:"Success", time:"May 27 · 11:30 AM", duration:"3m 42s", by:"Jenkins" },
  { id:"#46", branch:"develop", status:"Success", time:"May 26 · 09:15 AM", duration:"4m 10s", by:"Jenkins" },
  { id:"#45", branch:"main",    status:"Failed",  time:"May 25 · 03:20 PM", duration:"1m 58s", by:"Jenkins" },
  { id:"#44", branch:"feature", status:"Success", time:"May 24 · 11:00 AM", duration:"3m 55s", by:"Jenkins" },
];

const steps = [
  { name:"Code Commit",  icon:"📝", status:"Completed", time:"0m 00s", color:"#22d47e" },
  { name:"Build",        icon:"🔨", status:"Completed", time:"1m 12s", color:"#22d47e" },
  { name:"Tests",        icon:"🧪", status:"Passed",    time:"0m 58s", color:"#22d47e" },
  { name:"Docker Build", icon:"🐳", status:"Completed", time:"1m 05s", color:"#22d47e" },
  { name:"Deploy",       icon:"🚀", status:"Deployed",  time:"0m 27s", color:"#22d47e" },
];

export default function CICDPipeline() {
  return (
    <div style={{ flex:1, overflowY:"auto", padding:"24px 20px" }}>
      <div style={{ marginBottom:20 }}>
        <h1 style={{ fontSize:22, fontWeight:800, color:"#fff" }}>CI/CD Pipeline</h1>
        <p style={{ fontSize:12, color:"#6b7294", marginTop:4 }}>Containerized deployment pipeline status</p>
      </div>

      {/* Status Banner */}
      <div style={{ background:"linear-gradient(135deg,rgba(34,212,126,0.1),rgba(34,212,126,0.05))", border:"1px solid rgba(34,212,126,0.25)", borderRadius:14, padding:20, marginBottom:16, display:"flex", alignItems:"center", gap:16 }}>
        <div style={{ width:48, height:48, borderRadius:12, background:"rgba(34,212,126,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>✅</div>
        <div>
          <div style={{ fontWeight:800, fontSize:16, color:"#22d47e" }}>Deployment Successful</div>
          <div style={{ fontSize:12, color:"#6b7294", marginTop:2 }}>Last deployed: May 27, 2025 at 11:30 AM · Build #47 · by Jenkins</div>
        </div>
        <div style={{ marginLeft:"auto", display:"flex", gap:10 }}>
          <div style={{ width:46, height:46, borderRadius:"50%", background:"linear-gradient(135deg,#4f8ef7,#2563eb)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:13, marginRight:-10, zIndex:1 }}>CI</div>
          <div style={{ width:46, height:46, borderRadius:"50%", background:"linear-gradient(135deg,#22d47e,#16a355)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:13 }}>CD</div>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        {/* Pipeline Steps */}
        <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:20 }}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:18 }}>Pipeline Stages</div>
          {steps.map((s,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:14, marginBottom: i<steps.length-1?16:0, position:"relative" }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
                <div style={{ width:38, height:38, borderRadius:10, background:`${s.color}15`, border:`1px solid ${s.color}30`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>{s.icon}</div>
                {i<steps.length-1 && <div style={{ width:2, height:18, background:"rgba(34,212,126,0.2)", marginTop:2 }} />}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:700 }}>{s.name}</div>
                <div style={{ fontSize:11, color:s.color }}>{s.status}</div>
              </div>
              <div style={{ fontSize:11, color:"#4a5080" }}>{s.time}</div>
              <div style={{ width:20, height:20, borderRadius:"50%", background:s.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, color:"#fff", fontWeight:700 }}>✓</div>
            </div>
          ))}
        </div>

        {/* Build History */}
        <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:20 }}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:16 }}>Build History</div>
          {runs.map((r,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 0", borderBottom: i<runs.length-1?"1px solid rgba(255,255,255,0.05)":"none" }}>
              <div style={{ width:36, height:36, borderRadius:8, background: r.status==="Success"?"rgba(34,212,126,0.12)":"rgba(255,61,90,0.12)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>
                {r.status==="Success" ? "✅" : "❌"}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:700 }}>Build {r.id} <span style={{ fontSize:11, color:"#6b7294", fontWeight:400 }}>· {r.branch}</span></div>
                <div style={{ fontSize:11, color:"#4a5080", marginTop:2 }}>{r.time} · {r.duration}</div>
              </div>
              <span style={{ background: r.status==="Success"?"rgba(34,212,126,0.12)":"rgba(255,61,90,0.12)", color: r.status==="Success"?"#22d47e":"#ff3d5a", border:`1px solid ${r.status==="Success"?"rgba(34,212,126,0.3)":"rgba(255,61,90,0.3)"}`, fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:6 }}>{r.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}