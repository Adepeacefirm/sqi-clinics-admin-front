import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import { toast } from "react-toastify";
import { DoctorContext } from "../context/DoctorContext";

const Login = () => {
  const [state, setState] = useState("Admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setToken, backendUrl } = useContext(AdminContext);
  const { setDToken } = useContext(DoctorContext);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (state === "Admin") {
        const response = await axios.post(`${backendUrl}/api/admin/login`, {
          email,
          password,
        });

        const { status, message, token } = response.data;

        if (status === "success") {
          setToken(token);
          localStorage.setItem("token", token);
          console.log("The token is ", token);
          toast.success("Login successful");
        } else {
          console.log("Error", response.data);
          toast.error("Invalid cridentials");
        }
      } else {
        const response = await axios.post(`${backendUrl}/api/v1/auth/d-login`, {
          email,
          password,
        });

        const { status, message, dToken } = response.data;

        if (response.data.status === "success") {
          setDToken(dToken);
          localStorage.setItem("dToken", dToken);
          console.log("The dToken is ", dToken);
          toast.success("Login successful");
        } else {
          console.log("Error", response.data);
          toast.error("Invalid cridentials");
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="min-h-[80vh] flex items-center">
        <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-gray-600 text-sm shadow-lg">
          <p className="text-2xl font-semibold m-auto ">
            <span className="text-blue-600">{state}</span> Login
          </p>
          <div className="w-full">
            <p>Email</p>
            <input
              className="border border-blue-300 rounded w-full p-2 mt-1 "
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              value={email}
              type="email"
              required
            />
          </div>
          <div className="w-full">
            <p>Password</p>
            <input
              className="border border-blue-300 rounded w-full p-2 mt-1 "
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              value={password}
              type="password"
              required
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white w-full py-2 rounded-md text-base cursor-pointer"
          >
            Login
          </button>

          {state === "Admin" ? (
            <p>
              Doctor Login?{" "}
              <span
                className="text-blue-600 underline cursor-pointer"
                onClick={() => {
                  setState("Doctor");
                }}
              >
                Click here
              </span>{" "}
            </p>
          ) : (
            <p>
              Admin Login?{" "}
              <span
                className="text-blue-600 underline cursor-pointer"
                onClick={() => {
                  setState("Admin");
                }}
              >
                Click here
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;
