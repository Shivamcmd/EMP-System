import React from 'react';
import { IoMdSearch } from "react-icons/io";

const SearchBar = () => {
  return (
    <div className="h-[45px] w-[30%]  rounded-full relative">
      <input
        type="text"
        className=" text-[black] border-2 border-[#eee] h-[100%] w-[100%] rounded-full px-[20px] py-[7px] outline-none"
        placeholder="Search here ...."
      />
      <span className="absolute right-[30px] top-[8px] text-[30px] text-[#aba6a6]">
        <IoMdSearch />
      </span>
    </div>
  );
};

export default SearchBar;

