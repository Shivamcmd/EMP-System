import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AUTHContextAPI } from "../../Context/AuthContext";

const NavMenu = () => {
  let { isAuthUser } = useContext(AUTHContextAPI);
  return (
    <ul className="flex gap-4 text-#667eea ">
      <li>
        <NavLink to={"/"}>Home</NavLink>
      </li>
      <li>
        <NavLink to={"/contact"}>ContactUs</NavLink>
      </li>
      <li>
        <NavLink to={"/services"}>Services</NavLink>
      </li>

      {isAuthUser?.role == "admin" && (
        <li>
          <NavLink to={"/admin"} className={"font-bold"}>
            Admin
          </NavLink>
        </li>
      )}
    </ul>
  );
};

export default NavMenu;

