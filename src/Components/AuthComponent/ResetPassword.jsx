// ✅ ResetPassword.jsx

import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { AUTHContextAPI } from "../../Context/AuthContext";

const ResetPassword = () => {
  const {
    setWhichValidation,
    resetEmail,
    setResetEmail,
    setGeneratedOTP, // ✅ Correct setter
  } = useContext(AUTHContextAPI);

  const navigate = useNavigate();

  const otpGenerator = () => String(Math.floor(Math.random() * 8999 + 1000)); // ✅ OTP as string

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!resetEmail) return toast.error("Please enter your email");

    const otp = otpGenerator();
    setGeneratedOTP(otp);
    toast.success(`OTP sent to ${resetEmail}`);
    setWhichValidation("reset_password_validation");
    navigate("/otp_validation");
  };

  return (
    <section className="h-[calc(100vh-70px)] w-full flex justify-center items-center bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <article className="text-white w-[480px] bg-white/10 backdrop-blur-md shadow-lg rounded-2xl p-10">
        <header>
          <h1 className="text-center text-[24px] font-semibold">Reset Password</h1>
        </header>

        <main>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label>Email</label>
              <input
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                className="border-2 text-black w-full py-2 rounded-lg outline-none"
                placeholder="Enter your email"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-2 rounded-xl mt-5 hover:bg-orange-400 transition-all"
            >
              Send OTP
            </button>
          </form>
        </main>
      </article>
    </section>
  );
};

export default ResetPassword;
