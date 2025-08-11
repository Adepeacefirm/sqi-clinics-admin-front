import axios from "axios";
import { useState } from "react";
import { createContext } from "react";
import { toast } from "react-toastify";

export const DoctorContext = createContext();

const DoctorContextProvider = ({ children }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [dToken, setDToken] = useState(localStorage.getItem("dToken") || "");
  const [appointments, setAppointments] = useState([]);
  const [dashData, setDashData] = useState(false);
  const [profileData, setProfileData] = useState(false);
  const [doctorStatus, setDoctorStatus] = useState(false);

  const getAppointments = async () => {
    try {
      const response = await axios.get(
        `${backendUrl}/api/v1/doctors/appointments`,
        { headers: { Authorization: `Bearer ${dToken}` } }
      );
      if (response.data.status === "success") {
        console.log(response.data);

        setAppointments(response.data.appointments.reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const appointmentComplete = async (appId) => {
    try {
      const response = await axios.patch(
        `${backendUrl}/api/v1/doctors/appointment-complete`,
        { appId },
        { headers: { Authorization: `Bearer ${dToken}` } }
      );

      console.log(response.data);

      if (response.data.status === "success") {
        toast.success(response.data.message);
        getAppointments();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const undoAppointmentComplete = async (appId) => {
    try {
      const response = await axios.patch(
        `${backendUrl}/api/v1/doctors/undo-appointment-complete`,
        { appId },
        { headers: { Authorization: `Bearer ${dToken}` } }
      );

      console.log(response.data);

      if (response.data.status === "success") {
        toast.success(response.data.message);
        getAppointments();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getDashData = async () => {
    try {
      const response = await axios.get(
        `${backendUrl}/api/v1/doctors/dashboard`,
        { headers: { Authorization: `Bearer ${dToken}` } }
      );

      if (response.data.status === "success") {
        setDashData(response.data.dashData);
        console.log(response.data.dashData);
      } else {
        console.log(response.data.message);

        toast.error(response.data.message);
      }
    } catch (error) {
      console.log();
    }
  };

  const getProfileData = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/v1/doctors/profile`, {
        headers: { Authorization: `Bearer ${dToken}` },
      });
      if (response.data.status === "success") {
        setProfileData(response.data.profileData);
        console.log(response.data.profileData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const toggleInactive = async (doctorId) => {
    try {
      const response = await axios.patch(
        `${backendUrl}/api/v1/doctors/status-inactive`,
        { doctorId },
        { headers: { Authorization: `Bearer ${dToken}` } }
      );

      if (response.data.status === "success") {
        console.log(response.data);
        
        toast.success(response.data.message);
        getProfileData();
        console.log(response.data.updatedDoctor);
      } else {
        toast.error(response.data.message);
        console.log(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const toggleActive = async (doctorId) => {
    try {
      const response = await axios.patch(
        `${backendUrl}/api/v1/doctors/status-active`,
        { doctorId },
        { headers: { Authorization: `Bearer ${dToken}` } }
      );

      if (response.data.status === "success") {
        console.log(response.data);
        
        toast.success(response.data.message);
        getProfileData();
        console.log(response.data.updatedDoctor);
      } else {
        toast.error(response.data.message);
        console.log(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const value = {
    dToken,
    setDToken,
    backendUrl,
    appointments,
    setAppointments,
    getAppointments,
    appointmentComplete,
    undoAppointmentComplete,
    dashData,
    setDashData,
    getDashData,
    getProfileData,
    profileData,
    setProfileData,
    doctorStatus,
    setDoctorStatus,
    toggleActive,
    toggleInactive
  };

  return (
    <DoctorContext.Provider value={value}>{children}</DoctorContext.Provider>
  );
};

export default DoctorContextProvider;
