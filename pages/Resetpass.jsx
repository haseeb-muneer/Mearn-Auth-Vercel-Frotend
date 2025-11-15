import React, { useContext, useRef, useState } from "react";
import { toast } from "react-toastify";
import { assets } from "../src/assets/assets";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../Context/AppContext";
const Resetpass = () => {
  const Navigate = useNavigate();
  axios.defaults.withCredentials = true;
  const { backendUrl } = useContext(AppContext);
  const inputRefs = useRef([]);
  const [email, setEmail] = useState("");
  const [newpassword, setNewpassword] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpSubmitted, setotpSubmitted] = useState(false);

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
  // form submit handlers
  const handleEmail = async (e) => {
    try {
      e.preventDefault();

      const { data } = await axios.post(
        backendUrl + "/api/auth/reset-otp-send",
        { email }
      );
      console.log(data);
      if (data.success) {
        toast.success("Otp is sent to Email");
        setEmailSent(true);
      } else {
        toast.error(data.msg);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  const handleOtp = (e) => {
    e.preventDefault();
    const otpArray = inputRefs.current.map((e) => e.value);
    setOtp(otpArray.join(""));
    setotpSubmitted(true);
  };
  const handlePass = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        backendUrl + "/api/auth/reset-otp-verify",
        { email, otp, newpassword }
      );
      if (data.success) {
        toast.success(data.msg);
        Navigate("/login");
      } else {
        toast.error(data.msg);
      }
    } catch (error) {
      toast.error(error.msg);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen  bg-gradient-to-br from-blue-200 to-purple-400">
      <img
        src={assets.logo}
        alt="img not found"
        className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer "
        onClick={() => Navigate("/")}
      />
      {!emailSent && (
        <form
          onSubmit={(e) => handleEmail(e)}
          className="bg-slate-900 p-8 rounded-lg shadow-lg w-96  text-sm"
        >
          <h1 className="text-white font-semibold text-2xl text-center mb-4">
            Reset Password
          </h1>
          <p className="text-center mb-6 text-indigo-300">
            Enter the registered Email address.
          </p>
          <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]">
            <img
              src={assets.mail_icon}
              alt="image not found"
              className="w-3 h-3"
            />
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              required
              placeholder="Email"
              className="bg-transparent focus:outline-none text-white"
            />
          </div>
          <button
            className="w-full py-2.5 rounded-full bg-gradient-to-r 
          from-indigo-500 to-indigo-900 text-white font-medium cursor-pointer"
          >
            Submit
          </button>
        </form>
      )}
      {emailSent && !otpSubmitted && (
        <form
          onSubmit={(e) => handleOtp(e)}
          className="bg-slate-900 p-8 rounded-lg shadow-lg w-96  text-sm"
        >
          <h1 className="text-white font-semibold text-2xl text-center mb-4">
            Reset Password Otp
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
            // onClick={(e) => HandleVerify(e)}
            className="w-full py-2.5 rounded-full bg-gradient-to-r 
          from-indigo-500 to-indigo-900 text-white font-medium cursor-pointer"
          >
            Submit
          </button>
        </form>
      )}
      {emailSent && otpSubmitted && (
        <form
          onSubmit={(e) => handlePass(e)}
          className="bg-slate-900 p-8 rounded-lg shadow-lg w-96  text-sm"
        >
          <h1 className="text-white font-semibold text-2xl text-center mb-4">
            New Password
          </h1>
          <p className="text-center mb-6 text-indigo-300">
            Enter the new password below.
          </p>
          <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]">
            <img
              src={assets.lock_icon}
              alt="image not found"
              className="w-3 h-3"
            />
            <input
              onChange={(e) => setNewpassword(e.target.value)}
              value={newpassword}
              type="text"
              required
              placeholder="New Password"
              className="bg-transparent focus:outline-none text-white"
            />
          </div>
          <button
            className="w-full py-2.5 rounded-full bg-gradient-to-r 
          from-indigo-500 to-indigo-900 text-white font-medium cursor-pointer"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default Resetpass;
