// ✅ main.jsx
// Entry point of React app: wraps the app in AuthContextProvider and RouterProvider

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { RouterProvider } from "react-router-dom";
import myRoutes from "./Routes/MyRoutes";
import "./global.css";
import AuthContext from "./Context/AuthContext"; // Named import

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Wrap entire app with AuthContextProvider to give global OTP/user state */}
    <AuthContext>
      {/* RouterProvider handles all app routes defined in MyRoutes */}
      <RouterProvider router={myRoutes}>
        <App />
      </RouterProvider>
    </AuthContext>
  </React.StrictMode>
);

