import React from "react";
import { useContext } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { useEffect } from "react";
import { assets } from "../../assets/assets";

const DoctorAppointments = () => {
  const {
    dToken,
    appointments,
    getAppointments,
    appointmentComplete,
    undoAppointmentComplete,
  } = useContext(DoctorContext);
  useEffect(() => {
    if (dToken) {
      getAppointments();
    }
  }, [dToken]);
  const formatDate = (dateInput) => {
    const date = new Date(dateInput);
    return date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };
  return (
    <div className="w-full max-w-6xl m-5 pt-20">
      <p className="mb-3 text-lg font-medium">All Appointments</p>
      <div className="bg-white rounded text-sm min-h-[50vh] max-h-[80vh] overflow-y-scroll">
        <div className="max-sm:hidden grid grid-cols-[0.5fr_3fr_1fr_3fr_1.5fr_1.5fr_1.5fr_2fr] gap-1 py-3 px-6 border-b">
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Complaint</p>
          <p>Status</p>
          <p>Date</p>
          <p>Time</p>
          <p>Action</p>
        </div>

        {appointments.reverse().map((item, index) => (
          <div
            className="flex flex-wrap justify-between max-sm:gap-5 max-sm:text-base sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_1.5fr_1.5fr_1.5fr_2fr] gap-1 items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-200 "
            key={index}
          >
            <p className="max-sm:hidden">{index + 1}</p>
            <div className="flex items-center gap-2">
              <img
                className="w-8 rounded-full"
                src={item.userId.image}
                alt=""
              />
              <p>{item.userId.name}</p>
            </div>
            <p className="max-sm:hidden">{item.userId.age}</p>
            <p>{item.complaint}</p>
            <p className="text-sm rounded-full pr-5">{item.status}</p>
            <p>{formatDate(item.date)}</p>
            <p>{item.time}</p>
            {item.status === "Completed" ? (
              <button className="text-green-600 px-2 py-1 rounded-full cursor-pointer" onClick={() => undoAppointmentComplete(item._id)}>
                {" "}
                Concluded{" "}
              </button>
            ) : (
              <div className="flex ">
                <img
                  onClick={() => appointmentComplete(item._id)}
                  className="w-10 cursor-pointer"
                  src={assets.tick_green}
                  alt=""
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorAppointments;
