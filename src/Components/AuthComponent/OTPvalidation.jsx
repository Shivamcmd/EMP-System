// ✅ OTPValidation.jsx
import React, { useContext, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { AUTHContextAPI } from "../../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const OTPValidation = () => {
  const navigate = useNavigate();
  const [timer, setTimer] = useState(60);

  const {
    generatedOTP,
    preRegisterUserData,
    setPreRegisterUserData,
    whichValidation,
    resetEmail,
  } = useContext(AUTHContextAPI);

  const [otpData, setOtpData] = useState({ box1: "", box2: "", box3: "", box4: "" });
  const { box1, box2, box3, box4 } = otpData;

  const box1Ref = useRef();
  const box2Ref = useRef();
  const box3Ref = useRef();
  const box4Ref = useRef();

  // 🕒 Timer logic
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // 🧩 Input handling
  const handleOtpChange = (e, nextRef) => {
    const value = e.target.value;
    const name = e.target.name;

    if (/^[0-9]$/.test(value)) {
      setOtpData({ ...otpData, [name]: value });
      if (nextRef) nextRef.current.focus();
    }
  };

  const handleBackspace = (e, prevRef) => {
    if (e.key === "Backspace" && e.target.value === "" && prevRef) {
      prevRef.current.focus();
    }
  };

  // 🧠 Debug Logs
  console.log("User OTP:", `${box1}${box2}${box3}${box4}`);
  console.log("Correct OTP from context:", generatedOTP);
  console.log("Validation type:", whichValidation);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalOtp = `${box1}${box2}${box3}${box4}`;

    if (finalOtp !== generatedOTP) {
      toast.error("Incorrect OTP ❌");
      return;
    }

    // ✅ OTP Matched
    toast.success("OTP verified successfully!");

    try {
      if (whichValidation === "registerValidation") {
        await axios.post("http://localhost:5000/users", preRegisterUserData);
        toast.success("Registration successful 🎉");
        navigate("/login");
      } else if (whichValidation === "reset_password_validation") {
        navigate("/new-password", { state: { email: resetEmail } });
      } else {
        toast.error("Unknown validation flow ⚠️");
      }
    } catch (err) {
      toast.error("Something went wrong during submission");
    }
  };

  return (
    <section className="h-[calc(100vh-70px)] w-full flex justify-center items-center bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <article className="w-[480px] bg-white/10 backdrop-blur-md shadow-lg rounded-2xl p-10 text-white">
        <h1 className="text-3xl font-semibold text-center mb-6">OTP Validation</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-6">
          <div className="flex justify-evenly">
            <input
              type="tel"
              maxLength={1}
              name="box1"
              ref={box1Ref}
              value={box1}
              onChange={(e) => handleOtpChange(e, box2Ref)}
              className="h-[55px] w-[60px] rounded-lg border text-center text-4xl text-black outline-none"
            />
            <input
              type="tel"
              maxLength={1}
              name="box2"
              ref={box2Ref}
              value={box2}
              onChange={(e) => handleOtpChange(e, box3Ref)}
              onKeyDown={(e) => handleBackspace(e, box1Ref)}
              className="h-[55px] w-[60px] rounded-lg border text-center text-4xl text-black outline-none"
            />
            <input
              type="tel"
              maxLength={1}
              name="box3"
              ref={box3Ref}
              value={box3}
              onChange={(e) => handleOtpChange(e, box4Ref)}
              onKeyDown={(e) => handleBackspace(e, box2Ref)}
              className="h-[55px] w-[60px] rounded-lg border text-center text-4xl text-black outline-none"
            />
            <input
              type="tel"
              maxLength={1}
              name="box4"
              ref={box4Ref}
              value={box4}
              onChange={(e) => handleOtpChange(e, null)}
              onKeyDown={(e) => handleBackspace(e, box3Ref)}
              className="h-[55px] w-[60px] rounded-lg border text-center text-4xl text-black outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 py-2 rounded-xl mt-5 hover:bg-orange-400 transition-all"
          >
            Verify
          </button>
        </form>

        <footer className="mt-4 text-center">
          <p>
            Resend OTP in{" "}
            <span className="text-black bg-white px-2 rounded font-bold">
              {timer}s
            </span>
          </p>
        </footer>
      </article>
    </section>
  );
};

export default OTPValidation;
