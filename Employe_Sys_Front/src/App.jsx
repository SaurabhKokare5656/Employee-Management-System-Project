import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import Sign_up from "./Sign_up";

import UserLayout from "./UserLayout";
import AdminLayout from "./AdminLayout";

import Emp_Home from "./Emp_Pages/Emp_Home";
import View_Task from "./Emp_Pages/View_task";
import All_Task from "./Emp_Pages/All_Task";
import Contact from "./Emp_Pages/Contact";
import Action_task from "./Emp_Pages/Action_task";


import Admin_Home from "./Admin_Pages/Admin_Home";
import Check_Task_status from "./Admin_Pages/Check_Task_status";
import ContactMessages from "./Admin_Pages/ContactMessages";
import Assign_task from "./Admin_Pages/Assign_task";
import All_Task_summary from "./Admin_Pages/All_Task_summary";



function App() {
  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/sign_up" element={<Sign_up />} />

      <Route element={<UserLayout />}>
        <Route path="/emp_home" element={<Emp_Home />} />
        <Route path="/View_task" element={<View_Task />} />
        <Route path="/Action_task" element={<Action_task />} />
        <Route path="/All_Task" element={<All_Task />} />
        <Route path="/Contact" element={<Contact />} />
      </Route>

      <Route element={<AdminLayout />}>
        <Route path="/admin_home" element={<Admin_Home />} />
        <Route path="/Assign_task" element={<Assign_task />} />
        <Route path="/Check_Task_status" element={<Check_Task_status />} />
        <Route path="/All_Task_summary" element={<All_Task_summary />} />
        <Route path="/ContactMessages" element={<ContactMessages />} />
      </Route>

    </Routes>


  );
}

export default App;