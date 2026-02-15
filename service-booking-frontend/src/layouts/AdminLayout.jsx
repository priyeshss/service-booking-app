import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="admin" />

      <div style={{ flex: 1, minHeight: "100vh", padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
