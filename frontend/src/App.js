import './App.css';
import AdminDashboard from './Components/AdminDashboard';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<AdminDashboard/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;