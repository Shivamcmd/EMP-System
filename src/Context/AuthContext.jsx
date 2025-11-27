// ✅ AuthContext.jsx
import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AUTHContextAPI = createContext(null);

const AuthContext = ({ children }) => {
  const [preRegisterUserData, setPreRegisterUserData] = useState({});
  const [generatedOTP, setGeneratedOTP] = useState("");
  const [whichValidation, setWhichValidation] = useState("");
  const [allUsers, setAllUsers] = useState([]);
  const [userEnterOtp, setUserEnterOtp] = useState("");

  // ✅ Authentication state
  const [isAuthUser, setIsAuthUser] = useState(
    JSON.parse(localStorage.getItem("AUTH_USER")) || null
  );

  // ✅ Profile image (saved permanently)
  const [profileImage, setProfileImage] = useState(
    localStorage.getItem("PROFILE_IMAGE") ||
      "https://cdn-icons-png.flaticon.com/512/149/149071.png"
  );

  // ✅ Save profile image whenever updated
  useEffect(() => {
    localStorage.setItem("PROFILE_IMAGE", profileImage);
  }, [profileImage]);

  // ✅ Sync AUTH_USER to localStorage
  useEffect(() => {
    if (isAuthUser) {
      localStorage.setItem("AUTH_USER", JSON.stringify(isAuthUser));
    }
  }, [isAuthUser]);

  // ✅ Fetch all users from backend
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/users");
        setAllUsers(res.data);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    fetchUsers();
  }, []);

 // ✅ LOGOUT (safe & working)
const handleLogout = () => {
  // remove only user info, image ko mat chhedo
  localStorage.removeItem("USERID");
  localStorage.removeItem("AUTH_USER");
  setIsAuthUser(null);

  // ✅ force redirect to home
  setTimeout(() => {
    window.location.href = "/";
  }, 300);
};


  const contextValue = {
    preRegisterUserData,
    setPreRegisterUserData,
    generatedOTP,
    setGeneratedOTP,
    whichValidation,
    setWhichValidation,
    userEnterOtp,
    setUserEnterOtp,
    allUsers,
    setAllUsers,
    isAuthUser,
    setIsAuthUser,
    profileImage,
    setProfileImage,
    handleLogout,
  };

  return (
    <AUTHContextAPI.Provider value={contextValue}>
      {children}
    </AUTHContextAPI.Provider>
  );
};

export default AuthContext;
