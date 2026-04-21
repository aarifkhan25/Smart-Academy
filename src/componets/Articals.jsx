import React from 'react';

const Articals = ({articles}) => {
  
    return (
        <section className=" py-10 px-6 sm:px-10 lg:px-20 ">
      <div className="max-w-7xl mx-auto">
        
        
        <h2 className="text-3xl md:text-5xl font-bold text-[#5B7FFF] text-center mb-20">
          Articles And Insight
        </h2>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {articles?.map((article, index) => (
            <div key={index} className="bg-white rounded-[40px] overflow-hidden flex flex-col items-center p-0 text-center hover:shadow-lg">
              
            
              <div className="w-full h-64 sm:h-55 lg:h-64 overflow-hidden rounded-b-[40px]">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full sm:h-[80%] lg:h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Content Area */}
              <div className="p-8 sm:-mt-8 mt-0 lg:mt-0 sm:p-3 lg:p-8 flex flex-col items-center gap-5 sm:gap-2 lg:gap-5">
                <h3 className="text-[#0091D5] text-xl sm:text-sm lg:text-xl  font-bold leading-tight min-h-[60px] sm:min-h-[30px] lg:min-h-[60px] ">
                  {article.title}
                </h3>
                
                <p className="text-black text-sm sm:text-xs lg:text-sm leading-relaxed max-w-[220px]">
                  {article.desc}
                </p>

            
                <button className="mt-4 bg-[#FF4A8C] hover:bg-[#d13971] cursor-pointer text-white font-semibold px-10 py-3 sm:px-5 lg:px-10 lg:py-3  rounded-full hover:bg-opacity-90 transition-all">
                  Read More
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
    );
}

export default Articals;
