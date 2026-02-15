import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const CustomerLayout = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="customer" />

      <div style={{ flex: 1, background: "#f9f9f9", minHeight: "100vh" }}>
        <Outlet />
      </div>
    </div>
  );
};

export default CustomerLayout;
