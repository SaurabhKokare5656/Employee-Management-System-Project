import { Outlet } from "react-router-dom";
import Navbr from "./Emp_Pages/Navbr";

function UserLayout() {
  return (
    <>
      <Navbr />
      <Outlet />
    </>
  );
}

export default UserLayout;