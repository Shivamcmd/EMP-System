import React from "react"; 
import { createBrowserRouter } from "react-router-dom"; // ✅ Used to create routes in React Router v6+
import MainLayouts from "../Layouts/MainLayouts"; // ✅ Main layout wrapper with navbar and Outlet
import Home from "../Pages/Home"; // ✅ Home page component
import ContactUs from "../Pages/ContactUs"; // ✅ Contact page component
import Services from "../Pages/Services"; // ✅ Services page component
import Register from "../Components/AuthComponent/Register"; // ✅ Register page
import Login from "../Components/AuthComponent/Login"; // ✅ Login page
import ResetPassword from "../Components/AuthComponent/ResetPassword"; // ✅ Reset password page
import NewPassword from "../Components/AuthComponent/NewPassword";

import PublicRoutes from "./PublicRoutes";
import AllUsers from "../Components/AdminComponents/AllUsers";
import OTPValidation from "../Components/AuthComponent/OTPvalidation";

// ✅ Define all app routes
const myRoutes = createBrowserRouter([
  {
    path: "/", // Base route
    element: <MainLayouts />, // ✅ Wraps all child routes with navbar + toaster + layout
    children: [
      { 
        index: true, 
        element: <Home /> // ✅ Default route for "/" renders Home page inside <Outlet /> 
      },
      { 
        path: "/contact", 
        element: <ContactUs /> // ✅ Contact page
      },
      { 
        path: "/services", 
        element: <Services /> // ✅ Services page
      },
      { 
        path: "/register", 
        element: (
          <PublicRoutes>
            <Register/>
          </PublicRoutes>
        ) // ✅ Register page
      },
      { 
        path: "/login", 
        element:
                <PublicRoutes>
                  <Login/>
                </PublicRoutes>// ✅ Login page
      },
      { 
        path: "/forget_password", 
        element: <ResetPassword /> // ✅ Reset password page
      },
      { 
        path: "/otp_validation", 
        element: <OTPValidation/> // ✅ OTP validation page
      },
       { 
        path: "/resetPassword", 
        element: <ResetPassword/>// ✅ OTP validation page
      },
      { 
        path: "/new-password", 
        element: <NewPassword/>// ✅ OTP validation page
      },
       {
        path: "/admin",
        element: <AllUsers />,
      },
    ],
  },
]);

export default myRoutes; // ✅ Export router to be used in main.jsx
