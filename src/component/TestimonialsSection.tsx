// components/TestimonialsSection.js
import { useState } from 'react';

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'Sydney',
      content: '4Eva Kleen did an amazing job on our end of lease clean. The real estate agent was impressed and we got our full bond back. Highly recommend!',
      rating: 5
    },
    {
      id: 2,
      name: 'Michael Chen',
      location: 'Parramatta',
      content: 'The tile and grout cleaning service transformed our bathroom. It looks brand new again. Professional and efficient service.',
      rating: 5
    },
    {
      id: 3,
      name: 'Lisa Williams',
      location: 'North Shore',
      content: 'I\'ve used 4Eva Kleen for both carpet cleaning and window cleaning. Both times the service was exceptional and the results were fantastic.',
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-400 mb-2 sm:mb-4">WHAT OUR CLIENTS SAY</h2>
          <p className="text-gray-600 text-sm sm:text-base">Hear from our satisfied customers across Sydney</p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
            <div className="flex justify-center mb-4">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">★</span>
              ))}
            </div>
            <p className="text-gray-700 italic text-center mb-6">"{testimonials[activeIndex].content}"</p>
            <div className="text-center">
              <p className="font-bold text-gray-800">{testimonials[activeIndex].name}</p>
              <p className="text-sm text-gray-600">{testimonials[activeIndex].location}</p>
            </div>
          </div>

          <button 
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 cursor-pointer transform -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-md hover:bg-gray-100"
            aria-label="Previous testimonial"
          >
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button 
            onClick={nextTestimonial}
            className="absolute right-0 cursor-pointer top-1/2 transform -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-md hover:bg-gray-100"
            aria-label="Next testimonial"
          >
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3  cursor-pointer rounded-full ${index === activeIndex ? 'bg-blue-500' : 'bg-gray-300'}`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;