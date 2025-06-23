// src/pages/AssignTask.js
import React, { useState } from 'react';
import '../Stylesheets/AssignTask.css';
import ManagerSidePanel from '../Components/ManagerSidePanel';
import Header from '../Components/Header';

const AssignTask = () => {
  const [taskList, setTaskList] = useState([]);
  const [formData, setFormData] = useState({
    staff: '',
    task: '',
    priority: 'Medium',
    deadline: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAssign = () => {
    const { staff, task } = formData;
    if (staff && task) {
      setTaskList([...taskList, { ...formData, id: Date.now() }]);
      setFormData({ staff: '', task: '', priority: 'Medium', deadline: '' });
    }
  };

  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Assign Tasks" />

      <div className="main-section">
        <Header />

        <div className="assign-task-container fade-in">
          <h2>📝 Assign Task to Staff</h2>
          <div className="assign-form">
            <input
              type="text"
              name="staff"
              placeholder="Staff Name"
              value={formData.staff}
              onChange={handleChange}
            />
            <input
              type="text"
              name="task"
              placeholder="Task Description"
              value={formData.task}
              onChange={handleChange}
            />
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
            />
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="High">🔥 High</option>
              <option value="Medium">⚠️ Medium</option>
              <option value="Low">🟢 Low</option>
            </select>
            <button onClick={handleAssign}>➕ Assign</button>
          </div>

          <div className="task-list">
            {taskList.map((task) => (
              <div key={task.id} className={`task-card ${task.priority.toLowerCase()}`}>
                <div className="card-header">
                  <span className="task-priority">{task.priority}</span>
                  {task.deadline && <span className="task-deadline">📅 {task.deadline}</span>}
                </div>
                <p><strong>To:</strong> {task.staff}</p>
                <p><strong>Task:</strong> {task.task}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignTask;
