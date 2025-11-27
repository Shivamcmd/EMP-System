// ✅ Login.jsx
// Simple login page with styling and routing links
// ✅ Login.jsx
import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { AUTHContextAPI } from "../../Context/AuthContext"; // ✅ import your context

const Login = () => {
  const { allUsers, isAuthUser, setIsAuthUser } = useContext(AUTHContextAPI);
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const { email, password } = loginData;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    // ✅ Backend se login check karne ke bad user details mil jati hain
    const user = allUsers?.find(
      (el) => el.email === email && el.password === password
    );

    if (user) {
       toast.success(`Welcome back, ${user.username || "User"}! 🎉`);
      // ✅ Store complete user details
      setIsAuthUser(user);
      // ✅ Save to localStorage
  window.localStorage.setItem("USERID", user._id);
  window.localStorage.setItem("AUTH_USER", JSON.stringify(user)); // ✅ important
  navigate("/");

    } else {
      toast.error("Invalid credentials, try again 😔");
    }
  } catch (err) {
    toast.error(err?.message);
    console.error("Login error:", err);
  }
};


  return (
    <section className="h-[90vh] w-full flex justify-center items-center bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <article className="w-[480px] bg-white/10 backdrop-blur-md shadow-lg rounded-2xl p-10">
        <header>
          <h1 className="text-center text-3xl font-semibold text-white mb-6">
            Login
          </h1>
        </header>

        <main>
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2">
              <label className="text-white/90 text-lg font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                className="border border-white/70 bg-white/10 text-white p-2 rounded-xl outline-none placeholder:text-white/50"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-white/90 text-lg font-medium">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                className="border border-white/70 bg-white/10 text-white p-2 rounded-xl outline-none placeholder:text-white/50"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-2 rounded-xl mt-5 text-lg hover:bg-orange-400 transition-all"
            >
              Submit
            </button>
          </form>
        </main>

        <footer className="mt-6 flex justify-between text-white/80 text-sm">
          <NavLink to={"/register"} className="hover:text-white underline">
            Don't have an account?
          </NavLink>
          <NavLink
            to={"/forget_password"}
            className="hover:text-white underline"
          >
            Forget password?
          </NavLink>
        </footer>
      </article>
    </section>
  );
};

export default Login;
