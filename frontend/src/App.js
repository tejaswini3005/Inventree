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
//import AdminRestock from './Components/AdminRestock';
import Logs from "./Components/Logs";
import Notifications from "./Components/Notifications";
import StoreManagerPage from './Components/StoreManagerPage';
import ManageStaffPage from './Components/ManageStaffPage';
import AddStaffPage from './Components/AddStaffPage';
import StoreProductsPage from './Components/StoreProductsPage';
import StoreSalesPage from './Components/StoreSalesPage';
import StoreOrdersPage from './Components/StoreOrdersPage';
import PlaceOrdersPage from './Components/PlaceOrdersPage';

import AssignTask from './Components/AssignTask';
import ReturnRequests from './Components/ReturnRequests';
import ReturnsHistory from './Components/ReturnsHistory';
import RestockRequest from './Components/RestockRequest';
import StaffDashboardPage from './Components/StaffDashboardPage';
import StaffItems from './Components/StaffItems';
import ProductView from './Components/ProductView';
import StaffRequests from './Components/StaffRequests';
import StaffAssignTask from './Components/StaffAssignTask';
import RoleSelection from './Components/RoleSelection';
import AdminLogin from './Components/AdminLogin';
import StoreManagerRegister from './Components/StoreManagerRegister';
import StoreManagerLogin from './Components/StoreManagerLogin';
import StaffRegister from './Components/StaffRegister';
import StaffLogin from './Components/StaffLogin';
import ChangePw from './Components/ChangePw';
import StaffChangePw from './Components/StaffChangePw';
import ManagerChangePw from './Components/ManagerChangePw';
import CompleteDetails from './Components/CompleteDetails';
import EditOrder from './Components/EditOrder';
import StaffRegistrationForm from './Components/StaffRegistration';
import ForgotPassword from './Components/ForgotPwd';
import ResetPassword from './Components/ResetPassword';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/admin/dashboard' element={<AdminDashboard />} />
        <Route path='/' element={<RoleSelection />} />
        <Route path='/admin/categories' element={<AdminCategories />} />
        <Route path='/admin/add' element={<AddProductPage />} />
        <Route path='/admin/stores' element={<StoresPage />} />
        <Route path='/admin/addstore' element={<AddStorePage />} />
        <Route path='/admin/sales' element={<SalesReport />} />
        <Route path='/admin/orders' element={<AdminOrders />} />
        <Route path='/admin/neworders' element={<NewOrderAdmin />} />
        <Route path='/admin/ordersdetail' element={<OrderDetails />} />
        <Route path='/admin/returns' element={<AdminReturnPage />} />
        {/*<Route path='/admin/restock' element={<AdminRestock />} />*/}
        <Route path="/logs" element={<Logs />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path='/admin/login' element={<AdminLogin />} />
        <Route path='/admin/changepw' element={<ChangePw />} />

        {/* Store Manager pages. */}
        <Route path="/manager/register" element={<StoreManagerRegister />} />
        <Route path="/manager/login" element={<StoreManagerLogin />} />
        <Route path='/manager' element={<StoreManagerPage />} />
        <Route path='/manager/staff' element={<ManageStaffPage />} />
        <Route path='/manager/addstaff' element={<AddStaffPage />} />
        <Route path='/manager/products' element={<StoreProductsPage />} />
        <Route path='/manager/sales' element={<StoreSalesPage />} />
        <Route path='/manager/orders' element={<StoreOrdersPage />} />
        <Route path='/manager/placeorder' element={<PlaceOrdersPage />} />
        <Route path='/manager/assigntask' element={<AssignTask />} />
        <Route path='/manager/returns' element={<ReturnRequests />} />
        <Route path='/manager/returnshistory' element={<ReturnsHistory />} />
        <Route path='/manager/request' element={<RestockRequest />} />
        <Route path='/manager/changepw' element={<ManagerChangePw />} />  
        <Route path='/manager/completedetails/:storeId' element={<CompleteDetails/>}/>
        <Route path="/manager/editorder/:orderId" element={<EditOrder />} />


        {/* Staff pages. */}
        <Route path='/staff/dashboard' element={<StaffDashboardPage />} />
        <Route path="/staff/register" element={<StaffRegistrationForm />} />
        <Route path="/staff/login" element={<StaffLogin />} />
        <Route path='/staff/inventory' element={<StaffItems />} />
        <Route path='/staff/product-view' element={<ProductView />} />
        <Route path='/staff/requests' element={<StaffRequests />} />
        <Route path='/staff/tasks' element={<StaffAssignTask />} />
        <Route path='/staff/changepw' element={<StaffChangePw />} />

        <Route path='/forgot-password' element={<ForgotPassword/>}/>
        <Route path="/reset-password/:token" element={<ResetPassword />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;