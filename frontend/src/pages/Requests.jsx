export default function Requests() {
  const requests = [
    { type:"O+",  hospital:"City Hospital",       city:"New York",    units:2, urgency:"Urgent", status:"Pending",   time:"10 mins ago" },
    { type:"A-",  hospital:"Green Life Hospital", city:"Boston",      units:1, urgency:"Medium", status:"Accepted",  time:"1 hour ago"  },
    { type:"B+",  hospital:"Sunshine Hospital",   city:"Chicago",     units:3, urgency:"Low",    status:"Fulfilled", time:"3 hours ago" },
    { type:"AB+", hospital:"Care Hospital",       city:"Los Angeles", units:2, urgency:"Medium", status:"Pending",   time:"5 hours ago" },
    { type:"O-",  hospital:"City Medical Center", city:"New York",    units:4, urgency:"Urgent", status:"Pending",   time:"6 hours ago" },
  ];

  const urgencyColor = { Urgent:"#ff3d5a", Medium:"#fb923c", Low:"#22d47e" };
  const statusColor  = { Pending:"#fb923c", Accepted:"#4f8ef7", Fulfilled:"#22d47e", Cancelled:"#ff3d5a" };

  return (
    <div style={{ flex:1, overflowY:"auto", padding:"24px 20px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:800, color:"#fff" }}>Blood Requests</h1>
          <p style={{ fontSize:12, color:"#6b7294", marginTop:4 }}>Track and manage all blood requests</p>
        </div>
        <button style={{ background:"linear-gradient(135deg,#ff3d5a,#c41230)", color:"#fff", border:"none", padding:"10px 20px", borderRadius:10, fontSize:13, fontWeight:700, cursor:"pointer" }}>
          + New Request
        </button>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:16 }}>
        {[
          { label:"Total Requests", value:"86",  color:"#ff3d5a" },
          { label:"Pending",        value:"42",  color:"#fb923c" },
          { label:"Accepted",       value:"28",  color:"#4f8ef7" },
          { label:"Fulfilled",      value:"16",  color:"#22d47e" },
        ].map((s,i) => (
          <div key={i} style={{ background:"rgba(255,255,255,0.02)", border:`1px solid ${s.color}25`, borderRadius:12, padding:"14px 16px" }}>
            <div style={{ fontSize:11, color:"#6b7294", marginBottom:6 }}>{s.label}</div>
            <div style={{ fontSize:26, fontWeight:900, color:s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"rgba(255,255,255,0.04)", borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
              {["Blood Type","Hospital","City","Units","Urgency","Status","Time"].map(h => (
                <th key={h} style={{ padding:"12px 16px", textAlign:"left", fontSize:11, color:"#6b7294", fontWeight:600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {requests.map((r,i) => (
              <tr key={i} style={{ borderBottom:"1px solid rgba(255,255,255,0.04)" }}
                onMouseEnter={e => e.currentTarget.style.background="rgba(255,61,90,0.04)"}
                onMouseLeave={e => e.currentTarget.style.background="transparent"}>
                <td style={{ padding:"12px 16px" }}>
                  <span style={{ background:"rgba(255,61,90,0.15)", color:"#ff3d5a", border:"1px solid rgba(255,61,90,0.3)", padding:"3px 10px", borderRadius:6, fontSize:13, fontWeight:800 }}>{r.type}</span>
                </td>
                <td style={{ padding:"12px 16px", fontSize:12, fontWeight:600 }}>{r.hospital}</td>
                <td style={{ padding:"12px 16px", fontSize:12, color:"#8b92b8" }}>{r.city}</td>
                <td style={{ padding:"12px 16px", fontSize:12, color:"#e8eaf4", fontWeight:700 }}>{r.units} units</td>
                <td style={{ padding:"12px 16px" }}>
                  <span style={{ background:`${urgencyColor[r.urgency]}15`, color:urgencyColor[r.urgency], border:`1px solid ${urgencyColor[r.urgency]}30`, padding:"3px 10px", borderRadius:5, fontSize:11, fontWeight:700 }}>{r.urgency}</span>
                </td>
                <td style={{ padding:"12px 16px" }}>
                  <span style={{ background:`${statusColor[r.status]}15`, color:statusColor[r.status], border:`1px solid ${statusColor[r.status]}30`, padding:"3px 10px", borderRadius:5, fontSize:11, fontWeight:600 }}>{r.status}</span>
                </td>
                <td style={{ padding:"12px 16px", fontSize:11, color:"#6b7294" }}>{r.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}