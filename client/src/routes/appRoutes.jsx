import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Scholarships from "../pages/Scholarships/Scholarships";
import ScholarshipDetails from "../pages/ScholarshipDetails/ScholarshipDetails";
import Profile from "../pages/Profile";
import AddScholarship from "../pages/Admin/Addscholarship";
const AppRoutes = () => {
  return (

      <Routes>

        <Route element={<MainLayout />}>

          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route
  path="/profile"
  element={<Profile />}
/>

          <Route path="/scholarships" element={<Scholarships />}/>

          <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
          <Route
    path="/scholarships/:id"
    element={<ScholarshipDetails />}
/>

      <Route
    path="/admin/scholarships/add"
    element={<AddScholarship />}
  />

        </Route>

      </Routes>
  );
};

export default AppRoutes;