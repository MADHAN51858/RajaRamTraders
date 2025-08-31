import React from "react";
import fssai from "../assets/FSSAI.png";
import dev from "../assets/DEV.jpg";
import apeda from "../assets/APEDA.webp";
import Import from "../assets/Import.png";
import india from "../assets/India.webp";
import halal from "../assets/Halal-logo.jpg";


const CertificationSection = () => {
  return (
    <section className="py-16 ">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-serif text-gray-800 mb-4">
            Where Trust Meets
          </h2>
          <h3 className="text-4xl md:text-6xl font-serif text-green-600 font-medium">
            Certification
          </h3>
          <div className="w-20 h-1 bg-green-600 mx-auto mt-6"></div>
        </div>

        {/* Certification Logos */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
          {/* FSSAI Logo */}
          <div className="flex flex-col items-center">
           <img  src={fssai} className="w-42 h-32" alt="" />
          </div>

          <div className="flex flex-col items-center">
           <img  src={dev} className="w-22 h-28" alt="" />
          </div>

          <div className="flex flex-col items-center">
           <img  src={apeda} className="w-32 h-22" alt="" />
          </div>

          <div className="flex flex-col items-center">
           <img  src={Import} className="w-32 h-28" alt="" />
          </div>

          <div className="flex flex-col items-center">
           <img  src={india} className="w-22 h-22" alt="" />
          </div>

          <div className="flex flex-col items-center">
           <img  src={halal} className="w-28 h-22" alt="" />
          </div>

          </div>
      </div>
    </section>
  );
};

export default CertificationSection;