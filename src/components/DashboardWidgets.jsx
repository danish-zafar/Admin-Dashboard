import React from "react";

const DashboardWidgets = () => {
  return (
    <div className="widgets">
      <div className="card">
        <h3>Total Sales</h3>
        <p>34,945</p>
        <span className="positive">+1.56%</span>
      </div>
      <div className="card">
        <h3>Total Income</h3>
        <p>$37,802</p>
        <span className="positive">+2.10%</span>
      </div>
      <div className="card">
        <h3>Orders Paid</h3>
        <p>1,230</p>
        <span className="negative">-0.8%</span>
      </div>
      <div className="card">
        <h3>Total Visitors</h3>
        <p>12,345</p>
        <span className="positive">+4.2%</span>
      </div>
    </div>
  );
};

export default DashboardWidgets;
