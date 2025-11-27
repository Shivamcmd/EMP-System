import React from 'react'
import {NavLink} from "react-router-dom"


const Logo = () => {
  return (
    <picture>
      <NavLink to={"/"}>
        <img
          src="src\Utilities\favicon.png"
          alt=""
          className="h-[55px] w-[55px]  rounded-full"
        />
      </NavLink>
    </picture>
  );
};

export default Logo;