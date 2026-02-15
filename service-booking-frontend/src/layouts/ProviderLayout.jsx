import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const ProviderLayout = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="provider" />

      <div style={{ flex: 1, minHeight: "100vh", padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
};

export default ProviderLayout;
