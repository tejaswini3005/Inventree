import './App.css';
import AddProductPage from './Components/AddProductPage';
import AdminCategories from './Components/AdminCategories';
import AdminDashboard from './Components/AdminDashboard';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import StoresPage from './Components/StoresPage';
import AddStorePage from './Components/AddStorePage';
import SalesReport from './Components/SalesReport';
import AdminOrders from './Components/AdminOrders';
import NewOrderAdmin from './Components/NewOrderAdmin';
import OrderDetails from './Components/OrderDetails';
import AdminReturnPage from './Components/AdminReturnPage';
import AdminRestock from './Components/AdminRestock';
import Logs from "./Components/Logs";
import Notifications from "./Components/Notifications";
import StoreManagerPage from './Components/StoreManagerPage';
import ManageStaffPage from './Components/ManageStaffPage';
import AddStaffPage from './Components/AddStaffPage';
import StoreProductsPage from './Components/StoreProductsPage';
import StoreSalesPage from './Components/StoreSalesPage';
import StoreOrdersPage from './Components/StoreOrdersPage';
import PlaceOrdersPage from './Components/PlaceOrdersPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<AdminDashboard />} />
        <Route path='/admin/categories' element={<AdminCategories />} />
        <Route path='/admin/add' element={<AddProductPage />} />
        <Route path='/admin/stores' element={<StoresPage />} />
        <Route path='/admin/addstore' element={<AddStorePage />} />
        <Route path='/admin/sales' element={<SalesReport />} />
        <Route path='/admin/orders' element={<AdminOrders />} />
        <Route path='/admin/neworders' element={<NewOrderAdmin />} />
        <Route path='/admin/ordersdetail' element={<OrderDetails />} />
        <Route path='/admin/returns' element={<AdminReturnPage />} />
        <Route path='/admin/restock' element={<AdminRestock />} />
        <Route path="/logs" element={<Logs />} />
        <Route path="/notifications" element={<Notifications />} />


        {/* Store Manager pages. */}
        <Route path='/manager' element={<StoreManagerPage/>}/>
        <Route path='/manager/staff' element={<ManageStaffPage/>}/>
        <Route path='/manager/addstaff' element={<AddStaffPage/>}/>
        <Route path='/manager/products' element={<StoreProductsPage/>}/>
        <Route path='/manager/sales' element={<StoreSalesPage/>}/>
        <Route path='/manager/orders' element={<StoreOrdersPage/>}/>
        <Route path='/manager/placeorder' element={<PlaceOrdersPage/>}/>
        
      </Routes>
    </BrowserRouter>
  ); 
}

export default App;