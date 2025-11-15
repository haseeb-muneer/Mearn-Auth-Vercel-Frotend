import React from "react";
import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import axios from "axios";
export const AppContext = createContext();
export const AppContextProvider = (props) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [isLoggedin, setIsLoggedin] = useState(false);
  const [UserData, setUserData] = useState(false);
  axios.defaults.withCredentials = true;
  const getAuthState = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/auth/authentication");

      if (data.success) {
        setIsLoggedin(true);
        getUserData();
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  const getUserData = async () => {
    const { data } = await axios.get(backendUrl + "/api/user/data");
    if (data.success) {
      setUserData(data.userData);
    } else {
      toast.error(data.msg);
    }
  };

  useEffect(() => {
    getAuthState();
  }, []);

  const value = {
    isLoggedin,
    setIsLoggedin,
    UserData,
    setUserData,
    backendUrl,
    getUserData,
    getAuthState,
  };
  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};
