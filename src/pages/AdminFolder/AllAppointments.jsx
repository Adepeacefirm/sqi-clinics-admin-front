import React from "react";
import { useContext } from "react";
import { AdminContext } from "../../context/AdminContext";
import { useEffect } from "react";
import { assets } from "../../assets/assets";
import { useState } from "react";

const AllAppointments = () => {
  const {
    token,
    appointments,
    setAppointments,
    getAllAppointments,
    cancelAppointment,
    undoCancelAppointment,
    loading,
    setLoading,
  } = useContext(AdminContext);

  useEffect(() => {
    if (token) {
      getAllAppointments();
    }
  }, [token]);

  const formatDate = (dateInput) => {
    const date = new Date(dateInput);
    return date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="pt-20 w-full max-w-6xl m-5 ">
      <p className="mb-3 text-lg font-medium">All Appointments</p>
      <div className="bg-white border rounded text-sm min-h-[60vh] max-h-[80v] overflow-y-scroll ">
        <div className="hidden sm:grid grid-cols-[0.5fr_3fr_1fr_1.5fr_1.5fr_3fr_3fr_1fr] grid-flow-col py-3 px-6 border-b">
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date</p>
          <p>Time</p>
          <p>Complaints</p>
          <p>Doctor</p>
          <p>Actions</p>
        </div>

        {appointments.map((item, index) => (
          <div
            className="flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_1fr_1.5fr_1.5fr_3fr_3fr_1fr] items-center text-gray-500 py-3 px-6 border:b hover:bg-gray-50"
            key={index}
          >
            <p className="max-sm:hidden">{index + 1}</p>
            <div className="flex items-center gap-2 ">
              <img
                className="w-8 rounded-full"
                src={item.userId.image}
                alt=""
              />
              <p>{item.userId.name}</p>
            </div>
            <p className="max-sm:hidden">{item.userId.age}</p>
            <p>{formatDate(item.date)}</p>
            <p>{item.time}</p>
            <p>{item.complaint}</p>
            <div className="flex items-center gap-2 ">
              <img
                className="w-8 rounded-full bg-gray-200"
                src={item.doctorId.image}
                alt=""
              />
              <p>{item.doctorId.name}</p>
            </div>
            {item.status === "Cancelled" ? (
              <div>
                <p
                  onClick={() => {
                    undoCancelAppointment(item._id);
                  }}
                  className={`text-red-400 text-xs font-medium ${
                    loading ? "cursor-not-allowed" : "cursor-pointer"
                  }`}
                >
                  {" "}
                  Cancelled{" "}
                </p>
              </div>
            ) : item.status === "Completed" ? (
              <p className="text-green-700 text-xs font-medium">Concluded</p>
            ) : (
              <img
                onClick={() => cancelAppointment(item._id)}
                className={`w-10 ${
                  loading ? "cursor-not-allowed" : "cursor-pointer"
                }`}
                src={assets.cancel_icon}
                alt=""
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllAppointments;
