import { GiTeacher } from "react-icons/gi";
import { BsPersonVideo3 } from "react-icons/bs";
import { PiCertificate } from "react-icons/pi";
import { PiListStarFill } from "react-icons/pi";

import Science from '../assets/courses-image/science.png';
import Chief from '../assets/courses-image/chief.png';
import Aerobic from '../assets/courses-image/aerobic.png';
import Music from '../assets/courses-image/music.png';
import languages from '../assets/courses-image/languges.png';
import Craft_Art from '../assets/courses-image/craft&art.png';
import GO_Green from '../assets/courses-image/Go-Green.png';
import Swimming from '../assets/courses-image/swimming.png';

import Jasmin from '../assets/testimonial/jasmin.png';
import Jasmine from '../assets/testimonial/jasmine2.png';
import Jocob from '../assets/testimonial/jocob.png';
import Husna from '../assets/testimonial/husna.png';
import Parkjee from '../assets/testimonial/parkjee.png';

import Article1 from '../assets/artical/1.png';
import Article2 from '../assets/artical/2.png';
import Article3 from '../assets/artical/3.png';
export const data={
    stats : [
    { value: "10+", label: "Years Experience" },
    { value: "29+", label: "Total Course" },
    { value: "50K+", label: "Student Active" },
  ],
   services :[
    {
      title: <span className="font-bold">Teachers <br />Professional</span> ,
      icon: <GiTeacher     />,
      bgColor: "bg-[#0091D5]", 
    },
    {
      title: <span className="font-bold">Online <br />Course</span> ,
      icon: <BsPersonVideo3     />,
      bgColor: "bg-[#FF4A8C]", 
    },
    {
      title: <span className="font-bold">Certificate <br />Course</span> ,
      icon: <PiCertificate     />,
      bgColor: "bg-[#0091D5]", 
    },
    {
      title: <span className="font-bold">Better <br />Value</span> ,
      icon: <PiListStarFill     />,
      bgColor: "bg-[#FF4A8C]", 
    },
  ],
   courses :[
    { title: "Kids Science Course", image: Science},
    { title: "Kids Chef Course", image: Chief },
    { title: "Kids Music Course", image: Music },
    { title: "Kids Swimming Course", image: Swimming },
    { title: "Kids Aerobic Course", image: Aerobic },
    { title: "Kids Languages Course", image: languages },
    { title: "Kids Craft & Art Course", image: Craft_Art },
    { title: "Kids Go Green Course", image: GO_Green },
  ],
    reviews : [
    {
      name: "Park Jee",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. lacus laoreet tristique.",
      image:Parkjee,
    },
    {
      name: "Jasmine Vandervort",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. lacus laoreet tristique.",
      image:Jasmine,
    },
    {
      name: "Husna mawadus",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. lacus laoreet tristique.",
      image:Husna,
    },
      {
      name: "Jasmine ",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. lacus laoreet tristique.",
      image:Jasmin,
    },
    {
      name: "Jacob Kozey",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. lacus laoreet tristique.",
      image:Jocob,
    },
  ], 
  articles : [
    {
      title: <span>The Benefits <br /> of Enrolling Kids <br /> in Online Courses</span> ,
      image: Article1,
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      title: <span>Unlock Your Child's <br /> Potential with Online <br /> Courses for Kids</span> ,
      image: Article2,
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      title: <span>Engage and Inspire <br /> The Power of Online <br /> Courses for Kids</span> ,
      image: Article3,
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    }
  ]
    };

