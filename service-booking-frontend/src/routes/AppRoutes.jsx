import { Routes, Route } from 'react-router-dom';

// Auth
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import AdminLayout from "../layouts/AdminLayout";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

// Admin
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminProviders from '../pages/admin/AdminProviders';

// Provider
import ProviderDashboard from '../pages/provider/ProviderDashboard';
import ProviderBookings from "../pages/provider/ProviderBookings";
import ProviderServices from "../pages/provider/ProviderServices";
import ProviderLayout from "../layouts/ProviderLayout";

// Customer
import CustomerDashboard from '../pages/customer/CustomerDashboard';
import CustomerLayout from "../layouts/CustomerLayout";
import MyBookings from "../pages/customer/MyBookings";
import ApplyProvider from "../pages/customer/ApplyProvider";
import Services from "../pages/customer/Services";
import BookService from "../pages/customer/BookService";
    
const AppRoutes = () => {
  return (

    <Routes>
      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* customer */}
      <Route
  path="/customer"
  element={
    <ProtectedRoute>
      <RoleRoute allowedRoles={["customer"]}>
        <CustomerLayout />
      </RoleRoute>
    </ProtectedRoute>
  }
>
  <Route index element={<CustomerDashboard />} />
  <Route path="services" element={<Services />} />
  <Route path="book/:serviceId" element={<BookService />} />
  <Route path="bookings" element={<MyBookings />} />
  <Route
  path="/customer/apply-provider"
  element={<ApplyProvider />}
/>

</Route>


{/* PROVIDER */}
<Route
  path="/provider"
  element={
    <ProtectedRoute>
      <RoleRoute allowedRoles={["provider"]}>
        <ProviderLayout />
      </RoleRoute>
    </ProtectedRoute>
  }
>
  <Route index element={<ProviderDashboard />} />
  <Route path="services" element={<ProviderServices />} />
  <Route path="bookings" element={<ProviderBookings />} />
</Route>

{/* ADMIN */}
<Route
  path="/admin"
  element={
    <ProtectedRoute>
      <RoleRoute allowedRoles={["admin"]}>
        <AdminLayout />
      </RoleRoute>
    </ProtectedRoute>
  }
>
  <Route index element={<AdminDashboard />} />
  <Route path="providers" element={<AdminProviders />} />
</Route>


    </Routes>



  );
};

export default AppRoutes;
