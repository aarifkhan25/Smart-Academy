import React from "react";
const Testimonial = ({ reviews }) => {
  return (
    <section className="px-5 sm:py-15 sm:px-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-[#5B7FFF] text-center mb-16 leading-tight">
          Our Testimonial <br /> at Smart Academy
        </h2>
        <div className="flex flex-nowrap overflow-x-auto gap-8 pb-10 scrollbar-style scrollbar-hide">
          {reviews?.map((review, index) => (
            <div
              key={index}
              className="min-w-[280px] sm:min-w-[400px] bg-white p-3 sm:p-6 rounded-2xl flex items-center gap-5 border border-gray-100 shadow-sm"
            >
              <div className="flex-shrink-0">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-12 sm:w-15  rounded-full object-cover "
                />
              </div>
              <div className="flex flex-col">
                <h4 className="text-base sm:text-lg font-bold text-[#0091D5] mb-1">
                  {review.name}
                </h4>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                  {review.text}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-nowrap overflow-x-auto gap-8 pb-10 scrollbar-style scrollbar-hide">
          {reviews?.reverse().map((review, index) => (
            <div
              key={index}
              className="min-w-[280px] sm:min-w-[400px] bg-white p-3 sm:p-6 rounded-2xl flex items-center gap-5 border border-gray-100 shadow-sm"
            >
              <div className="flex-shrink-0">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-12 sm:w-15  rounded-full object-cover "
                />
              </div>
              <div className="flex flex-col">
                <h4 className="text-base sm:text-lg font-bold text-[#0091D5] mb-1">
                  {review.name}
                </h4>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                  {review.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
