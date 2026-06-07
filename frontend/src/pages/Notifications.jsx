import { useState } from 'react';

const notifs = [
  { icon:"🩸", title:"Urgent: O+ Blood Needed",          desc:"City Hospital, New York needs 2 units urgently", time:"10 mins ago", type:"urgent",  read:false },
  { icon:"👤", title:"New Donor Registered",             desc:"John Doe registered as a blood donor",           time:"25 mins ago", type:"info",    read:false },
  { icon:"✅", title:"Blood Request Fulfilled",          desc:"A- request at Green Life Hospital fulfilled",    time:"1 hour ago",  type:"success", read:false },
  { icon:"🏕️", title:"New Camp Scheduled",               desc:"Life Saver Camp on Jun 05 at Unity Hall, LA",   time:"2 hours ago", type:"info",    read:false },
  { icon:"⚠️", title:"Low Inventory Alert",              desc:"O- blood units below minimum threshold (32)",   time:"3 hours ago", type:"warning", read:true  },
  { icon:"🚀", title:"Deployment Successful",            desc:"CI/CD pipeline deployed v2.1.0 successfully",   time:"5 hours ago", type:"success", read:true  },
  { icon:"👤", title:"New Donor Registered",             desc:"Sarah Lee joined as AB+ donor from LA",         time:"6 hours ago", type:"info",    read:true  },
  { icon:"🩸", title:"Blood Request: B+ Needed",         desc:"Sunshine Hospital, Chicago needs 3 units",      time:"8 hours ago", type:"warning", read:true  },
];

const typeColor = { urgent:"#ff3d5a", info:"#4f8ef7", success:"#22d47e", warning:"#fb923c" };

export default function Notifications() {
  const [items, setItems] = useState(notifs);
  const unread = items.filter(n => !n.read).length;

  const markAll = () => setItems(items.map(n => ({ ...n, read:true })));
  const markOne = (i) => setItems(items.map((n,idx) => idx===i ? { ...n, read:true } : n));

  return (
    <div style={{ flex:1, overflowY:"auto", padding:"24px 20px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:800, color:"#fff" }}>Notifications</h1>
          <p style={{ fontSize:12, color:"#6b7294", marginTop:4 }}>{unread} unread notifications</p>
        </div>
        <button onClick={markAll} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", color:"#e8eaf4", padding:"9px 18px", borderRadius:10, fontSize:12, fontWeight:600, cursor:"pointer" }}>
          ✓ Mark All as Read
        </button>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {items.map((n,i) => (
          <div key={i} onClick={() => markOne(i)}
            style={{ background: n.read?"rgba(255,255,255,0.01)":"rgba(255,255,255,0.03)", border:`1px solid ${n.read?"rgba(255,255,255,0.06)":`${typeColor[n.type]}30`}`, borderRadius:12, padding:"14px 18px", display:"flex", alignItems:"center", gap:14, cursor:"pointer", transition:"all 0.2s", position:"relative" }}
            onMouseEnter={e => e.currentTarget.style.transform="translateX(4px)"}
            onMouseLeave={e => e.currentTarget.style.transform="translateX(0)"}>
            {!n.read && <div style={{ position:"absolute", left:0, top:"50%", transform:"translateY(-50%)", width:3, height:"60%", background:typeColor[n.type], borderRadius:"0 3px 3px 0" }} />}
            <div style={{ width:42, height:42, borderRadius:12, background:`${typeColor[n.type]}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0, border:`1px solid ${typeColor[n.type]}25` }}>{n.icon}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight: n.read?500:700, color: n.read?"#8b92b8":"#fff", marginBottom:3 }}>{n.title}</div>
              <div style={{ fontSize:11, color:"#4a5080" }}>{n.desc}</div>
            </div>
            <div style={{ textAlign:"right", flexShrink:0 }}>
              <div style={{ fontSize:10, color:"#4a5080", marginBottom:6 }}>{n.time}</div>
              {!n.read && <div style={{ width:8, height:8, borderRadius:"50%", background:typeColor[n.type], marginLeft:"auto" }} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}