import React from "react";
import "./global.css"; // ✅ Global CSS for styling across the app
import { RouterProvider } from "react-router-dom"; // ✅ Provides router functionality to the app
import myRoutes from "./Routes/MyRoutes"; // ✅ All app routes defined in MyRoutes.jsx// ✅ Main navigation bar component

function App() {
  return (
    <>
      {/* ✅ Temporary heading to test app rendering */}
      <h1 className="bg-amber-200">App</h1>

      {/* ✅ Navbar included directly (optional since MainLayouts also includes it) */}
      <Navmaincontainer/>

      {/* 
        ✅ RouterProvider renders all routes defined in MyRoutes.jsx
        - Manages navigation between pages
        - Ensures nested routes are displayed via <Outlet /> in layouts
      */}
      <RouterProvider router={myRoutes} />
    </>
  );
}
export default App; // ✅ Export App component as the root component
