import React from "react";

import pic1 from "../../../assets/banner/Illustration.png";
import pic2 from "../../../assets/banner/Group 4.png";
import pic3 from "../../../assets/banner/Group 4.png";

const features = [
  {
    title: "Live Parcel Tracking",
    desc:
      "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
    img: pic1,
  },
  {
    title: "100% Safe Delivery",
    desc:
      "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
    img: pic2,
  },
  {
    title: "24/7 Call Center Support",
    desc:
      "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
    img: pic3,
  },
];

const FeatureSection = () => {
  return (
    <section className=" py-16 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {features.map((item, index) => (
          <div
            key={index}
            className="
              bg-white rounded-2xl p-6 md:p-10
              flex flex-col md:flex-row items-center gap-6
              shadow-sm
            "
          >
            {/* Left Image */}
            <div className="flex-shrink-0">
              <img
                src={item.img}
                alt={item.title}
                className="w-32 md:w-40"
              />
            </div>

            {/* Dotted Divider */}
            <div className="hidden md:block h-24 border-l-2 border-dashed border-teal-400"></div>

            {/* Text Content */}
            <div>
              <h3 className="text-lg md:text-xl font-semibold text-teal-700 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed max-w-xl">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;
