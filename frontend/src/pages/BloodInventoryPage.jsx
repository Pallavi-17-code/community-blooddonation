export default function BloodInventoryPage() {
  const inventory = [
    { type:"O+",  units:120, min:50, max:200, color:"#ff3d5a" },
    { type:"A+",  units:98,  min:50, max:200, color:"#4f8ef7" },
    { type:"B+",  units:76,  min:50, max:200, color:"#22d47e" },
    { type:"AB+", units:45,  min:30, max:150, color:"#a855f7" },
    { type:"O-",  units:32,  min:40, max:150, color:"#fb923c" },
    { type:"A-",  units:28,  min:40, max:150, color:"#06d6d6" },
    { type:"B-",  units:15,  min:30, max:100, color:"#f43f5e" },
    { type:"AB-", units:10,  min:20, max:100, color:"#8b5cf6" },
  ];

  return (
    <div style={{ flex:1, overflowY:"auto", padding:"24px 20px" }}>
      <div style={{ marginBottom:20 }}>
        <h1 style={{ fontSize:22, fontWeight:800, color:"#fff" }}>Blood Inventory</h1>
        <p style={{ fontSize:12, color:"#6b7294", marginTop:4 }}>Real-time blood stock levels across all types</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
        {inventory.map((b,i) => {
          const pct = Math.round((b.units/b.max)*100);
          const status = b.units < b.min ? "Critical" : b.units < b.min*1.5 ? "Low" : "Good";
          const statusColor = status==="Critical"?"#ff3d5a":status==="Low"?"#fb923c":"#22d47e";
          return (
            <div key={i} style={{ background:"rgba(255,255,255,0.02)", border:`1px solid ${b.color}25`, borderRadius:14, padding:20, position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:-15, right:-15, width:70, height:70, borderRadius:"50%", background:`radial-gradient(circle,${b.color}20,transparent 70%)` }} />
              <div style={{ fontSize:28, fontWeight:900, color:b.color, marginBottom:4 }}>{b.type}</div>
              <div style={{ fontSize:32, fontWeight:900, color:"#fff", marginBottom:2 }}>{b.units}</div>
              <div style={{ fontSize:11, color:"#6b7294", marginBottom:14 }}>units available</div>
              <div style={{ height:6, background:"rgba(255,255,255,0.06)", borderRadius:3, overflow:"hidden", marginBottom:8 }}>
                <div style={{ height:"100%", width:`${pct}%`, background:`linear-gradient(90deg,${b.color}60,${b.color})`, borderRadius:3, transition:"width 1s" }} />
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:10, color:"#4a5080" }}>{pct}% capacity</span>
                <span style={{ background:`${statusColor}15`, color:statusColor, border:`1px solid ${statusColor}30`, fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:5 }}>{status}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}