import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const donationData = [
  { day:"May 20", donations:55 }, { day:"May 21", donations:88 },
  { day:"May 22", donations:72 }, { day:"May 23", donations:135 },
  { day:"May 24", donations:162 },{ day:"May 25", donations:148 },
  { day:"May 26", donations:158 },{ day:"May 27", donations:224 },
];

const bloodGroups = [
  { name:"O+",  value:35, count:436, color:"#ff3d5a" },
  { name:"A+",  value:25, count:312, color:"#4f8ef7" },
  { name:"B+",  value:15, count:187, color:"#22d47e" },
  { name:"AB+", value:10, count:125, color:"#a855f7" },
  { name:"O-",  value:8,  count:100, color:"#fb923c" },
  { name:"A-",  value:5,  count:63,  color:"#06d6d6" },
  { name:"Others",value:2,count:25,  color:"#64748b" },
];

const inventory = [
  { type:"O+",  units:120, color:"#ff3d5a" },
  { type:"A+",  units:98,  color:"#4f8ef7" },
  { type:"B+",  units:76,  color:"#22d47e" },
  { type:"AB+", units:45,  color:"#a855f7" },
  { type:"O-",  units:32,  color:"#fb923c" },
  { type:"A-",  units:28,  color:"#06d6d6" },
];

const requests = [
  { type:"O+",  hospital:"City Hospital, New York",     urgency:"Urgent", time:"10 mins ago", color:"#ff3d5a" },
  { type:"A-",  hospital:"Green Life Hospital, Boston", urgency:"Medium", time:"1 hour ago",  color:"#fb923c" },
  { type:"B+",  hospital:"Sunshine Hospital, Chicago",  urgency:"Low",    time:"3 hours ago", color:"#22d47e" },
  { type:"AB+", hospital:"Care Hospital, Los Angeles",  urgency:"Medium", time:"5 hours ago", color:"#fb923c" },
];

const camps = [
  { name:"Mega Blood Donation Camp",  location:"Central Park, New York",        month:"MAY", day:"28" },
  { name:"Community Blood Drive",     location:"City Community Center, Boston", month:"MAY", day:"30" },
  { name:"Youth Blood Donation Camp", location:"College Ground, Chicago",       month:"JUN", day:"02" },
  { name:"Life Saver Camp",           location:"Unity Hall, Los Angeles",       month:"JUN", day:"05" },
];

const activities = [
  { icon:"👤", text:"John Doe registered as a new donor",    time:"5 mins ago",  color:"#22d47e" },
  { icon:"🩸", text:"Blood request for O+ accepted",         time:"18 mins ago", color:"#ff3d5a" },
  { icon:"🏕️", text:"20 Units collected at Mega Blood Camp", time:"1 hour ago",  color:"#4f8ef7" },
  { icon:"📅", text:'New camp "Life Saver Camp" scheduled',  time:"2 hours ago", color:"#fb923c" },
];

const pipeSteps = [
  { name:"Code Commit",  status:"Completed" },
  { name:"Build",        status:"Completed" },
  { name:"Tests",        status:"Passed"    },
  { name:"Docker Build", status:"Completed" },
  { name:"Deploy",       status:"Deployed"  },
];

const card = {
  background:"rgba(255,255,255,0.02)",
  border:"1px solid rgba(255,255,255,0.08)",
  borderRadius:14, padding:16,
};

export default function Dashboard() {
  return (
    <div style={{ flex:1, overflowY:"auto", padding:"16px 20px", display:"flex", flexDirection:"column", gap:14 }}>

      {/* Stat Cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
        {[
          { label:"Total Donors",    value:"1,248", change:"↑ 12.5%", icon:"👥", color:"#ff3d5a" },
          { label:"Blood Requests",  value:"86",    change:"↑ 8.3%",  icon:"🩸", color:"#a855f7" },
          { label:"Units Collected", value:"342",   change:"↑ 15.7%", icon:"📋", color:"#22d47e" },
          { label:"Camps Organized", value:"18",    change:"↑ 5.2%",  icon:"🏕️", color:"#fb923c" },
        ].map((s,i) => (
          <div key={i} style={{ ...card, border:`1px solid ${s.color}25`, position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:-20, right:-20, width:80, height:80, borderRadius:"50%", background:`radial-gradient(circle,${s.color}18,transparent 70%)` }} />
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
              <span style={{ fontSize:11, color:"#6b7294" }}>{s.label}</span>
              <div style={{ width:36, height:36, borderRadius:10, background:`${s.color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>{s.icon}</div>
            </div>
            <div style={{ fontSize:30, fontWeight:900, color:"#fff", letterSpacing:-1 }}>{s.value}</div>
            <div style={{ fontSize:11, color:"#22d47e", marginTop:3 }}>{s.change} from last month</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1.5fr", gap:12 }}>
        <div style={card}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:14 }}>Blood Group Distribution</div>
          <div style={{ display:"flex", alignItems:"center", gap:16 }}>
            <div style={{ position:"relative", width:170, height:170, flexShrink:0 }}>
              <PieChart width={170} height={170}>
                <Pie data={bloodGroups} cx={82} cy={82} innerRadius={50} outerRadius={78} dataKey="value" strokeWidth={0} paddingAngle={2}>
                  {bloodGroups.map((g,i) => <Cell key={i} fill={g.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background:"#0f1220", border:"1px solid rgba(255,61,90,0.2)", borderRadius:8, fontSize:11 }} />
              </PieChart>
              <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", textAlign:"center" }}>
                <div style={{ fontSize:10, color:"#4a5080" }}>Total Donors</div>
                <div style={{ fontSize:20, fontWeight:900 }}>1,248</div>
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:7, flex:1 }}>
              {bloodGroups.map((g,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:7, fontSize:11 }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:g.color }} />
                  <span style={{ color:"#8b92b8", flex:1 }}>{g.name}</span>
                  <span style={{ fontWeight:700 }}>{g.value}%</span>
                  <span style={{ color:"#4a5080", fontSize:10 }}>({g.count})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={card}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:14 }}>Donations Over Time</div>
          <div style={{ height:210 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={donationData} margin={{ top:5, right:10, left:-15, bottom:0 }}>
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#ff3d5a" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#ff3d5a" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="day" tick={{ fill:"#4a5080", fontSize:10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill:"#4a5080", fontSize:10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background:"#0f1220", border:"1px solid rgba(255,61,90,0.2)", borderRadius:8, fontSize:11 }} />
                <Area type="monotone" dataKey="donations" stroke="#ff3d5a" strokeWidth={2.5} fill="url(#grad)" dot={{ fill:"#ff3d5a", r:4, strokeWidth:2, stroke:"#080b14" }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 3-col */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
        {/* Requests */}
        <div style={card}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
            <span style={{ fontWeight:700, fontSize:13 }}>Recent Blood Requests</span>
            <span style={{ fontSize:11, color:"#4f8ef7", cursor:"pointer" }}>View All</span>
          </div>
          {requests.map((r,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 0", borderBottom: i<requests.length-1?"1px solid rgba(255,255,255,0.05)":"none" }}>
              <div style={{ width:32, height:32, background:"rgba(255,61,90,0.12)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>🩸</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12, fontWeight:600 }}>{r.type} Blood Required</div>
                <div style={{ fontSize:10, color:"#4a5080", marginTop:1 }}>{r.hospital}</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <span style={{ background:`${r.color}15`, color:r.color, border:`1px solid ${r.color}30`, fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:5 }}>{r.urgency}</span>
                <div style={{ fontSize:10, color:"#4a5080", marginTop:3 }}>{r.time}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Camps */}
        <div style={card}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
            <span style={{ fontWeight:700, fontSize:13 }}>Upcoming Camps</span>
            <span style={{ fontSize:11, color:"#4f8ef7", cursor:"pointer" }}>View All</span>
          </div>
          {camps.map((c,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 0", borderBottom: i<camps.length-1?"1px solid rgba(255,255,255,0.05)":"none" }}>
              <div style={{ width:42, height:36, background:"rgba(255,255,255,0.04)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, border:"1px solid rgba(255,255,255,0.08)" }}>🏥</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:11.5, fontWeight:600 }}>{c.name}</div>
                <div style={{ fontSize:10, color:"#4a5080", marginTop:1 }}>{c.location}</div>
              </div>
              <div style={{ background:"linear-gradient(135deg,#ff3d5a,#c41230)", borderRadius:8, padding:"4px 9px", textAlign:"center", minWidth:42 }}>
                <div style={{ fontSize:8, fontWeight:700 }}>{c.month}</div>
                <div style={{ fontSize:17, fontWeight:900, lineHeight:1 }}>{c.day}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CI/CD */}
        <div style={card}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
            <span style={{ fontWeight:700, fontSize:13 }}>CI/CD Pipeline Status</span>
            <span style={{ fontSize:11, color:"#4f8ef7", cursor:"pointer" }}>View Details</span>
          </div>
          <div style={{ display:"flex", gap:14 }}>
            <div style={{ flex:1 }}>
              {pipeSteps.map((s,i) => (
                <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:8, marginBottom: i<pipeSteps.length-1?4:0 }}>
                  <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
                    <div style={{ width:18, height:18, borderRadius:"50%", background:"linear-gradient(135deg,#22d47e,#16a355)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, color:"#fff", fontWeight:700 }}>✓</div>
                    {i<pipeSteps.length-1 && <div style={{ width:2, height:14, background:"rgba(34,212,126,0.3)" }} />}
                  </div>
                  <div style={{ paddingBottom: i<pipeSteps.length-1?4:0 }}>
                    <div style={{ fontSize:11.5, fontWeight:600 }}>{s.name}</div>
                    <div style={{ fontSize:10, color:"#22d47e" }}>{s.status}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8, justifyContent:"center" }}>
              <div style={{ display:"flex" }}>
                <div style={{ width:42, height:42, borderRadius:"50%", background:"linear-gradient(135deg,#4f8ef7,#2563eb)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:11, marginRight:-8, zIndex:1 }}>CI</div>
                <div style={{ width:42, height:42, borderRadius:"50%", background:"linear-gradient(135deg,#22d47e,#16a355)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:11 }}>CD</div>
              </div>
              <div style={{ background:"rgba(34,212,126,0.1)", border:"1px solid rgba(34,212,126,0.3)", color:"#22d47e", fontSize:9, fontWeight:700, padding:"3px 8px", borderRadius:5, whiteSpace:"nowrap" }}>✓ Deployment Successful</div>
              <div style={{ fontSize:10, color:"#4a5080", textAlign:"center", lineHeight:1.6 }}>May 27 · 11:30 AM<br/><span style={{ color:"#6b7294" }}>by Jenkins</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
        <div style={card}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
            <span style={{ fontWeight:700, fontSize:13 }}>Blood Inventory Status</span>
            <span style={{ fontSize:11, color:"#4f8ef7", cursor:"pointer" }}>View All</span>
          </div>
          <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
            {inventory.map((b,i) => (
              <div key={i} style={{ flex:"1 1 80px" }}>
                <div style={{ fontWeight:800, fontSize:15, color:b.color }}>{b.type}</div>
                <div style={{ fontSize:10, color:"#4a5080", marginBottom:6 }}>{b.units} Units</div>
                <div style={{ height:5, background:"rgba(255,255,255,0.06)", borderRadius:3, overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${(b.units/150)*100}%`, background:`linear-gradient(90deg,${b.color}80,${b.color})`, borderRadius:3 }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ ...card, display:"flex", gap:16 }}>
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
              <span style={{ fontWeight:700, fontSize:13 }}>Recent Activity</span>
              <span style={{ fontSize:11, color:"#4f8ef7", cursor:"pointer" }}>View All</span>
            </div>
            {activities.map((a,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:9, padding:"7px 0", borderBottom: i<activities.length-1?"1px solid rgba(255,255,255,0.05)":"none" }}>
                <div style={{ width:28, height:28, borderRadius:"50%", background:`${a.color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13 }}>{a.icon}</div>
                <div style={{ flex:1, fontSize:11, color:"#8b92b8" }}>{a.text}</div>
                <div style={{ fontSize:10, color:"#4a5080", whiteSpace:"nowrap" }}>{a.time}</div>
              </div>
            ))}
          </div>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:6, minWidth:90, borderLeft:"1px solid rgba(255,255,255,0.06)", paddingLeft:16, textAlign:"center" }}>
            <div style={{ fontSize:46 }}>🩸</div>
            <div style={{ fontWeight:900, fontSize:15, color:"#ff3d5a", lineHeight:1.2 }}>Donate<br/>Blood</div>
            <div style={{ fontSize:12, color:"#fb923c", fontWeight:600 }}>Donate Life</div>
          </div>
        </div>
      </div>

    </div>
  );
}