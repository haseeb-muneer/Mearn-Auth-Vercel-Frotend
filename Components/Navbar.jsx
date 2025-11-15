import React, { useContext } from "react";
import { assets } from "../src/assets/assets";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../Context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";
const Navbar = () => {
  const Navigate = useNavigate();
  const { UserData, setUserData, isLoggedin, setIsLoggedin, backendUrl } =
    useContext(AppContext);
  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(backendUrl + "/api/auth/logout");
      if (data.success) {
        setIsLoggedin(false);
        setUserData(false);
        Navigate("/");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  const verifyEmail = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(
        backendUrl + "/api/auth/verify-otp-send"
      );

      if (data.success) {
        Navigate("/verify-email");
        toast.success(data.msg);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="w-full flex justify-between items-center p-4 sm:p-6 sm:px-24  absolute top-0">
      <img src={assets.logo} alt="image not found" className="w-28 sm:w-32" />
      {UserData ? (
        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-black text-white relative group">
          {UserData.name[0].toUpperCase()}
          <div className="absolute top-0 right-0 hidden group-hover:block z-10 text-black pt-10 rounded">
            <ul className="m-0 p-2 bg-gray-100 text-sm list-none">
              {!UserData.isVerified && (
                <li
                  onClick={() => verifyEmail()}
                  className="py-1 px-2 hover:bg-gray-200 cursor-pointer"
                >
                  Verify email
                </li>
              )}
              <li
                onClick={() => logout()}
                className="py-1 px-2 hover:bg-gray-200 text-sm cursor-pointer pr-10"
              >
                Logout
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <button
          className="flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100 transition-all"
          onClick={() => Navigate("/login")}
        >
          Login <img src={assets.arrow_icon} alt="image not found" />
        </button>
      )}
    </div>
  );
};

export default Navbar;
