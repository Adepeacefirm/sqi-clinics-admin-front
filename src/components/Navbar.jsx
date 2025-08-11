import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { AdminContext } from "../context/AdminContext";
import { useNavigate } from "react-router-dom";
import { DoctorContext } from "../context/DoctorContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { token, setToken } = useContext(AdminContext);
  const { dToken, setDToken } = useContext(DoctorContext);
  const logout = () => {
    setToken("");
    setDToken("");
    localStorage.removeItem("token");
    localStorage.removeItem("dToken");
    navigate("/");
  };
  return (
    <div className="flex justify-between items-center px-4 sm:px-10 py-3 border-b border-b-gray-300 bg-white fixed w-full z-50">
      <div className="flex items-center gap-2 ">
        <img
          className="w-36 sm:w-40 cursor-pointer"
          src={assets.sqi_logo}
          alt=""
        />
        <p className="border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600">
          {token ? "Admin" : "Doctor"}
        </p>
      </div>
      <button
        onClick={logout}
        className="bg-blue-600 text-white px-10 py-2 rounded-full text-sm cursor-pointer"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
