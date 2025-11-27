import React from 'react';
import NavMainContainer from '../Components/NavbarComponents/NavMainContainer'; // ✅ Main navbar component
import { Outlet } from 'react-router-dom'; // ✅ Placeholder for nested routes (child routes)
import { Toaster } from 'react-hot-toast'; // ✅ Toast notifications container

const MainLayouts = () => {
  return (
    <section>
      {/* ✅ Toast container for showing notifications anywhere in the app */}
      <Toaster />

      {/* ✅ Main navigation bar that appears on all pages */}
      <NavMainContainer />

      {/* 
        ✅ Outlet renders the child route component.
        Example: 
        - If current route is "/" => renders <Home /> here
        - If route is "/register" => renders <Register /> here
      */}
      <Outlet />
    </section>
  );
};

export default MainLayouts;
