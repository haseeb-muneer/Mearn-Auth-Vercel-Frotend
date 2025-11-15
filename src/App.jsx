import React from "react";
import { Route, Routes } from "react-router-dom";
import Login from "../pages/Login";
import Emailverify from "../pages/Emailverify";
import Resetpass from "../pages/Resetpass";
import Home from "../pages/Home";
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify-email" element={<Emailverify />} />
        <Route path="/reset-pass" element={<Resetpass />} />
      </Routes>
    </div>
  );
};

export default App;
