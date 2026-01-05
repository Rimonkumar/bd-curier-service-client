import React from 'react';

const CustomerCard = ({ testimonial }) => {
    return (
        <div className="bg-white rounded-[40px] p-10 shadow-lg border border-gray-50 flex flex-col h-full min-h-[350px]">
            {/* Quote Icon */}
            <div className="mb-4">
                <span className="text-[#a8dad3] text-7xl font-serif leading-[0]">“</span>
            </div>

            {/* Testimonial Text */}
            <p className="text-[#4a5568] text-lg flex-grow leading-relaxed font-medium">
                {testimonial.text}
            </p>

            {/* Divider Line */}
            <div className="w-full border-t border-dashed border-gray-200 my-8"></div>

            {/* User Info */}
            <div className="flex items-center gap-4">
                <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div className="text-left">
                    <h4 className="font-bold text-[#003d3d] text-xl">{testimonial.name}</h4>
                    <p className="text-gray-400 font-medium text-sm">{testimonial.role}</p>
                </div>
            </div>
        </div>
    );
};

export default CustomerCard;