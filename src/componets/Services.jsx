import React from "react";

const Services = ({ services }) => {
  return (
    <section className=" py-10 px-20">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl font-bold text-[#5B7FFF] mb-20 max-w-2xl mx-auto leading-tight">
          Smart Academy offers Services like
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-15 mb-16 ">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-white rounded-xl p-6 hover:shadow-md"
            >
              <div
                className={`${service.bgColor}  p-3 rounded-xl mb-6 shadow-sm`}
              >
                <span className="text-3xl text-white">{service.icon}</span>
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-4 whitespace-pre-line">
                {service.title}
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed max-w-[200px]">
                Lorem ipsum dolor <br /> sit amet,
                <br /> consectetur <br />
                adipiscing elit.
              </p>
            </div>
          ))}
        </div>

        <button className="bg-[#FF4A8C] hover:bg-[#d13971] cursor-pointer text-white font-semibold px-10 py-3 rounded-full hover:bg-opacity-90 transition-all shadow-md">
          Read More
        </button>
      </div>
    </section>
  );
};

export default Services;
