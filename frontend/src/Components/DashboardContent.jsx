import React from 'react';
import '../Stylesheets/DashboardContent.css';

const DashboardContent = () => {
  return ( 
    <main className="dashboard-content">
      <section className="summary-cards">
        <div className="card">
          <p className="card-title">Total balance</p>
          <p className="card-value">$15,700.00</p>
          <p className="card-change positive">↑ 12.1% vs last month</p>
        </div>
        <div className="card">
          <p className="card-title">Income</p>
          <p className="card-value">$8,500.00</p>
          <p className="card-change positive">↑ 6.2% vs last month</p>
        </div>
        <div className="card">
          <p className="card-title">Expense</p>
          <p className="card-value">$6,222.00</p>
          <p className="card-change negative">↓ 2.4% vs last month</p>
        </div>
        <div className="card">
          <p className="card-title">Total savings</p>
          <p className="card-value">$32,913.00</p>
          <p className="card-change positive">↑ 12.1% vs last month</p>
        </div>
      </section>

      {/* Charts */}
      <section className="charts-section">
        <div className="money-flow">[Money Flow Chart Placeholder]</div>
        <div className="budget-summary">[Budget Summary Placeholder]</div>
      </section>

      {/* Bottom section */}
      <section className="lower-section">
        <div className="recent-transactions">[Recent Transactions Placeholder]</div>
        <div className="saving-goals">[Saving Goals Placeholder]</div>
      </section>
    </main>
  );
};

export default DashboardContent;
