import React from "react";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <img src="/logo.png" alt="My Dashboard" />
        <h2>MyDashboard</h2>
      </div>
      <ul className="menu">
        <li>🏠 Dashboard</li>
        <li>🛒 E-commerce</li>
        <li>📦 Products</li>
        <li>📑 Categories</li>
        <li>👥 Customers</li>
        <li>📍 Locations</li>
        <li>⚙️ Settings</li>
        <li>📊 Components</li>
        <li>💬 Support</li>
        <li>📞 Connect Us</li>
      </ul>
    </div>
  );
};

export default Sidebar;
