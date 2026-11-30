import { Route, Routes } from "react-router-dom";
import Login from "../components/Admin/Login";

function AdminRoute() {
  return (
    <Routes>
      <Route path="/Admin/Login" element={<Login />} />
    </Routes>
  );
}

export default AdminRoute;