export default function Donors() {
  const donors = [
    { name:"John Doe",    blood:"O+", city:"New York",   phone:"9876543210", status:"Available",     date:"2025-05-01" },
    { name:"Jane Smith",  blood:"A+", city:"Boston",     phone:"9876543211", status:"Not Available", date:"2025-04-20" },
    { name:"Mike Johnson",blood:"B+", city:"Chicago",    phone:"9876543212", status:"Available",     date:"2025-05-10" },
    { name:"Sarah Lee",   blood:"AB+",city:"Los Angeles",phone:"9876543213", status:"Available",     date:"2025-03-15" },
    { name:"Tom Brown",   blood:"O-", city:"New York",   phone:"9876543214", status:"Available",     date:"2025-05-18" },
    { name:"Amy Wilson",  blood:"A-", city:"Boston",     phone:"9876543215", status:"Not Available", date:"2025-02-28" },
  ];

  return (
    <div style={{ flex:1, overflowY:"auto", padding:"24px 20px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:800, color:"#fff" }}>Donors</h1>
          <p style={{ fontSize:12, color:"#6b7294", marginTop:4 }}>Manage all registered blood donors</p>
        </div>
        <button style={{ background:"linear-gradient(135deg,#ff3d5a,#c41230)", color:"#fff", border:"none", padding:"10px 20px", borderRadius:10, fontSize:13, fontWeight:700, cursor:"pointer" }}>
          + Add Donor
        </button>
      </div>

      {/* Search */}
      <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:12, padding:16, marginBottom:16, display:"flex", gap:12 }}>
        <input placeholder="🔍  Search donors by name, blood type, city..." style={{ flex:1, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:8, padding:"8px 14px", color:"#e8eaf4", fontSize:12, outline:"none", fontFamily:"Outfit,sans-serif" }} />
        <select style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:8, padding:"8px 14px", color:"#e8eaf4", fontSize:12, outline:"none" }}>
          <option>All Blood Types</option>
          {["O+","O-","A+","A-","B+","B-","AB+","AB-"].map(t => <option key={t}>{t}</option>)}
        </select>
      </div>

      {/* Table */}
      <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"rgba(255,255,255,0.04)", borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
              {["Name","Blood Type","City","Phone","Status","Registered"].map(h => (
                <th key={h} style={{ padding:"12px 16px", textAlign:"left", fontSize:11, color:"#6b7294", fontWeight:600, letterSpacing:0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {donors.map((d,i) => (
              <tr key={i} style={{ borderBottom:"1px solid rgba(255,255,255,0.04)", transition:"background 0.2s", cursor:"pointer" }}
                onMouseEnter={e => e.currentTarget.style.background="rgba(255,61,90,0.04)"}
                onMouseLeave={e => e.currentTarget.style.background="transparent"}>
                <td style={{ padding:"12px 16px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:32, height:32, borderRadius:"50%", background:"linear-gradient(135deg,#ff3d5a,#c41230)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:12 }}>{d.name[0]}</div>
                    <span style={{ fontSize:13, fontWeight:600 }}>{d.name}</span>
                  </div>
                </td>
                <td style={{ padding:"12px 16px" }}>
                  <span style={{ background:"rgba(255,61,90,0.15)", color:"#ff3d5a", border:"1px solid rgba(255,61,90,0.3)", padding:"3px 10px", borderRadius:6, fontSize:12, fontWeight:700 }}>{d.blood}</span>
                </td>
                <td style={{ padding:"12px 16px", fontSize:12, color:"#8b92b8" }}>{d.city}</td>
                <td style={{ padding:"12px 16px", fontSize:12, color:"#8b92b8" }}>{d.phone}</td>
                <td style={{ padding:"12px 16px" }}>
                  <span style={{ background: d.status==="Available"?"rgba(34,212,126,0.12)":"rgba(251,146,60,0.12)", color: d.status==="Available"?"#22d47e":"#fb923c", border:`1px solid ${d.status==="Available"?"rgba(34,212,126,0.3)":"rgba(251,146,60,0.3)"}`, padding:"3px 10px", borderRadius:6, fontSize:11, fontWeight:600 }}>{d.status}</span>
                </td>
                <td style={{ padding:"12px 16px", fontSize:12, color:"#6b7294" }}>{d.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}