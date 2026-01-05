import React from "react";
import bannerImg from "../../../assets/Layer_1.png";
import bgImg from "../../../assets/be-a-merchant-bg.png";

const MerchantBanner = () => {
  return (
    <section data-aos="flip-left" className="px-4 py-5">
      <div
        style={{
          backgroundImage: `url(${bgImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        className="
          max-w-6xl mx-auto
          min-h-96
          rounded-3xl
          bg-[#063a3f]
          px-10 py-10 md:px-10 md:py-12
          flex flex-col md:flex-row
          items-center justify-between
          gap-10
        "
      >
        <div className="text-white max-w-xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Merchant and Customer Satisfaction <br />
            is Our First Priority
          </h2>

          <p className="text-sm text-gray-200 mb-6">
            We offer the lowest delivery charge with the highest value along
            with 100% safety of your product.
          </p>

          <div className="flex gap-4">
            <button className="btn bg-lime-300 text-black rounded-full">
              Become a Merchant
            </button>

            <button className="btn btn-outline border-lime-300 text-lime-300 rounded-full">
              Earn with ZapShift Courier
            </button>
          </div>
        </div>

        <img src={bannerImg} className="w-64 md:w-80" />
      </div>
    </section>
  );
};

export default MerchantBanner;
