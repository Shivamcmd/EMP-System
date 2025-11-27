
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const NewPassword = () => {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { email } = location.state || {};

  const handleReset = async () => {
    if (!password || !confirm) return toast.error("All fields required");
    if (password !== confirm) return toast.error("Passwords do not match");

    try {
      const { data: users } = await axios.get(`http://localhost:5000/users?email=${email}`);
      if (!users.length) return toast.error("User not found");
      await axios.patch(`http://localhost:5000/users/${users[0].id}`, { password });
      toast.success("Password updated successfully!");
      navigate("/login");
    } catch {
      toast.error("Something went wrong!");
    }
  };

  return (
    <section className="h-[calc(100vh-70px)] w-full flex justify-center items-center bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <article className="w-[480px] bg-white/10 backdrop-blur-md shadow-lg rounded-2xl p-10 text-white">
        <h2 className="text-3xl font-semibold text-center mb-6n justify-center align-center  ">Set New Password</h2>
        <div className="flex flex-col gap-4">
          <input
            type="password"
            placeholder="Enter new password"
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded-lg text-white outline-none "
          />
          <input
            type="password"
            placeholder="Confirm new password"
            onChange={(e) => setConfirm(e.target.value)}
            className="p-3 rounded-lg text-black outline-none"
          />
          <button onClick={handleReset} className="bg-orange-500 py-2 rounded-xl hover:bg-orange-400 transition-all">
            Update Password
          </button>
        </div>
      </article>
    </section>
  );
};

export default NewPassword;
