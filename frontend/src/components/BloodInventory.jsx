export default function BloodInventory() {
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
      <h3>Blood Inventory</h3>
      <table>
        <tbody>
          <tr>
            <td>A+</td>
            <td>25 Units</td>
          </tr>
          <tr>
            <td>B+</td>
            <td>18 Units</td>
          </tr>
          <tr>
            <td>O+</td>
            <td>30 Units</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}