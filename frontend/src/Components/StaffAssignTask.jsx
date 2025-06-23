import React, { useState } from 'react';
import '../Stylesheets/StaffAssignTask.css';
import StaffSidePanel from './StaffSidePanel';
import Header from './Header';

const StaffAssignTask = () => {
  const [tasks] = useState([
    {
      id: 'T001',
      title: 'Inventory Count - Rack A',
      description: 'Count all items in Rack A and report discrepancies.',
      dueDate: '2025-06-28'
    },
    {
      id: 'T002',
      title: 'Reorganize Stationery Shelf',
      description: 'Sort and label all stationery supplies in Shelf 3.',
      dueDate: '2025-06-30'
    },
    {
      id: 'T003',
      title: 'Label New Accessories',
      description: 'Attach labels to all new USB accessories in Rack D.',
      dueDate: '2025-07-02'
    }
  ]);

  return (
    <div className="admin-dashboard">
      <StaffSidePanel active="Assigned Tasks" />
      <div className="main-section">
        <Header />
        <div className="staff-tasks-container fade-in">
          <h2>Assigned Tasks</h2>
          <div className="task-list">
            {tasks.length > 0 ? (
              tasks.map(task => (
                <div key={task.id} className="task-card">
                  <h3>{task.title}</h3>
                  <p><strong>ID:</strong> {task.id}</p>
                  <p><strong>Description:</strong> {task.description}</p>
                  <p><strong>Due Date:</strong> {task.dueDate}</p>
                </div>
              ))
            ) : (
              <div className="no-tasks">No tasks assigned currently.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffAssignTask;
