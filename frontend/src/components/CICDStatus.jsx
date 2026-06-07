export default function CiCDStatus() {
  return (
    <div
      style={{
        background: "#1f2937",
        padding: "20px",
        borderRadius: "10px",
        color: "white",
        marginTop: "20px"
      }}
    >
      <h3>CI/CD Pipeline Status</h3>
      <p>Build Successful</p>
      <p>Tests Passed</p>
      <p>Deployment Ready</p>
    </div>
  );
}