// ✅ Register.jsx
import axios from "axios";
import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AUTHContextAPI } from "../../Context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const {
    setGeneratedOTP,
    setUserEnterOtp,
    setPreRegisterUserData,
    allUsers,
    setWhichValidation,
  } = useContext(AUTHContextAPI);

  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const { username, email, password, confirmPassword } = userData;

  // ✅ Generate OTP
  const generateOtp = () => Math.floor(1000 + Math.random() * 9000).toString();

  // ✅ Input Handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  // ✅ Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Please match the password");
      return;
    }

    try {
      // 🔍 Step 1: Frontend check
      const userExists = allUsers?.find((u) => u.email === email);
      if (userExists) {
        toast.error("User already exists ⚠️ Please login.");
        return;
      }

      // 🔍 Step 2: Backend recheck (in case allUsers not updated)
      const res = await axios.get(`http://localhost:5000/users?email=${email}`);
      if (res.data.length > 0) {
        toast.error("User already exists ⚠️ Please login.");
        return;
      }

      // ✅ Step 3: Generate OTP and set data
      const genOtp = generateOtp();
      setGeneratedOTP(genOtp);
      setUserEnterOtp("");

      const payload = {
        username,
        email,
        password,
        emp_id: Date.now().toString(),
        isAuthenticated: false,
        userImage:
          "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg",
        address: {
          street: "",
          landmark: "",
          area: "",
          city: "",
          state: "",
          country: "",
          pincode: "",
        },
        dob: "",
        mobile: "",
        gender: "",
      };

      setPreRegisterUserData(payload);
      setWhichValidation("registerValidation");

      toast.success(`OTP sent to ${email}`);
      console.log("✅ Generated OTP:", genOtp);

      navigate("/otp_validation");
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while checking user.");
    }
  };

  return (
    <section className="h-[90vh] w-full flex justify-center items-center bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <article className="w-[500px] h-[610px] bg-white/10 backdrop-blur-md shadow-lg rounded-2xl p-7">
        <header>
          <h1 className="text-center text-3xl font-semibold text-white mb-6">
            Register
          </h1>
        </header>

        <main>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {["username", "email", "password", "confirmPassword"].map((field) => (
              <div className="flex flex-col gap-2" key={field}>
                <label className="text-white/90 text-lg font-medium">
                  {field === "confirmPassword"
                    ? "Confirm Password"
                    : field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
                <input
                  type={field.includes("password") ? "password" : "text"}
                  name={field}
                  value={userData[field]}
                  onChange={handleInputChange}
                  placeholder={`Enter ${field}`}
                  className="border border-white/70 bg-white/10 text-white p-2 rounded-xl outline-none placeholder:text-white/50"
                  required
                />
              </div>
            ))}

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-2 rounded-xl mt-5 text-lg hover:bg-orange-400 transition-all"
            >
              Submit
            </button>
          </form>
        </main>

        <footer className="mt-6 text-white/80 text-sm text-center cursor-pointer">
          <p>
            Already have an account?{" "}
            <span
              className="underline hover:text-white"
              onClick={() => navigate("/login")}
            >
              Login
            </span>
          </p>
        </footer>
      </article>
    </section>
  );
};

export default Register;
