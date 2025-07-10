// import React from "react";
// import "../Stylesheets/ManagerSalesReport.css";

// const StoreReport = () => {
//   return (
//     <div className="dashboard-content">
//       <div className="summary-cards">
//         <div className="card">
//           <div className="card-title">Total Sales</div>
//           <div className="card-value">$612,917</div>
//           <div className="card-change positive">+2.01%</div>
//         </div>
//         <div className="card">
//           <div className="card-title">Total Orders</div>
//           <div className="card-value">34,760</div>
//           <div className="card-change positive">+12.49%</div>
//         </div>
//         <div className="card">
//           <div className="card-title">Visitors</div>
//           <div className="card-value">14,987</div>
//           <div className="card-change negative">-2.00%</div>
//         </div>
//         <div className="card">
//           <div className="card-title">Total Sold Products</div>
//           <div className="card-value">12,987</div>
//           <div className="card-change positive">+12.15%</div>
//         </div>
//       </div>

//       {/* Charts Section */}
//       <div className="charts-section">
//         <div className="money-flow">
//           <h3>Customer Habits</h3>
//           <div className="graph-placeholder">[Bar Chart Placeholder]</div>
//         </div>
//         <div className="budget-summary">
//           <h3>Product Statistics</h3>
//           <div className="pie-placeholder">[Doughnut Chart Placeholder]</div>
//           <ul className="stat-legend">
//             <li><span className="dot dot-blue"></span> Electronic - 2,487 (+1.89%)</li>
//             <li><span className="dot dot-green"></span> Games - 1,822 (+2.29%)</li>
//             <li><span className="dot dot-red"></span> Furniture - 1,463 (-1.06%)</li>
//           </ul>
//         </div>
//       </div>

//       {/* Lower Section */}
//       <div className="lower-section">
//         <div className="recent-transactions">
//           <h3>Customer Growth</h3>
//           <div className="growth-placeholder">[Pie Chart Placeholder]</div>
//           <ul className="growth-legend">
//             <li><span className="dot dot-purple"></span> United States - 2,417</li>
//             <li><span className="dot dot-blue"></span> Germany - 2,281</li>
//             <li><span className="dot dot-pink"></span> Australia - 812</li>
//             <li><span className="dot dot-yellow"></span> France - 287</li>
//           </ul>
//         </div>
//         <div className="saving-goals">
//           <h3>Download Report</h3>
//           <button className="download-btn">Download CSV</button>
//           <select className="date-filter">
//             <option>Today</option>
//             <option>Last 7 Days</option>
//             <option>This Month</option>
//             <option>Custom Range</option>
//           </select>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StoreReport;


import React, { useState, useEffect } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";
import "../Stylesheets/ManagerSalesReport.css";

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#B10DC9', '#FF6384'];

const StoreReport = () => {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRange, setSelectedRange] = useState("This Month");

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const response = await fetch("http://localhost:5000/storemanager/report", {
          method: "GET",
          credentials: "include",
        });

        if (!response.ok) throw new Error("Failed to fetch report data");

        const data = await response.json();
        setReportData(data);
      } catch (error) {
        console.error("Error fetching report:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [selectedRange]);

  const handleDownload = async () => {
    try {
      const response = await fetch("http://localhost:5000/storemanager/report/download", {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) throw new Error("Failed to download report");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "store_sales_report.csv";
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download error:", error);
      alert("Failed to download report");
    }
  };

  if (loading) return <div className="dashboard-content">Loading report...</div>;
  if (!reportData) return <div className="dashboard-content">No report data found.</div>;

  return (
    <div className="dashboard-content">
      <div className="summary-cards">
        <div className="card">
          <div className="card-title">Total Sales</div>
          <div className="card-value">₹{reportData.totalSales?.toFixed(2)}</div>
        </div>
        <div className="card">
          <div className="card-title">Total Orders</div>
          <div className="card-value">{reportData.totalOrders}</div>
        </div>
        <div className="card">
          <div className="card-title">Inventory Value</div>
          <div className="card-value">₹{reportData.totalInventoryValue?.toFixed(2)}</div>
        </div>
        <div className="card">
          <div className="card-title">Sold Products</div>
          <div className="card-value">{reportData.totalSoldProducts}</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="money-flow">
          <h3>Revenue by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={reportData.categoryStats}>
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="budget-summary">
          <h3>Products Sold by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={reportData.categoryStats}
                dataKey="quantitySold"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {reportData.categoryStats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Download Section */}
      <div className="lower-section">
        <div className="saving-goals">
          <h3>Download Sales Report</h3>
          <button className="download-btn" onClick={handleDownload}>
            Download CSV
          </button>
          <select
            className="date-filter"
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value)}
          >
            <option>This Month</option>
            <option>Last 7 Days</option>
            <option>Today</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default StoreReport;

