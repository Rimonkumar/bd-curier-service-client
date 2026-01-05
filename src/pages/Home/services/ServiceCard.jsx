import React from "react";

const ServiceCard = ({ title, desc, icon: Icon }) => {
  return (
    <div
      className="
        card bg-white text-gray-800
        rounded-2xl p-6 text-center shadow-lg
        transition-all duration-300 cursor-pointer
        hover:bg-lime-300 hover:text-gray-900
        hover:scale-105 hover:shadow-2xl
      "
    >
      {/* Icon */}
      <div className="flex justify-center mb-4">
        <div
          className="
            w-14 h-14 rounded-full bg-slate-100
            flex items-center justify-center
            transition-all duration-300
          "
        >
          <Icon className="text-2xl text-teal-600" />
        </div>
      </div>

      <h3 className="font-bold text-lg mb-3">
        {title}
      </h3>

      <p className="text-sm leading-relaxed">
        {desc}
      </p>
    </div>
  );
};

export default ServiceCard;
