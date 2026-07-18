import { Outlet } from "react-router-dom";
import NavbrAdmin from "./Admin_Pages/NavbrAdmin";

function AdminLayout() {
  return (
    <>
      <NavbrAdmin />
      <Outlet />
    </>
  );
}

export default AdminLayout;