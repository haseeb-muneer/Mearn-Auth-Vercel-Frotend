import React, { useContext, useEffect, useRef } from "react";
import { assets } from "../src/assets/assets";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { AppContext } from "../Context/AppContext";
const Emailverify = () => {
  const Navigate = useNavigate();
  const { backendUrl, getUserData, UserData, isLoggedin } =
    useContext(AppContext);
  const inputRefs = useRef([]);
  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };
  const handlekeydown = (e, index) => {
    if (e.key === "Backspace" && e.target.value === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };
  const handlepaste = (e) => {
    const past = e.clipboardData.getData("text");
    const pastArray = past.split("");
    pastArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  };
  const HandleVerify = async (e) => {
    try {
      e.preventDefault();
      axios.defaults.withCredentials = true;
      const postArray = inputRefs.current.map((e) => e.value);
      const otp = postArray.join("");
      const { data } = await axios.post(backendUrl + "/api/auth/verify-email", {
        otp,
      });
      console.log(data);
      if (data.success) {
        Navigate("/");
        getUserData();
        toast.success(data.msg);
      } else {
        toast.error(data.msg);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  useEffect(() => {
    isLoggedin && UserData && UserData.isVerified && Navigate("/");
  }, [UserData, isLoggedin]);
  return (
    <div className="flex items-center justify-center min-h-screen  bg-gradient-to-br from-blue-200 to-purple-400">
      <img
        src={assets.logo}
        alt="img not found"
        className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer "
        onClick={() => Navigate("/")}
      />
      <form className="bg-slate-900 p-8 rounded-lg shadow-lg w-96  text-sm">
        <h1 className="text-white font-semibold text-2xl text-center mb-4">
          Email Verify Otp
        </h1>
        <p className="text-center mb-6 text-indigo-300">
          Enter the 6-digit code sent to you email id.
        </p>
        <div className="flex justify-between mb-8" onPaste={handlepaste}>
          {Array(6)
            .fill(0)
            .map((_, index) => (
              <input
                className="w-12 h-12 text-white text-xl text-center rounded-md bg-[#333A5C]"
                type="text"
                maxLength="1"
                required
                key={index}
                ref={(e) => (inputRefs.current[index] = e)}
                onInput={(e) => handleInput(e, index)}
                onKeyDown={(e) => handlekeydown(e, index)}
              />
            ))}
        </div>
        <button
          onClick={(e) => HandleVerify(e)}
          className="w-full py-2.5 rounded-full bg-gradient-to-r 
          from-indigo-500 to-indigo-900 text-white font-medium cursor-pointer"
        >
          Verify Email
        </button>
      </form>
    </div>
  );
};

export default Emailverify;
