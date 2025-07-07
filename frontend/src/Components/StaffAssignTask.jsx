import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../Stylesheets/StaffAssignTask.css';
import StaffSidePanel from './StaffSidePanel';
import Header from './Header';
import { CheckCircle } from 'lucide-react';

const StaffAssignTask = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/staff/my-tasks', {
        withCredentials: true
      });
      setTasks(res.data.tasks || []);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
  };

  const markAsDone = async (index) => {
    const taskToUpdate = tasks[index];

    try {
      await axios.post('http://localhost:5000/staff/mark-task-complete', {
        description: taskToUpdate.description,
        dueDate: taskToUpdate.dueDate
      }, {
        withCredentials: true
      });

      const updatedTasks = [...tasks];
      updatedTasks[index].status = 'completed';
      setTasks(updatedTasks);
    } catch (error) {
      console.error('Error marking task as done:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="admin-dashboard">
      <StaffSidePanel active="Assigned Tasks" />
      <div className="main-section">
        <Header />
        <div className="staff-tasks-container fade-in">
          <h2>Assigned Tasks</h2>
          <div className="task-list">
            {tasks.length > 0 ? (
              tasks.map((task, index) => (
                <div
                  key={index}
                  className={`task-card ${task.status === 'completed' ? 'completed' : ''}`}
                >
                  <h3>{task.description}</h3>
                  <p><strong>Due Date:</strong> {new Date(task.dueDate).toLocaleDateString()}</p>
                  <p><strong>Status:</strong> {task.status || 'Pending'}</p>

                  {task.status !== 'completed' && (
                    <button onClick={() => markAsDone(index)}>
                      <CheckCircle size={16} style={{ marginRight: '6px' }} />
                      Mark as Done
                    </button>
                  )}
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
