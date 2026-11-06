import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { IoMenu } from "react-icons/io5";
import ProtectedMobileSideBar from "./ProtectedMobileSideBar";

function ProtectedMobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const profileImage = localStorage.getItem("profile_image_url");

  return (
    <>
      <ProtectedMobileSideBar open={isOpen} />

      <div className="fixed flex shadow-md justify-between items-center py-3 z-30 px-5 top-0 bg-white dark:bg-[#1a3564] w-full lg:hidden">

        <div className="text-2xl" onClick={() => setIsOpen(!isOpen)}>
          <IoMenu className="dark:text-gray-300 cursor-pointer" />
        </div>

        <div>
          <h1>
            <a href="#" className="galada-regular font-extrabold italic text-black">
              <span className="text-xl text-red-700">প্র</span>
              <span className="text-blue-700 text-lg">স্তুতি </span>
              <span className="text-lg text-red-500">ম</span>
              <span className="text-sm dark:text-gray-300">ঞ্চ</span>
            </a>
          </h1>
        </div>

        <div>
          <NavLink to="/User/Profile">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover border-2 border-blue-600"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center text-white">
                U
              </div>
            )}
          </NavLink>
        </div>

      </div>
    </>
  );
}

export default ProtectedMobileNav;