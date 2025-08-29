import React from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import DashboardWidgets from "./components/DashboardWidgets";
import RecentOrders from "./components/RecentOrders";
import TopProducts from "./components/TopProducts";
import SalesByCountry from "./components/SalesByCountry";
import BestSellers from "./components/BestSellers";
import ProductOverview from "./components/ProductOverview";
import Earnings from "./components/Earnings";
import Comments from "./components/Comments";
import "./index.css";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <DashboardWidgets />
        <div className="grid">
          <RecentOrders />
          <TopProducts />
          <SalesByCountry />
          <BestSellers />
          <ProductOverview />
          <Earnings />
          <Comments />
        </div>
      </div>
    </div>
  );
}

export default App;
