import React from "react";
import Marquee from "react-fast-marquee";

import logo1 from "../../../assets/brands/amazon.png";
import logo2 from "../../../assets/brands/casio.png";
import logo3 from "../../../assets/brands/amazon_vector.png";
import logo4 from "../../../assets/brands/moonstar.png";
import logo5 from "../../../assets/brands/randstad.png";
import logo6 from "../../../assets/brands/star.png";
import logo7 from "../../../assets/brands/start_people.png";

const logos = [
  logo1,
  logo2,
  logo3,
  logo4,
  logo5,
  logo6,
  logo7,
];

const CompunyLogo = () => {
  return (
    <section className="py-16">
      {/* Title */}
      <p className="text-xl md:text-2xl font-semibold text-center mb-10 text-gray-800">
        We've helped thousands of sales teams
      </p>

      {/* Marquee */}
      <Marquee
        speed={60}
        gradient={false}
        pauseOnHover={true}
        direction="left"
      >
        {logos.map((logo, index) => (
          <div key={index} className="mx-20">
            <img
              src={logo}
              alt="company logo"
              className="h-8 md:h-10 object-contain opacity-80 hover:opacity-100 transition"
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
};

export default CompunyLogo;
