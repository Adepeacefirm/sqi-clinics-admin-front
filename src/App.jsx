import React, { useContext } from "react";
import Login from "./pages/Login.jsx";
import { ToastContainer, toast } from "react-toastify";
import { AdminContext } from "./context/AdminContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/AdminFolder/Dashboard";
import AllAppointments from "./pages/AdminFolder/AllAppointments";
import AddDoctor from "./pages/AdminFolder/AddDoctor";
import DoctorsList from "./pages/AdminFolder/DoctorsList";
import { DoctorContext } from "./context/DoctorContext";
import DoctorDashboard from "./pages/DoctorFolder/DoctorDashboard";
import DoctorAppointments from "./pages/DoctorFolder/DoctorAppointments";
import DoctorProfile from "./pages/DoctorFolder/DoctorProfile";

const App = () => {
  const { token } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);
  return token || dToken ? (
    <div>
      <ToastContainer />
      <Navbar />
      <div className="flex items-start">
        <Sidebar />
        <Routes>
          {/* ADMIN ROUTES */}

          <Route path="/" element={<Navigate to="/admin-dashboard" />} />
          <Route path="/admin-dashboard" element={<Dashboard />} />
          <Route path="/all-appointments" element={<AllAppointments />} />
          <Route path="/add-doctor" element={<AddDoctor />} />
          <Route path="doctors-list" element={<DoctorsList />} />

          {/* DOCTOR ROUTES */}

          <Route path="doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="doctor-appointments" element={<DoctorAppointments />} />
          <Route path="doctor-profile" element={<DoctorProfile />} />
        </Routes>
      </div>
    </div>
  ) : (
    <div>
      <Login />
      <ToastContainer />
    </div>
  );
};

export default App;
