import React from "react";

import { lazy, Suspense } from "react";

function Courses({ courses }) {
  return (
    <section className=" text-white py-10 px-6 sm:px-20">
      <div className="max-w-7xl mx-auto" id="courses">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#5B7FFF] leading-tight">
            Our Featured Course <br /> at Smart Academy
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {courses?.map((course, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="overflow-hidden rounded-3xl aspect-square mb-4">
                <img
                  src={course?.image}
                  alt={course?.title}
                  loading={lazy}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <h3 className="text-lg font-medium text-[#2c9edd] text-center sm:text-left">
                {course.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Courses;
