import React from "react";

import { FaBehance } from "react-icons/fa";
import { FaDribbble } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
const Footer = () => {
  return (
    <footer className="bg-[#0091D5] text-white py-20 px-6 sm:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
       
        <div className="flex flex-col gap-8">
          <h2 className="text-4xl font-bold">Smart  Academy</h2>
          <p className="text-white/90 leading-relaxed max-w-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
            venenatis dolor vel lacus laoreet tristique. Nunc bibendum justo
          </p>

          
          <div className="flex items-center gap-6 pt-4">
            <a href="#" className="hover:text-pink-200 transition-colors">
              <FaBehance size={28} />
            </a>
            <a href="#" className="hover:text-pink-200 transition-colors">
              <FaDribbble size={28} />
            </a>
            <a href="#" className="hover:text-pink-200 transition-colors">
              <FaFacebookSquare size={28} />
            </a>
            <a href="#" className="hover:text-pink-200 transition-colors">
              <RiInstagramFill size={28} />
            </a>
          </div>
        </div>

      
        <div className="flex flex-col gap-8">
          <h3 className="text-2xl font-semibold">Quick Links</h3>
          <ul className="flex flex-col gap-6 text-lg">
            <li>
              <a href="#" className="hover:underline underline-offset-4">
                Course
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline underline-offset-4">
                Our Service
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline underline-offset-4">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline underline-offset-4">
                Blog
              </a>
            </li>
          </ul>
        </div>

   
        <div className="flex flex-col gap-8">
          <h3 className="text-2xl font-semibold">Course</h3>
          <ul className="flex flex-col gap-6 text-lg">
            <li>
              <a href="#" className="hover:underline underline-offset-4">
                Music Course
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline underline-offset-4">
                Art And Craft Course
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline underline-offset-4">
                Aerobic Course
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline underline-offset-4">
                Science Course
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
