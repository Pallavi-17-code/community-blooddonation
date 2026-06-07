export default function Camps() {
  const camps = [
    { name:"Mega Blood Donation Camp",  location:"Central Park, New York",        date:"May 28, 2025", capacity:200, registered:145, status:"Upcoming" },
    { name:"Community Blood Drive",     location:"City Community Center, Boston", date:"May 30, 2025", capacity:150, registered:98,  status:"Upcoming" },
    { name:"Youth Blood Donation Camp", location:"College Ground, Chicago",       date:"Jun 02, 2025", capacity:100, registered:60,  status:"Upcoming" },
    { name:"Life Saver Camp",           location:"Unity Hall, Los Angeles",       date:"Jun 05, 2025", capacity:250, registered:180, status:"Upcoming" },
    { name:"Summer Donation Drive",     location:"City Park, Houston",            date:"Apr 10, 2025", capacity:180, registered:180, status:"Completed"},
  ];

  return (
    <div style={{ flex:1, overflowY:"auto", padding:"24px 20px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:800, color:"#fff" }}>Camps</h1>
          <p style={{ fontSize:12, color:"#6b7294", marginTop:4 }}>Manage blood donation camps and drives</p>
        </div>
        <button style={{ background:"linear-gradient(135deg,#ff3d5a,#c41230)", color:"#fff", border:"none", padding:"10px 20px", borderRadius:10, fontSize:13, fontWeight:700, cursor:"pointer" }}>
          + Add Camp
        </button>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
        {camps.map((c,i) => (
          <div key={i} style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:18, transition:"all 0.2s", cursor:"pointer" }}
            onMouseEnter={e => e.currentTarget.style.transform="translateY(-3px)"}
            onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
              <div style={{ width:44, height:44, background:"rgba(255,61,90,0.12)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🏥</div>
              <span style={{ background: c.status==="Upcoming"?"rgba(79,142,247,0.15)":"rgba(34,212,126,0.15)", color: c.status==="Upcoming"?"#4f8ef7":"#22d47e", border:`1px solid ${c.status==="Upcoming"?"rgba(79,142,247,0.3)":"rgba(34,212,126,0.3)"}`, fontSize:10, fontWeight:700, padding:"3px 10px", borderRadius:6 }}>{c.status}</span>
            </div>
            <div style={{ fontSize:14, fontWeight:700, marginBottom:4 }}>{c.name}</div>
            <div style={{ fontSize:11, color:"#6b7294", marginBottom:4 }}>📍 {c.location}</div>
            <div style={{ fontSize:11, color:"#6b7294", marginBottom:14 }}>📅 {c.date}</div>
            <div style={{ marginBottom:8 }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"#6b7294", marginBottom:5 }}>
                <span>Registered</span>
                <span style={{ color:"#e8eaf4", fontWeight:600 }}>{c.registered}/{c.capacity}</span>
              </div>
              <div style={{ height:5, background:"rgba(255,255,255,0.06)", borderRadius:3, overflow:"hidden" }}>
                <div style={{ height:"100%", width:`${(c.registered/c.capacity)*100}%`, background:"linear-gradient(90deg,#ff3d5a80,#ff3d5a)", borderRadius:3 }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}