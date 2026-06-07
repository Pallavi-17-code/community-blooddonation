const users = [
  { name:"Admin User",    email:"admin@blood.com",    role:"Super Admin", status:"Active",    avatar:"A", color:"#ff3d5a" },
  { name:"Dr. Sharma",    email:"sharma@blood.com",   role:"Doctor",      status:"Active",    avatar:"S", color:"#4f8ef7" },
  { name:"Nurse Priya",   email:"priya@blood.com",    role:"Staff",       status:"Active",    avatar:"P", color:"#22d47e" },
  { name:"Camp Manager",  email:"camp@blood.com",     role:"Camp Admin",  status:"Active",    avatar:"C", color:"#a855f7" },
  { name:"Lab Tech Ram",  email:"ram@blood.com",      role:"Lab Tech",    status:"Inactive",  avatar:"R", color:"#fb923c" },
  { name:"Volunteer Maya",email:"maya@blood.com",     role:"Volunteer",   status:"Active",    avatar:"M", color:"#06d6d6" },
];

const roleColor = { "Super Admin":"#ff3d5a", "Doctor":"#4f8ef7", "Staff":"#22d47e", "Camp Admin":"#a855f7", "Lab Tech":"#fb923c", "Volunteer":"#06d6d6" };

export default function UsersRoles() {
  return (
    <div style={{ flex:1, overflowY:"auto", padding:"24px 20px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:800, color:"#fff" }}>Users & Roles</h1>
          <p style={{ fontSize:12, color:"#6b7294", marginTop:4 }}>Manage system users and their permissions</p>
        </div>
        <button style={{ background:"linear-gradient(135deg,#ff3d5a,#c41230)", color:"#fff", border:"none", padding:"10px 20px", borderRadius:10, fontSize:13, fontWeight:700, cursor:"pointer" }}>+ Add User</button>
      </div>

      {/* Role Cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:20 }}>
        {[
          { role:"Super Admin", count:1, perms:"Full Access",          color:"#ff3d5a" },
          { role:"Doctor",      count:3, perms:"View & Approve",       color:"#4f8ef7" },
          { role:"Staff",       count:8, perms:"Manage Donors & Camps", color:"#22d47e" },
        ].map((r,i) => (
          <div key={i} style={{ background:"rgba(255,255,255,0.02)", border:`1px solid ${r.color}25`, borderRadius:14, padding:18 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
              <div style={{ fontWeight:700, fontSize:14 }}>{r.role}</div>
              <span style={{ background:`${r.color}20`, color:r.color, fontSize:18, fontWeight:900, padding:"2px 10px", borderRadius:8 }}>{r.count}</span>
            </div>
            <div style={{ fontSize:11, color:"#6b7294" }}>Permissions: {r.perms}</div>
          </div>
        ))}
      </div>

      {/* Users Table */}
      <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"rgba(255,255,255,0.04)", borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
              {["User","Email","Role","Status","Actions"].map(h => (
                <th key={h} style={{ padding:"12px 16px", textAlign:"left", fontSize:11, color:"#6b7294", fontWeight:600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((u,i) => (
              <tr key={i} style={{ borderBottom:"1px solid rgba(255,255,255,0.04)" }}
                onMouseEnter={e => e.currentTarget.style.background="rgba(255,61,90,0.03)"}
                onMouseLeave={e => e.currentTarget.style.background="transparent"}>
                <td style={{ padding:"12px 16px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:32, height:32, borderRadius:"50%", background:`linear-gradient(135deg,${u.color},${u.color}80)`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:13 }}>{u.avatar}</div>
                    <span style={{ fontSize:13, fontWeight:600 }}>{u.name}</span>
                  </div>
                </td>
                <td style={{ padding:"12px 16px", fontSize:12, color:"#8b92b8" }}>{u.email}</td>
                <td style={{ padding:"12px 16px" }}>
                  <span style={{ background:`${roleColor[u.role]}15`, color:roleColor[u.role], border:`1px solid ${roleColor[u.role]}30`, padding:"3px 10px", borderRadius:6, fontSize:11, fontWeight:600 }}>{u.role}</span>
                </td>
                <td style={{ padding:"12px 16px" }}>
                  <span style={{ background: u.status==="Active"?"rgba(34,212,126,0.12)":"rgba(100,116,139,0.15)", color: u.status==="Active"?"#22d47e":"#64748b", fontSize:11, fontWeight:600, padding:"3px 10px", borderRadius:6 }}>{u.status}</span>
                </td>
                <td style={{ padding:"12px 16px" }}>
                  <div style={{ display:"flex", gap:8 }}>
                    <button style={{ background:"rgba(79,142,247,0.12)", color:"#4f8ef7", border:"1px solid rgba(79,142,247,0.25)", padding:"4px 12px", borderRadius:6, fontSize:11, cursor:"pointer", fontWeight:600 }}>Edit</button>
                    <button style={{ background:"rgba(255,61,90,0.12)", color:"#ff3d5a", border:"1px solid rgba(255,61,90,0.25)", padding:"4px 12px", borderRadius:6, fontSize:11, cursor:"pointer", fontWeight:600 }}>Remove</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}