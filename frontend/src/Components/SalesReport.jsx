import React, { useEffect, useState } from "react";
import SidePanel from "./SidePanel";
import Header from "./Header";
import "../Stylesheets/SalesReport.css";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { DollarSign, ShoppingCart, PackageCheck, Download } from "lucide-react";
const COLORS = ["#4e73df", "#1cc88a", "#f6c23e", "#e74a3b", "#36b9cc"];

const SalesReport = () => {
  const [data, setData] = useState(null);
  const [selectedRange, setSelectedRange] = useState("Today");

  const getDateRange = () => {
    const now = new Date();
    let startDate, endDate;

    switch (selectedRange) {
      case "Today":
        startDate = new Date(now.setHours(0, 0, 0, 0));
        endDate = new Date();
        break;
      case "Last 7 Days":
        endDate = new Date();
        startDate = new Date();
        startDate.setDate(endDate.getDate() - 7);
        break;
      case "This Month":
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        endDate = new Date();
        break;
      default:
        return {};
    }

    return {
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
    };
  };

  const fetchData = () => {
    const { startDate, endDate } = getDateRange();

    let query = "";
    if (startDate && endDate) {
      query = `?startDate=${startDate}&endDate=${endDate}`;
    }

    fetch(`http://localhost:5000/admin/sales-report${query}`, {
      method: "GET",
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error("Sales Report Fetch Error:", err));
  };

  useEffect(() => {
    fetchData();
  }, [selectedRange]);

  const handleDateChange = (e) => {
    setSelectedRange(e.target.value);
  };

  const downloadCSV = () => {
    if (!data) return;

    const headers = ["Metric", "Value"];
    const rows = [
      ["Total Sales (₹)", data.totalSales],
      ["Total Orders", data.totalOrders],
      ["Sold Products", data.totalSoldProducts],
    ];

    rows.push([], ["Category", "Count"]);
    data.categoryStats.forEach((cat) => {
      rows.push([cat.name, cat.value]);
    });

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows]
        .map((row) => row.map((val) => `"${val}"`).join(","))
        .join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `sales_report_${selectedRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!data) return <div className="loading-text">Loading report...</div>;

  return (
    <div className="admin-dashboard">
      <SidePanel active="Sales" />
      <div className="main-section">
        <Header />
        <div className="dashboard-content">
          {/* Summary Cards */}
          {/* <div className="summary-cards">
            <div className="card">
              <div className="card-title">Total Sales</div>
              <div className="card-value">₹{data.totalSales.toLocaleString()}</div>
            </div>
            <div className="card">
              <div className="card-title">Total Orders</div>
              <div className="card-value">{data.totalOrders}</div>
            </div>
            <div className="card">
              <div className="card-title">Sold Products</div>
              <div className="card-value">{data.totalSoldProducts}</div>
            </div>
          </div> */}

          <div className="summary-cards">
            <div className="card">
              <div className="card-icon">
                <DollarSign size={24} color="#4e73df" />
              </div>
              <div className="card-content">
                <div className="card-title">Total Sales</div>
                <div className="card-value">₹{data.totalSales.toLocaleString()}</div>
              </div>
            </div>
            <div className="card">
              <div className="card-icon">
                <ShoppingCart size={24} color="#1cc88a" />
              </div>
              <div className="card-content">
                <div className="card-title">Total Orders</div>
                <div className="card-value">{data.totalOrders}</div>
              </div>
            </div>
            <div className="card">
              <div className="card-icon">
                <PackageCheck size={24} color="#f6c23e" />
              </div>
              <div className="card-content">
                <div className="card-title">Sold Products</div>
                <div className="card-value">{data.totalSoldProducts}</div>
              </div>
            </div>
          </div>


          {/* Charts Section */}
          <div className="charts-section">
            <div className="money-flow">
              <h3>Category-wise Sales</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={data.categoryStats}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#4e73df" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="budget-summary">
              <h3>Product Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={data.categoryStats}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {data.categoryStats.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Report Controls */}
          {/* <div className="lower-section">
            <div className="saving-goals">
              <h3>Download Report</h3>
              <button className="download-btn" onClick={downloadCSV}>
                Download CSV
              </button>
              <select className="date-filter" value={selectedRange} onChange={handleDateChange}>
                <option>Today</option>
                <option>Last 7 Days</option>
                <option>This Month</option>
              </select>
            </div>
          </div> */}


          <div className="lower-section">
            <div className="saving-goals">
              <h3>Download Report</h3>
              <div className="download-controls">
                <select
                  className="date-filter"
                  value={selectedRange}
                  onChange={handleDateChange}
                >
                  <option>Today</option>
                  <option>Last 7 Days</option>
                  <option>This Month</option>
                </select>

                <button className="download-btn" onClick={downloadCSV}>
                  <Download size={16} style={{ marginRight: "6px" }} />
                  Download CSV
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SalesReport;
