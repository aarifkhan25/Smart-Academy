import React, { lazy,Suspense } from 'react';
import children_image from "../assets/children-image.png"
const About = ({ stats }) => {
    
    return (
        <div>
           <section className=" text-white py-20 px-6 md:px-20 "id="about">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 items-center gap-12 lg:gap-16">
        

        <div className="flex flex-col gap-6">
          <h1 className="text-3xl md:text-5xl text-center lg:text-start font-bold leading-tight text-[#5676ff]">
            Welcome <br className='hidden lg:block' /> to <br className='block lg:hidden' /> Smart <br className='hidden lg:block'  /> Academy
          </h1>
          <p className="text-black text-base text-center sm:text-start md:text-lg leading-relaxed max-w-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Vivamus venenatis dolor
          </p>
        </div>

       
        <div className="flex justify-center items-center">
          
           
            <div className="group w-full h-full bg-[#E91E63] flex items-center justify-center overflow-hidden" style={{ borderTopLeftRadius: '400px', borderTopRightRadius: '400px', borderBottomLeftRadius: '100px', borderBottomRightRadius: '100px' }}>
              
                <img 
                    src={children_image} 
                    alt="Happy children students" 
                    loading={lazy}
                    className="w-[80%] transition-transform duration-300 group-hover:scale-110 flex mt-10 " 
                />
            </div>
          
        </div>

        
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-bold text-center sm:text-start text-[#5676ff]">Our Mission</h2>
            <p className="text-black text-base md:text-lg leading-relaxed max-w-lg">
              Lorem ipsum dolor sit amet, consectetur elit. Etiam condimentum leo sed nisi 
              vehicula, fringilla ante tincidunt. Sed sit amet
            </p>
          </div>
          
       
          <div className="grid grid-cols-3 gap-8 pt-6 border-t border-gray-800">
            {stats?.map((stat, index) => (
              <div key={index} className="flex flex-col items-center gap-1">
                <span className="text-4xl font-extrabold text-[#5676ff] text-center tracking-tight">{stat.value}</span>
                <span className="text-sm font-medium text-black text-center leading-snug">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section> 
        </div>
    );
}

export default About;
