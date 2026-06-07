import React from "react";

function Sidebar() {
  return (
    <div style={{ width: "250px", padding: "20px", background: "#f4f4f4" }}>
      <h2>Blood Donation Network</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>Dashboard</li>
        <li>Donors</li>
        <li>Blood Inventory</li>
        <li>Requests</li>
        <li>Hospitals</li>
      </ul>
    </div>
  );
}

export default Sidebar;