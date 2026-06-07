import { useState } from 'react';

const allDonors = [
  { name:"John Doe",     blood:"O+",  city:"New York",    phone:"9876543210", available:true  },
  { name:"Jane Smith",   blood:"A+",  city:"Boston",      phone:"9876543211", available:false },
  { name:"Mike Johnson", blood:"B+",  city:"Chicago",     phone:"9876543212", available:true  },
  { name:"Sarah Lee",    blood:"AB+", city:"Los Angeles", phone:"9876543213", available:true  },
  { name:"Tom Brown",    blood:"O-",  city:"New York",    phone:"9876543214", available:true  },
  { name:"Amy Wilson",   blood:"A-",  city:"Boston",      phone:"9876543215", available:false },
  { name:"Chris Evans",  blood:"B-",  city:"Chicago",     phone:"9876543216", available:true  },
  { name:"Lisa Ray",     blood:"AB-", city:"Houston",     phone:"9876543217", available:true  },
];

export default function SearchDonor() {
  const [search, setSearch]   = useState('');
  const [blood,  setBlood]    = useState('All');
  const [city,   setCity]     = useState('All');

  const filtered = allDonors.filter(d => {
    const matchName  = d.name.toLowerCase().includes(search.toLowerCase());
    const matchBlood = blood === 'All' || d.blood === blood;
    const matchCity  = city  === 'All' || d.city  === city;
    return matchName && matchBlood && matchCity;
  });

  return (
    <div style={{ flex:1, overflowY:"auto", padding:"24px 20px" }}>
      <div style={{ marginBottom:20 }}>
        <h1 style={{ fontSize:22, fontWeight:800, color:"#fff" }}>Search Donor</h1>
        <p style={{ fontSize:12, color:"#6b7294", marginTop:4 }}>Find blood donors by name, blood type or city</p>
      </div>

      {/* Filters */}
      <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:20, marginBottom:20, display:"flex", gap:12, flexWrap:"wrap" }}>
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="🔍  Search by donor name..."
          style={{ flex:2, minWidth:200, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 14px", color:"#e8eaf4", fontSize:13, outline:"none", fontFamily:"Outfit,sans-serif" }} />
        <select value={blood} onChange={e => setBlood(e.target.value)}
          style={{ flex:1, minWidth:140, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 14px", color:"#e8eaf4", fontSize:13, outline:"none" }}>
          <option value="All">All Blood Types</option>
          {["O+","O-","A+","A-","B+","B-","AB+","AB-"].map(t => <option key={t}>{t}</option>)}
        </select>
        <select value={city} onChange={e => setCity(e.target.value)}
          style={{ flex:1, minWidth:140, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 14px", color:"#e8eaf4", fontSize:13, outline:"none" }}>
          <option value="All">All Cities</option>
          {["New York","Boston","Chicago","Los Angeles","Houston"].map(c => <option key={c}>{c}</option>)}
        </select>
        <button style={{ background:"linear-gradient(135deg,#ff3d5a,#c41230)", color:"#fff", border:"none", padding:"10px 24px", borderRadius:10, fontSize:13, fontWeight:700, cursor:"pointer" }}>Search</button>
      </div>

      {/* Results */}
      <div style={{ marginBottom:12, fontSize:12, color:"#6b7294" }}>{filtered.length} donor(s) found</div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
        {filtered.map((d,i) => (
          <div key={i} style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:18, transition:"all 0.2s", cursor:"pointer" }}
            onMouseEnter={e => e.currentTarget.style.borderColor="rgba(255,61,90,0.3)"}
            onMouseLeave={e => e.currentTarget.style.borderColor="rgba(255,255,255,0.08)"}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
              <div style={{ width:46, height:46, borderRadius:"50%", background:"linear-gradient(135deg,#ff3d5a,#c41230)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:18, flexShrink:0 }}>{d.name[0]}</div>
              <div>
                <div style={{ fontWeight:700, fontSize:14 }}>{d.name}</div>
                <div style={{ fontSize:11, color:"#6b7294" }}>{d.city}</div>
              </div>
              <span style={{ marginLeft:"auto", background: d.available?"rgba(34,212,126,0.12)":"rgba(251,146,60,0.12)", color: d.available?"#22d47e":"#fb923c", border:`1px solid ${d.available?"rgba(34,212,126,0.3)":"rgba(251,146,60,0.3)"}`, fontSize:10, fontWeight:700, padding:"3px 8px", borderRadius:6 }}>
                {d.available ? "Available" : "Unavailable"}
              </span>
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span style={{ background:"rgba(255,61,90,0.15)", color:"#ff3d5a", border:"1px solid rgba(255,61,90,0.3)", padding:"4px 12px", borderRadius:6, fontSize:14, fontWeight:800 }}>{d.blood}</span>
              <span style={{ fontSize:12, color:"#6b7294" }}>📞 {d.phone}</span>
            </div>
            <button style={{ marginTop:14, width:"100%", background:"rgba(255,61,90,0.1)", border:"1px solid rgba(255,61,90,0.25)", color:"#ff3d5a", padding:"8px", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer" }}>Contact Donor</button>
          </div>
        ))}
      </div>
    </div>
  );
}