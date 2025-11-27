import React, { useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { AUTHContextAPI } from "../../Context/AuthContext";
import ProfileImageUploader from "./ProfileImageUploader";

const AuthMenu = () => {
  const { isAuthUser, handleLogout } = useContext(AUTHContextAPI);
  const [localId, setLocalId] = useState(null);

  useEffect(() => {
    setLocalId(localStorage.getItem("USERID"));
  }, []);

  return (
    <ul className="flex gap-2 items-center">
      {isAuthUser || localId ? (
        <>
          <li className="flex items-center gap-2">
            <ProfileImageUploader />
            <div className="font-medium text-green-800 mt-1">
              Hi,&nbsp;
              {isAuthUser?.username
                ? isAuthUser.username.split(" ")[0]
                : "User"}
            </div>
          </li>

          <li>
            <NavLink onClick={handleLogout}>Logout</NavLink>
          </li>
        </>
      ) : (
        <>
          <li>
            <NavLink to="/login">Login</NavLink>
          </li>
          /
          <li>
            <NavLink to="/register">Register</NavLink>
          </li>
        </>
      )}
    </ul>
  );
};

export default AuthMenu;
