import React from "react";

const Navbar = () => {
  return (
    <div className="navbar">
      <input type="text" placeholder="Search..." className="search" />
      <div className="nav-icons">
        <span>🔔</span>
        <span>✉️</span>
        <span>⚙️</span>
        <img src="/logo.png" alt="user" className="user-avatar" />
      </div>
    </div>
  );
};

export default Navbar;
