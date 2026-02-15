// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./pages/auth/Login";
// import CustomerDashboard from "./pages/customer/CustomerDashboard";
// import ProviderDashboard from "./pages/provider/ProviderDashboard";
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import Unauthorized from "./pages/Unauthorized";

// import ProtectedRoute from "./routes/ProtectedRoute";
// import RoleRoute from "./routes/RoleRoute";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/login" element={<Login />} />
//         <Route path="/unauthorized" element={<Unauthorized />} />

//         {/* CUSTOMER */}
//         <Route
//           path="/customer"
//           element={
//             <ProtectedRoute>
//               <RoleRoute allowedRoles={["customer"]}>
//                 <CustomerDashboard />
//               </RoleRoute>
//             </ProtectedRoute>
//           }
//         />

//         {/* PROVIDER */}
//         <Route
//           path="/provider"
//           element={
//             <ProtectedRoute>
//               <RoleRoute allowedRoles={["provider"]}>
//                 <ProviderDashboard />
//               </RoleRoute>
//             </ProtectedRoute>
//           }
//         />

//         {/* ADMIN */}
//         <Route
//           path="/admin"
//           element={
//             <ProtectedRoute>
//               <RoleRoute allowedRoles={["admin"]}>
//                 <AdminDashboard />
//               </RoleRoute>
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


// import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    // <BrowserRouter>
      <AppRoutes />
    // </BrowserRouter>
  );
}

export default App;
