import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("");
  const [gender, setGender] = useState("");
  const [fee, setFee] = useState("");
  const [about, setAbout] = useState("");
  const [speciality, setSpeciality] = useState("");
  const [university, setUniversity] = useState("");
  const [address, setAddress] = useState("");

  const { backendUrl, token } = useContext(AdminContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!docImg) {
        toast.error("Image not selected");
        return;
      }

      const formData = new FormData();

      formData.append("image", docImg);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("experience", experience);
      formData.append("fee", fee);
      formData.append("about", about);
      formData.append("gender", gender);
      formData.append("speciality", speciality);
      formData.append("university", university);
      formData.append("address", address);
      formData.append("password", password);

      // Log formData

      formData.forEach((value, key) => {
        console.log(`${key} : ${value}`);
      });

      const response = await axios.post(
        `${backendUrl}/api/admin/add-doctor`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log(response.data);

      if (response.data.status === "success") {
        toast.success(`Complete, ${response.data.message}`);
        setDocImg(false);
        setName("");
        setEmail("");
        setPassword("");
        setFee("");
        setAbout("");
        setAddress("");
        setExperience("");
        setGender("");
        setSpeciality("");
        setUniversity("");
      } else {
        toast.error(`Failed to add doctor, ${response.data.message}`);
      }
    } catch (error) {
      console.log(error.response?.data?.message);
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="m-5 w-full">
        <p className="mb-3 text-lg font-medium">Add Doctor</p>
        <div className="bg-white px-8 py-8 rounded w-full max-w-4xl overflow-y-scroll">
          <div className="flex items-center gap-4 mb-8 text-gray-600 ">
            <label htmlFor="doc-img">
              <img
                className="bg-gray-100 w-16 rounded-full cursor-pointer"
                src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
                alt=""
              />
            </label>
            <input
              onChange={(e) => setDocImg(e.target.files[0])}
              type="file"
              id="doc-img"
              hidden
            />
            <p>
              Upload Doctor's <br /> Picture
            </p>
          </div>
          <div className="flex flex-col lg:flex-row items-start gap-10 text-gray-700">
            <div className="w-full lg:flex-1 flex flex-col gap-4 ">
              <div className="flex-1 flex flex-col gap-1">
                <p>Doctor's Name</p>
                <input
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  className="border rounded px-3 py-2"
                  type="text"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <p>Doctor's Email</p>
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  className="border rounded px-3 py-2"
                  type="email"
                  placeholder="sample@email.com"
                  required
                />
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <p>Doctor's Password</p>
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  className="border rounded px-3 py-2"
                  type="password"
                  placeholder="password"
                  required
                />
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <p>Gender</p>
                <select
                  onChange={(e) => setGender(e.target.value)}
                  value={gender}
                  className="border rounded px-3 py-2"
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <p>Fee</p>
                <input
                  onChange={(e) => setFee(e.target.value)}
                  value={fee}
                  className="border rounded px-3 py-2"
                  type="text"
                  placeholder="fee"
                  required
                />
              </div>
            </div>
            <div className="w-full lg:flex-1 flex flex-col gap-4 ">
              <div className="flex-1 flex flex-col gap-1">
                <p>Speciality</p>
                <select
                  onChange={(e) => setSpeciality(e.target.value)}
                  value={speciality}
                  className="border rounded px-3 py-2"
                >
                  <option value="Select Speciality">Select Speciality</option>
                  <option value="General Medicine">General Medicine</option>
                  <option value="Gynecologist">Gynecologist</option>
                  <option value="Dermatologist">Dermatologist</option>
                  <option value="Pediatrician">Pediatrician</option>
                  <option value="Neurologist">Neurologist</option>
                  <option value="Gastroenterologist">Gastroenterologist</option>
                </select>
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <p>Experience</p>
                <select
                  onChange={(e) => setExperience(e.target.value)}
                  value={experience}
                  className="border rounded px-3 py-2"
                >
                  <option value="Select Experience">Select Experience</option>
                  <option value="1 Year">1 Year</option>
                  <option value="2 Year">2 Year</option>
                  <option value="3 Year">3 Year</option>
                  <option value="4 Year">4 Year</option>
                  <option value="5 Year">5 Year</option>
                  <option value="6 Year">6 Year</option>
                  <option value="7 Year">7 Year</option>
                  <option value="8 Year">8 Year</option>
                  <option value="9 Year">9 Year</option>
                  <option value="10 Year">10 Year</option>
                </select>
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <p>University</p>
                <input
                  onChange={(e) => setUniversity(e.target.value)}
                  value={university}
                  className="border rounded px-3 py-2"
                  type="text"
                  name=""
                  id=""
                  placeholder="OAU"
                  required
                />
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <p>Address</p>
                <input
                  onChange={(e) => setAddress(e.target.value)}
                  value={address}
                  className="border rounded px-3 py-2"
                  type="text"
                  required
                />
              </div>
            </div>
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <p className="mt-4 mb-2 ">About Doctor</p>
            <textarea
              onChange={(e) => setAbout(e.target.value)}
              value={about}
              className="w-full px-4 py-2 border rounded"
              placeholder="Info about the doctor"
              rows={5}
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 px-10 py-3 mt-4 text-white rounded-full cursor-pointer hover:scale-105 transition-all"
          >
            Add Doctor
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddDoctor;
