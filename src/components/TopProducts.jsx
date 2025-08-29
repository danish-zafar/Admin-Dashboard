import React from "react";

function TopProducts() {
  const products = [
    { name: "Smartphone", percent: 70, amount: "$12,340" },
    { name: "Headphones", percent: 55, amount: "$8,200" },
    { name: "Laptop", percent: 40, amount: "$6,750" },
    { name: "Smartwatch", percent: 30, amount: "$4,100" },
  ];

  return (
    <div className="section top-products">
      <h2>Top Products</h2>
      <ul className="products-list">
        {products.map((p, i) => (
          <li key={i} className="product-item">
            <div>
              <span className="product-name">{p.name}</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${p.percent}%` }}></div>
              </div>
            </div>
            <span className="product-amount">{p.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TopProducts;
