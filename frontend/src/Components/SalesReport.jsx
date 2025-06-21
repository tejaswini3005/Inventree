



import React from "react";
import SidePanel from "./SidePanel";
import Header from "./Header";
import "../Stylesheets/SalesReport.css";

const SalesReport = () => {
  return (
    <div className="admin-dashboard">
      <SidePanel active="Sales" />
      <div className="main-section">
        <Header />
        <div className="dashboard-content">
          {/* Summary Cards */}
          <div className="summary-cards">
            <div className="card">
              <div className="card-title">Total Sales</div>
              <div className="card-value">$612,917</div>
              <div className="card-change positive">+2.01%</div>
            </div>
            <div className="card">
              <div className="card-title">Total Orders</div>
              <div className="card-value">34,760</div>
              <div className="card-change positive">+12.49%</div>
            </div>
            <div className="card">
              <div className="card-title">Visitors</div>
              <div className="card-value">14,987</div>
              <div className="card-change negative">-2.00%</div>
            </div>
            <div className="card">
              <div className="card-title">Total Sold Products</div>
              <div className="card-value">12,987</div>
              <div className="card-change positive">+12.15%</div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="charts-section">
            <div className="money-flow">
              <h3>Customer Habits</h3>
              <div className="graph-placeholder">[Bar Chart Placeholder]</div>
            </div>
            <div className="budget-summary">
              <h3>Product Statistics</h3>
              <div className="pie-placeholder">[Doughnut Chart Placeholder]</div>
              <ul className="stat-legend">
                <li><span className="dot dot-blue"></span> Electronic - 2,487 (+1.89%)</li>
                <li><span className="dot dot-green"></span> Games - 1,822 (+2.29%)</li>
                <li><span className="dot dot-red"></span> Furniture - 1,463 (-1.06%)</li>
              </ul>
            </div>
          </div>

          {/* Lower Section */}
          <div className="lower-section">
            <div className="recent-transactions">
              <h3>Customer Growth</h3>
              <div className="growth-placeholder">[Pie Chart Placeholder]</div>
              <ul className="growth-legend">
                <li><span className="dot dot-purple"></span> United States - 2,417</li>
                <li><span className="dot dot-blue"></span> Germany - 2,281</li>
                <li><span className="dot dot-pink"></span> Australia - 812</li>
                <li><span className="dot dot-yellow"></span> France - 287</li>
              </ul>
            </div>
            <div className="saving-goals">
              <h3>Download Report</h3>
              <button className="download-btn">Download CSV</button>
              <select className="date-filter">
                <option>Today</option>
                <option>Last 7 Days</option>
                <option>This Month</option>
                <option>Custom Range</option>
              </select>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SalesReport;
