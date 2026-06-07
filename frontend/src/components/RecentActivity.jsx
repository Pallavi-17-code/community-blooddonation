export default function RecentActivity() {
  const activities = [
    "Donor A donated blood",
    "New request from Hospital X",
    "Blood camp scheduled",
  ];

  return (
    <div style={{
      padding: "15px",
      borderRadius: "10px",
      background: "#f0f0f0",
      marginTop: "15px"
    }}>
      <h3>Recent Activity</h3>

      <ul>
        {activities.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}