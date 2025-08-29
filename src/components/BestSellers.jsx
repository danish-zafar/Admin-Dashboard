import React from "react";

function BestSellers() {
  const sellers = [
    { name: "John Doe", products: 120 },
    { name: "Jane Smith", products: 95 },
    { name: "Alex Johnson", products: 75 },
  ];

  return (
    <div className="section best-sellers">
      <h2>Best Sellers</h2>
      <ul className="sellers-list">
        {sellers.map((s, i) => (
          <li key={i} className="seller-item">
            <span>{s.name}</span>
            <span>{s.products} products</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BestSellers;
