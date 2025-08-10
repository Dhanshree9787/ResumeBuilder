import React from "react";
import { Route, Routes } from "react-router-dom";
import UserProvider from "./context/UserContext";
import LandingPg from "./pages/landingPg";
import Dashboard from "./pages/Dashboard";
import EditResume from "./components/EditResume";
import { Toaster } from "react-hot-toast";
const App = () => {
  return (
    <UserProvider>
      <Routes>
        <Route path="/" element={<LandingPg/>} />
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/resume/:resumeId" element={<EditResume/>}/>
      </Routes>

      <Toaster toastOptions={{
        className: "",
        style: {
          fontSize: "13px"
        }
      }}>

      </Toaster>
    </UserProvider>
  );
};

export default App;
