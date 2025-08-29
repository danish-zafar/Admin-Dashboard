import React from "react";

const RecentOrders = () => {
  const orders = [
    { id: "#1023", name: "John Doe", status: "Paid", amount: "$300", img: "https://i.pravatar.cc/40?img=1" },
    { id: "#1024", name: "Jane Smith", status: "Pending", amount: "$120", img: "https://i.pravatar.cc/40?img=2" },
    { id: "#1025", name: "Michael Lee", status: "Cancelled", amount: "$220", img: "https://i.pravatar.cc/40?img=3" },
    { id: "#1026", name: "Emma Brown", status: "Paid", amount: "$540", img: "https://i.pravatar.cc/40?img=4" },
  ];

  return (
    <div className="section">
      <h2>Recent Orders</h2>
      <table className="orders-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Order ID</th>
            <th>Status</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, i) => (
            <tr key={i}>
              <td className="customer-cell">
                <img src={order.img} alt={order.name} className="avatar" />
                <span>{order.name}</span>
              </td>
              <td>{order.id}</td>
              <td className={`status ${order.status.toLowerCase()}`}>{order.status}</td>
              <td>{order.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentOrders;
