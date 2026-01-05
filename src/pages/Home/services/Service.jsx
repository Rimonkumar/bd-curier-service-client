import React from "react";
import ServiceCard from "./ServiceCard";

// Icons
import {
  FaShippingFast,
  FaMapMarkedAlt,
  FaWarehouse,
  FaMoneyBillWave,
  FaBuilding,
  FaUndoAlt,
} from "react-icons/fa";

const Service = () => {
  const services = [
    {
      title: "Express & Standard Delivery",
      desc:
        "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna and Rajshahi. Express delivery available in Dhaka within 4–6 hours.",
      icon: FaShippingFast,
    },
    {
      title: "Nationwide Delivery",
      desc:
        "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
      icon: FaMapMarkedAlt,
    },
    {
      title: "Fulfillment Solution",
      desc:
        "We offer customized services including inventory management, online order processing, packaging, and after-sales support.",
      icon: FaWarehouse,
    },
    {
      title: "Cash on Home Delivery",
      desc:
        "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
      icon: FaMoneyBillWave,
    },
    {
      title: "Corporate Service / Contract in Logistics",
      desc:
        "Customized corporate services including warehouse and inventory management support.",
      icon: FaBuilding,
    },
    {
      title: "Parcel Return",
      desc:
        "Through our reverse logistics facility, customers can return or exchange products easily.",
      icon: FaUndoAlt,
    },
  ];

  return (
    <section className="bg-[#063a3f] py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
          Our Services
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-12 text-sm">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, index) => (
            <ServiceCard
              key={index}
              title={item.title}
              desc={item.desc}
              icon={item.icon}
              highlight={item.highlight}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
