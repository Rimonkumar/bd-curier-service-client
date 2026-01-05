import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import CustomerCard from './CustomerCard';

const data = [
    {
        id: 1,
        name: "Awlad Hossin",
        role: "Senior Product Designer",
        text: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
        image: "https://i.pravatar.cc/150?u=1"
    },
    {
        id: 2,
        name: "Sofia Rodriguez",
        role: "Yoga Instructor",
        text: "As an instructor, I'm picky about alignment. This tool is a perfect supplement for my students to use at home.",
        image: "https://i.pravatar.cc/150?u=4"
    },
    {
        id: 3,
        name: "Rasel Ahmed",
        role: "CTO",
        text: "Using this corrector has made a huge difference! My posture feels stronger than ever before. Highly recommended.",
        image: "https://i.pravatar.cc/150?u=2"
    }
];

// FIX: Duplicate data if list is short to satisfy "Loop" mode requirements
const testimonials = data.length < 6 ? [...data, ...data, ...data] : data;

const Customer = () => {
    return (
        <section className="bg-[#f3f7f6] py-20 overflow-hidden">
            <div className="max-w-4xl mx-auto text-center mb-12 px-4">
                <img src="https://cdn-icons-png.flaticon.com/512/3209/3209109.png" alt="icon" className="w-16 mx-auto mb-4 opacity-30" />
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#003d3d] mb-4">What our customers are sayings</h2>
                <p className="text-gray-500">Enhance posture, mobility, and well-being effortlessly with Posture Pro.</p>
            </div>

            <div className="relative max-w-6xl mx-auto">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    centeredSlides={true}
                    loop={true}
                    spaceBetween={20}
                    slidesPerView={1.5} // Shows parts of side cards
                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                    navigation={{
                        nextEl: '.custom-next',
                        prevEl: '.custom-prev',
                    }}
                    pagination={{
                        el: '.custom-dots',
                        clickable: true,
                    }}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 }, // Shows 3 cards on desktop
                    }}
                    className="!pb-16 !px-4"
                >
                    {testimonials.map((item, index) => (
                        <SwiperSlide key={index}>
                            {({ isActive }) => (
                                <div className={`transition-all duration-500 transform ${isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-40'}`}>
                                    <CustomerCard testimonial={item} />
                                </div>
                            )}
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Navigation Buttons and Dots */}
                <div className="flex flex-col items-center gap-6 mt-4">
                    <div className="flex items-center gap-6">
                        <button className="custom-prev w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 bg-white hover:bg-gray-50 shadow-sm transition-all text-xl">
                            ←
                        </button>

                        <div className="custom-dots !w-auto flex gap-2"></div>

                        <button className="custom-next w-12 h-12 flex items-center justify-center rounded-full bg-[#c5e65d] hover:bg-[#b3d44d] shadow-sm transition-all text-xl">
                            →
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Customer;