import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";

const DoctorsList = () => {
  const { doctors, token, getAllDoctors } = useContext(AdminContext);
  useEffect(() => {
    if (token) {
      getAllDoctors();
    }
  }, [token]);
  return (
    <div className="m-5 max-h-[90vh] w-[60%] pt-20 overflow-auto">
      <h1 className="text-lg font-medium">All Doctors</h1>
      <div className="w-full flex flex-wrap gap-4 pt-5 gap-y-6">
        {doctors.map((item) => (
          <div className="border border-indigo-200 rounded-xl max-w-56 overflow-y-scroll cursor-pointer group  hover:bg-blue-200 transition-all duration-100" key={item._id}>
            <img className="bg-indigo-50" src={item.image} alt="" />
            <div className="p-4 ">
              <p className="text-neutral-800 text-lg font-medium">{item.name}</p>
              <p className="text-zinc-600 text-sm">{item.speciality}</p>
              <p className="text-zinc-600 text-sm">{item.gender}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorsList;
