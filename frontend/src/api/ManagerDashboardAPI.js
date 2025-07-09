import axios from 'axios';

export const getManagerDashboardData = async () => {
const res = await axios.get('http://localhost:5000/storemanager/dashboard-summary', {
  withCredentials: true
});

  return res.data;
  
};
