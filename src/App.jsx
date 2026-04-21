import { useState, useEffect } from "react";
import "./index.css";
import Header from "./componets/Header";
import HeroSection from "./componets/HeroSection.jsx";
import About from "./componets/About.jsx";
import Services from "./componets/Services.jsx";
import Courses from "./componets/Courses.jsx";
import Testimonial from "./componets/Testimonial.jsx";
import Articals from "./componets/Articals.jsx";
import Register from "./componets/Register.jsx";
import Footer from "./componets/Footer.jsx";

import { data } from "./Data/SmartAcademy.jsx";
function App() {
  const { stats, services, courses, reviews, articles } = data;

  return (
    <>
      <div className="h-screen w-full relative font-sans antialiased text-white ">
        <Header></Header>
        <HeroSection></HeroSection>
        <About stats={stats}></About>
        <Services services={services}></Services>
        <Courses courses={courses}></Courses>
        <Testimonial reviews={reviews}></Testimonial>
        <Articals articles={articles}></Articals>
        <Register></Register>
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;
