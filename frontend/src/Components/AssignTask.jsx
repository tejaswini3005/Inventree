
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import '../Stylesheets/AssignTask.css';
// import ManagerSidePanel from '../Components/ManagerSidePanel';
// import Header from '../Components/Header';

// const AssignTask = () => {
//   const [taskList, setTaskList] = useState([]);
//   const [staffList, setStaffList] = useState([]);
//   const [formData, setFormData] = useState({
//     staffId: '',
//     description: '',
//     priority: 'Medium',
//     dueDate: '',
//   });
//   const [isEditing, setIsEditing] = useState(false);
//   const [originalTask, setOriginalTask] = useState(null);

//   const fetchStaffs = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/storemanager/getstaffdetails', {
//         withCredentials: true
//       });
//       setStaffList(res.data.staff.filter(s => s.verified));
//     } catch (err) {
//       console.error("Error fetching staff list:", err);
//     }
//   };

//   const fetchTasks = async () => {
//     try {
//       if (formData.staffId) {
//         const res = await axios.get(`http://localhost:5000/staff/my-tasks?staffId=${formData.staffId}`, {
//           withCredentials: true
//         });
//         setTaskList(res.data.tasks || []);
//       }
//     } catch (err) {
//       console.error("Error fetching tasks:", err);
//     }
//   };

//   useEffect(() => {
//     fetchStaffs();
//   }, []);

//   useEffect(() => {
//     if (formData.staffId) fetchTasks();
//   }, [formData.staffId]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleAssign = async () => {
//     const { staffId, description, priority, dueDate } = formData;
//     if (!staffId || !description || !dueDate) {
//       return alert("Please fill all fields.");
//     }

//     try {
//       if (isEditing && originalTask) {
//         await axios.post('http://localhost:5000/staff/edit-task', {
//           staffId,
//           originalDescription: originalTask.description,
//           originalDueDate: originalTask.dueDate,
//           newDescription: description,
//           newDueDate: dueDate,
//           newPriority: priority,
//         }, { withCredentials: true });

//         alert("Task updated successfully!");
//         setIsEditing(false);
//         setOriginalTask(null);
//       } else {
//         await axios.post('http://localhost:5000/staff/assign-task', {
//           staffId,
//           description,
//           priority,
//           dueDate
//         }, { withCredentials: true });

//         alert("Task assigned successfully!");
//       }

//       fetchTasks();
//       setFormData({ staffId, description: '', priority: 'Medium', dueDate: '' });
//     } catch (err) {
//       console.error("Error assigning/editing task:", err);
//       alert("Failed to assign or edit task.");
//     }
//   };

//   const handleDelete = async (task) => {
//     if (!window.confirm("Are you sure you want to delete this task?")) return;

//     try {
//       await axios.post('http://localhost:5000/staff/delete-task', {
//         staffId: formData.staffId,
//         description: task.description,
//         dueDate: task.dueDate,
//       }, { withCredentials: true });

//       alert("Task deleted successfully.");
//       fetchTasks();
//     } catch (err) {
//       console.error("Error deleting task:", err);
//       alert("Failed to delete task.");
//     }
//   };

//   const handleEdit = (task) => {
//     setFormData({
//       ...formData,
//       description: task.description,
//       priority: task.priority || 'Medium',
//       dueDate: task.dueDate.slice(0, 10), // format to yyyy-mm-dd
//     });
//     setIsEditing(true);
//     setOriginalTask(task);
//   };

//   return (
//     <div className="admin-dashboard">
//       <ManagerSidePanel active="Assign Tasks" />

//       <div className="main-section">
//         <Header />

//         <div className="assign-task-container fade-in">
//           <h2>📝 Assign Task to Staff</h2>

//           <div className="assign-form">
//             <select name="staffId" value={formData.staffId} onChange={handleChange}>
//               <option value="">Select Staff</option>
//               {staffList.map(staff => (
//                 <option key={staff._id} value={staff._id}>
//                   {staff.name} ({staff.username})
//                 </option>
//               ))}
//             </select>

//             <input
//               type="text"
//               name="description"
//               placeholder="Task Description"
//               value={formData.description}
//               onChange={handleChange}
//             />

//             <input
//               type="date"
//               name="dueDate"
//               value={formData.dueDate}
//               onChange={handleChange}
//             />

//             <select name="priority" value={formData.priority} onChange={handleChange}>
//               <option value="High">🔥 High</option>
//               <option value="Medium">⚠️ Medium</option>
//               <option value="Low">🟢 Low</option>
//             </select>

//             <button onClick={handleAssign}>
//               {isEditing ? '💾 Save Changes' : '➕ Assign'}
//             </button>
//           </div>

//           <h3 className="task-list-title">📋 Tasks for Selected Staff</h3>

//           <div className="task-list">
//             {taskList.length > 0 ? (
//               taskList.map((task, i) => (
//                 <div key={i} className={`task-card ${task.status === 'completed' ? 'completed' : ''}`}>
//                   <div className="card-header">
//                     <span className="task-priority">{task.priority || 'Medium'}</span>
//                     <span className="task-deadline">📅 {new Date(task.dueDate).toLocaleDateString()}</span>
//                   </div>
//                   <p><strong>Description:</strong> {task.description}</p>
//                   <p><strong>Status:</strong> {task.status || 'Pending'}</p>
//                  <div className="task-actions">
//   <button
//     onClick={() => handleEdit(task)}
//     disabled={task.status === 'completed'}
//     className={task.status === 'completed' ? 'disabled-btn' : ''}
//   >
//     ✏️ Edit
//   </button>
//   <button
//     onClick={() => handleDelete(task)}
//     disabled={task.status === 'completed'}
//     className={task.status === 'completed' ? 'disabled-btn' : ''}
//   >
//     🗑️ Delete
//   </button>
// </div>

//                 </div>
//               ))
//             ) : (
//               <p>No tasks assigned.</p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AssignTask;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../Stylesheets/AssignTask.css';
import ManagerSidePanel from '../Components/ManagerSidePanel';
import Header from '../Components/Header';
import {
  Pencil,
  Trash,
  ClipboardList,
  Save,
  PlusCircle,
  CalendarDays,
  ListChecks,
} from 'lucide-react';

const AssignTask = () => {
  const [taskList, setTaskList] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [formData, setFormData] = useState({
    staffId: '',
    description: '',
    priority: 'Medium',
    dueDate: '',
  });
  const [isEditing, setIsEditing] = useState(false);
  const [originalTask, setOriginalTask] = useState(null);

  // Fetch verified staff
  const fetchStaffs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/storemanager/getstaffdetails', {
        withCredentials: true,
      });
      setStaffList(res.data.staff.filter(s => s.verified));
    } catch (err) {
      console.error("Error fetching staff list:", err);
    }
  };

  // Fetch tasks for selected staff
  const fetchTasks = async () => {
    try {
      if (formData.staffId) {
        const res = await axios.get(`http://localhost:5000/staff/my-tasks?staffId=${formData.staffId}`, {
          withCredentials: true,
        });
        setTaskList(res.data.tasks || []);
      }
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchStaffs();
  }, []);

  useEffect(() => {
    if (formData.staffId) fetchTasks();
  }, [formData.staffId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAssign = async () => {
    const { staffId, description, priority, dueDate } = formData;
    if (!staffId || !description || !dueDate) {
      return alert("Please fill all fields.");
    }

    try {
      if (isEditing && originalTask) {
        await axios.post('http://localhost:5000/staff/edit-task', {
          staffId,
          originalDescription: originalTask.description,
          originalDueDate: originalTask.dueDate,
          newDescription: description,
          newDueDate: dueDate,
          newPriority: priority,
        }, { withCredentials: true });

        alert("✅ Task updated successfully!");
        setIsEditing(false);
        setOriginalTask(null);
      } else {
        await axios.post('http://localhost:5000/staff/assign-task', {
          staffId,
          description,
          priority,
          dueDate,
        }, { withCredentials: true });

        alert("✅ Task assigned successfully!");
      }

      fetchTasks();
      setFormData({ staffId, description: '', priority: 'Medium', dueDate: '' });
    } catch (err) {
      console.error("Error assigning/editing task:", err);
      alert("❌ Failed to assign or edit task.");
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await axios.post('http://localhost:5000/staff/delete-task', {
        staffId: formData.staffId,
        description: task.description,
        dueDate: task.dueDate,
      }, { withCredentials: true });

      alert("🗑️ Task deleted successfully.");
      fetchTasks();
    } catch (err) {
      console.error("Error deleting task:", err);
      alert("❌ Failed to delete task.");
    }
  };

  const handleEdit = (task) => {
    setFormData({
      ...formData,
      description: task.description,
      priority: task.priority || 'Medium',
      dueDate: task.dueDate.slice(0, 10),
    });
    setIsEditing(true);
    setOriginalTask(task);
  };

  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Assign Tasks" />

      <div className="main-section">
        <Header />

        <div className="assign-task-container fade-in">
          <h2><ClipboardList size={24} /> Assign Task to Staff</h2>

          <div className="assign-form">
            <select name="staffId" value={formData.staffId} onChange={handleChange}>
              <option value="">Select Staff</option>
              {staffList.map(staff => (
                <option key={staff._id} value={staff._id}>
                  {staff.name} ({staff.username})
                </option>
              ))}
            </select>

            <input
              type="text"
              name="description"
              placeholder="Task Description"
              value={formData.description}
              onChange={handleChange}
            />

            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
            />

            <select name="priority" value={formData.priority} onChange={handleChange}>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <button onClick={handleAssign}>
              {isEditing ? <><Save size={16} /> Save Changes</> : <><PlusCircle size={16} /> Assign</>}
            </button>
          </div>

          <h3 className="task-list-title"><ListChecks size={18} /> Tasks for Selected Staff</h3>

          <div className="task-list">
            {taskList.length > 0 ? (
              taskList.map((task, i) => (
                <div
                  key={i}
                  className={`task-card ${task.priority?.toLowerCase()} ${task.status === 'completed' ? 'completed' : ''}`}
                >
                  <div className="card-header">
                    <span className="task-priority">{task.priority || 'Medium'}</span>
                    <span className="task-deadline">
                      <CalendarDays size={14} style={{ marginRight: '4px' }} />
                      {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                  </div>

                  <p><strong>Description:</strong> {task.description}</p>
                  <p><strong>Status:</strong> {task.status || 'Pending'}</p>

                  <div className="task-actions">
                    <button
                      onClick={() => handleEdit(task)}
                      disabled={task.status === 'completed'}
                      className={task.status === 'completed' ? 'disabled-btn' : ''}
                    >
                      <Pencil size={16} /> Edit
                    </button>

                    <button
                      onClick={() => handleDelete(task)}
                      disabled={task.status === 'completed'}
                      className={task.status === 'completed' ? 'disabled-btn' : ''}
                    >
                      <Trash size={16} /> Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: '#888', fontStyle: 'italic', marginTop: '20px' }}>
                No tasks assigned for this staff yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignTask;
