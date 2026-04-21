import React from "react";

const Register = () => {
  return (
    <section className="bg-[#FF4A8C] py-24 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-white text-3Sxl md:text-6xl font-bold leading-tight mb-16 max-w-5xl mx-auto">
          Ignite Your Child's Potential Take <br className="hidden md:block" />
          the Leap with an Online Course
        </h2>

        <form className="flex flex-col md:flex-row items-center justify-center gap-6">
          <div className="relative w-full max-w-lg">
            <input
              type="email"
              placeholder="Your email addres..."
              required
              className="w-full bg-white text-gray-800 px-8 py-5 rounded-full text-lg focus:outline-none shadow-sm placeholder:text-gray-400"
            />
          </div>

          <button
            type="submit"
            className="bg-[#0091D5] text-white font-bold text-lg px-12 py-5 rounded-full cursor-pointer hover:bg-[#007bb6] transition-all shadow-lg w-full md:w-auto"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Register;
