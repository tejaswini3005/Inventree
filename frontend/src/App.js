import './App.css';
import AddProductPage from './Components/AddProductPage';
import AdminCategories from './Components/AdminCategories';
import AdminDashboard from './Components/AdminDashboard';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import StoresPage from './Components/StoresPage';
import AddStorePage from './Components/AddStorePage';
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<AdminDashboard/>}/>
      <Route path='/admin/categories' element={<AdminCategories/>}/>
      <Route path='/admin/add' element={<AddProductPage/>}/>
      <Route path='/admin/stores' element={<StoresPage/>}/>
      <Route path='/admin/addstore' element={<AddStorePage/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;