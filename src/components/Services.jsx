// Services.jsx
import React, { useState } from "react";

const services = [
  "Mobile App Development",
  "Web Design & Development",
  "Software Testing Service",
  "UI/UX Design",
  "Cloud Services",
  
  
];

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <div className="bg-black text-white py-16 text-center">
      <h2 className="text-3xl font-semibold mb-12">
        Services we offer
      </h2>

      {/* Cards */}
      <div className="flex justify-center items-center gap-6 overflow-hidden">
        {services.map((item, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={index}
              className={`w-72 p-6 rounded-xl transition-all duration-300
                ${
                  isActive
                    ? "bg-white text-black border-2 border-pink-500 scale-110"
                    : "bg-gray-200 text-black opacity-70"
                }
              `}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-full border mb-4 flex items-center justify-center
                  ${
                    isActive
                      ? "border-pink-500 text-pink-500"
                      : "border-gray-400"
                  }
                `}
              >
                {isActive ? "💻" : ""}
              </div>

              <h3
                className={`text-lg font-semibold mb-3 ${
                  isActive ? "text-pink-600" : ""
                }`}
              >
                {item}
              </h3>

              <p className="text-sm text-gray-600">
                A Website is an extension of yourself and we can help you to
                express it properly. Your website is your number one marketing
                asset because we live in a digital age.
              </p>
            </div>
          );
        })}
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-8 gap-2">
        {services.map((_, index) => (
          <span
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-3 h-3 rounded-full cursor-pointer
              ${
                index === activeIndex
                  ? "bg-pink-500"
                  : "bg-gray-500"
              }
            `}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Services;