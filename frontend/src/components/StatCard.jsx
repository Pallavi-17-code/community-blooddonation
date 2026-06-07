export default function StatCard({ label, value, icon }) {
  return (
    <div style={{
      padding: "15px",
      borderRadius: "10px",
      background: "#f5f5f5",
      margin: "10px"
    }}>
      <h3>{icon} {label}</h3>
      <h2>{value ?? 0}</h2>
    </div>
  );
}