import React from "react";

const Header = () => {
  return (
    <div>
      <nav className="absolute inset-x-0 top-0 z-20 w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-20 py-8 flex items-center justify-between">
        <div className="hidden sm:flex items-center gap-8 font-medium ">
          <a href="#" className="hover:opacity-80 cursor-pointer hover:underline">
            Home
          </a>
          <a href="#about" className="hover:opacity-80 cursor-pointer hover:underline">
            About
          </a>
          <a href="#courses" className="hover:opacity-80 cursor-pointer hover:underline">
            Course
          </a>
        </div>

        <div className="flex items-center ">
          <span className="text-xl font-bold tracking-tight">
            Smart Academy
          </span>
        </div>
        <div>
          <a href="#courses" className="bg-[#FF4A8C] hover:bg-[#d13971] cursor-pointer text-white font-semibold text-sm px-6 py-2.5 rounded-full  transition duration-150">
            Explore Course
          </a>
        </div>
      </nav>
    </div>
  );
};

export default Header;
