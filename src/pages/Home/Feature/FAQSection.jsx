import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

const faqs = [
  {
    question: "How does this posture corrector work?",
    answer:
      "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
  },
  {
    question: "Is it suitable for all ages and body types?",
    answer:
      "Yes, it is designed to be adjustable and comfortable for different body types and suitable for most age groups.",
  },
  {
    question: "Does it really help with back pain and posture improvement?",
    answer:
      "Regular use can help reduce back pain caused by poor posture and improve overall posture over time.",
  },
  {
    question: "Does it have smart features like vibration alerts?",
    answer:
      "Some models include smart vibration alerts that notify you when your posture needs correction.",
  },
  {
    question: "How will I be notified when the product is back in stock?",
    answer:
      "You will receive an email or SMS notification once the product becomes available again.",
  },
];

const FAQSection = () => {
  return (
    <section className="bg-base-100 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-neutral mb-3">
          Frequently Asked Question (FAQ)
        </h2>

        <p className="text-sm text-gray-600 mb-10 max-w-2xl mx-auto">
          Enhance posture, mobility, and well-being effortlessly with Posture
          Pro. Achieve proper alignment, reduce pain, and strengthen your body
          with ease.
        </p>

        {/* FAQ Accordion */}
        <div className="space-y-4 text-left">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="collapse collapse-arrow bg-white rounded-xl border border-base-300"
            >
              <input
                type="radio"
                name="faq-accordion"
                defaultChecked={index === 0}
              />

              <div className="collapse-title text-sm md:text-base font-semibold text-neutral">
                {item.question}
              </div>

              <div className="collapse-content text-sm text-gray-600 leading-relaxed">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="mt-10 flex gap-2 justify-center">
          <button className="flex items-center gap-3 bg-lime-300 hover:bg-lime-400 text-black font-medium px-6 py-2 rounded-full transition">
            See More FAQ’s
           
          </button>
           <span className="bg-black text-white p-3  rounded-full">
              <FiArrowUpRight size={16} />
            </span>
          
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
