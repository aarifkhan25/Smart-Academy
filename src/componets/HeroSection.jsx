import React from "react";
import HeroImage from "../assets/Hero-image.png";
const HeroSection = () => {
  return (
    <div>
      <div
        className="absolute h-screen inset-0 bg-cover bg-center bg-no-repeat "
        style={{
          backgroundImage: `url(${HeroImage})`,

          backgroundColor: "rgba(0, 0, 0, 0.65)",
          backgroundBlendMode: "multiply",
        }}
      />

      <div className="relative z-10 flex flex-col min-h-screen">
        <main className=" flex items-center px-5 sm:px-20 py-30 ">
          <div className="max-w-4xl w-full gap-10 md:gap-2  grid justify-between items-center sm:items-start">
            <h1 className="text-4xl text-center sm:text-start  sm:text-7xl font-extrabold leading-tight mb-8">
              Achieve your future
              <br />
              With Smart
              <br />
              Academy
            </h1>

            <p className="text-base md:text-lg text-neutral-200 leading-relaxed mb-12 max-w-3xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. In
              tristique sem ut lacinia pellentesque. Donec in nulla faucibus,
              tincidunt velit vel, ultricies dolor.
            </p>

            <button className="bg-[#FF4A8C] hover:bg-[#d13971] sm:w-50 cursor-pointer text-white font-semibold text-lg px-8 py-3 rounded-full hover:bg-opacity-90 transition duration-150 shadow-lg">
              Explore Course
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default HeroSection;
