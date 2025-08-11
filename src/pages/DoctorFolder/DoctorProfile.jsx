import React, { useContext, useEffect, useState } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import axios from "axios";
import { toast } from "react-toastify";

const DoctorProfile = () => {
  const {
    dToken,
    profileData,
    setProfileData,
    getProfileData,
    doctorStatus,
    toggleActive,
    toggleInactive,
    backendUrl,
  } = useContext(DoctorContext);

  const [isEdit, setIsEdit] = useState(false);

  const updatePofile = async () => {
    try {
      const updateData = {
        address: profileData.address,
        about: profileData.about,
      };

      const response = await axios.patch(
        `${backendUrl}/api/v1/doctors/update-profile`,
        updateData,
        { headers: { Authorization: `Bearer ${dToken}` } }
      );

      if (response.data.status === "success") {
        console.log(response.data);

        toast.success(response.data.message);
        getProfileData();
        setIsEdit(false);
      } else {
        toast.error(response.data.message);
        console.log(error);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (dToken) {
      getProfileData();
    }
  }, [dToken]);
  return (
    profileData && (
      <div className="pt-20">
        <div className="flex flex-col gap-4 m-5">
          <div>
            <img
              className="bg-blue-700/80 w-full sm:max-w-64 rounded-lg"
              src={profileData.image}
              alt=""
            />
          </div>
          <div className="flex-1 border border-stone-100 rounded-lg bg-white">
            <p className="flex items-center gap-2 text-3xl font-medium text-gray-700">
              {profileData.name}
            </p>
            <div className="flex items-center gap-2 mt-1 text-gray-600">
              <p>{profileData.speciality} |</p>
              <button className="py-0.5 px-2 border text-xs rounded-full">
                {profileData.experience}
              </button>
            </div>
            <div>
              <p className="flex items-center gap-1 text-sm font-medium text-neutral-800 mt-3">
                About:{" "}
              </p>
              <p className="text-sm text-gray-600 max-w-[700px] mt-1 ">
                {isEdit ? (
                  <input
                    type="text"
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        about: e.target.value,
                      }))
                    }
                    value={profileData.about}
                  />
                ) : (
                  profileData.about
                )}
              </p>
            </div>

            <div className="flex gap-2 py-2">
              <p>Address: </p>
              <p className="text-sm">
                {isEdit ? (
                  <input
                    type="text"
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        address: e.target.value,
                      }))
                    }
                    value={profileData.address}
                  />
                ) : (
                  profileData.address
                )}
              </p>
            </div>

            <div className="flex gap-1">
              <span>Active: </span>{" "}
              <span className="cursor-pointer">
                {profileData.active ? (
                  <span
                    onClick={() => {
                      console.log("click recorded");
                      toggleInactive(profileData._id);
                    }}
                  >
                    Yes
                  </span>
                ) : (
                  <span
                    onClick={() => {
                      toggleActive(profileData._id);
                    }}
                  >
                    No
                  </span>
                )}
              </span>
            </div>

            {isEdit ? (
              <button
                onClick={updatePofile}
                className="px-4 py-1 border border-blue-600 rounded-full mt-5 hover:bg-blue-700 hover:text-white transition-all cursor-pointer"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => setIsEdit(true)}
                className="px-4 py-1 border border-blue-600 rounded-full mt-5 hover:bg-blue-700 hover:text-white transition-all cursor-pointer"
              >
                Edit
              </button>
            )}
          </div>
        </div>
      </div>
    )
  );
};

export default DoctorProfile;
