import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const monthlyData = [
  { month:"Jan", donors:180, units:320, camps:3 },
  { month:"Feb", donors:220, units:410, camps:4 },
  { month:"Mar", donors:195, units:380, camps:3 },
  { month:"Apr", donors:310, units:520, camps:5 },
  { month:"May", donors:280, units:490, camps:4 },
  { month:"Jun", donors:350, units:610, camps:6 },
];

export default function Reports() {
  return (
    <div style={{ flex:1, overflowY:"auto", padding:"24px 20px" }}>
      <div style={{ marginBottom:20 }}>
        <h1 style={{ fontSize:22, fontWeight:800, color:"#fff" }}>Reports</h1>
        <p style={{ fontSize:12, color:"#6b7294", marginTop:4 }}>Analytics and insights for blood donation network</p>
      </div>

      {/* Summary Cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:16 }}>
        {[
          { label:"Total Donations This Year", value:"2,845", color:"#ff3d5a", icon:"🩸" },
          { label:"New Donors This Month",     value:"248",   color:"#22d47e", icon:"👥" },
          { label:"Camps Completed",           value:"18",    color:"#4f8ef7", icon:"🏕️" },
          { label:"Lives Saved (Est.)",        value:"8,535", color:"#a855f7", icon:"❤️" },
        ].map((s,i) => (
          <div key={i} style={{ background:"rgba(255,255,255,0.02)", border:`1px solid ${s.color}25`, borderRadius:14, padding:16 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
              <span style={{ fontSize:11, color:"#6b7294" }}>{s.label}</span>
              <span style={{ fontSize:18 }}>{s.icon}</span>
            </div>
            <div style={{ fontSize:26, fontWeight:900, color:s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:18 }}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:16 }}>Monthly Donors</div>
          <div style={{ height:220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top:5, right:10, left:-15, bottom:0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill:"#4a5080", fontSize:11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill:"#4a5080", fontSize:11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background:"#0f1220", border:"1px solid rgba(255,61,90,0.2)", borderRadius:8, fontSize:11 }} />
                <Bar dataKey="donors" fill="#ff3d5a" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:18 }}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:16 }}>Units Collected Trend</div>
          <div style={{ height:220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData} margin={{ top:5, right:10, left:-15, bottom:0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill:"#4a5080", fontSize:11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill:"#4a5080", fontSize:11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background:"#0f1220", border:"1px solid rgba(255,61,90,0.2)", borderRadius:8, fontSize:11 }} />
                <Line type="monotone" dataKey="units" stroke="#22d47e" strokeWidth={2.5} dot={{ fill:"#22d47e", r:4, stroke:"#080b14", strokeWidth:2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}