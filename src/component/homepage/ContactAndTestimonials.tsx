import { Phone, Mail, MapPin, Star } from "lucide-react";
import { useState, useEffect } from "react";

const contacts = [
  { icon: <Phone className="w-8 h-8 sm:w-10 sm:h-10" />, title: "Call Us", detail: "0423646427" },
  { icon: <Mail className="w-8 h-8 sm:w-10 sm:h-10" />, title: "Email Us", detail: "4evakleen@gmail.com" },
  { icon: <MapPin className="w-8 h-8 sm:w-10 sm:h-10" />, title: "Find Us", detail: "Perth WA" },
];

const testimonials = [
  { text: "Efficient & effective, the carpets look so clean and smell so fresh.", author: "Julianne Armer" },
  { text: "Wes came out the same day and cleaned my rug as good as new.", author: "Kathryn Old" },
  { text: "I have given 5 star rating as they are always so quick and do an amazing job for an amazing price.", author: "Meghan Hayden" },
  { text: "Professional, quick service and my carpets look brand new again.", author: "David Thompson" },
];

export default function ContactAndTestimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);

  // Update slidesToShow based on screen width
  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 640) setSlidesToShow(1);
      else if (window.innerWidth < 1024) setSlidesToShow(2);
      else setSlidesToShow(3);
    };
    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  // Auto-play slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  return (
    <div className="w-full">
      {/* Contact Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-8 sm:mb-12 text-center">
            CONTACT US
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {contacts.map((item, idx) => (
              <div key={idx} className="group hover:scale-105 transition-transform duration-300 ease-out">
                <div className="flex flex-col items-center justify-center bg-gradient-to-br from-purple-700 via-purple-600 to-purple-500 text-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 h-full min-h-[180px]">
                  <div className="group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                  <h3 className="mt-4 text-lg sm:text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm sm:text-base opacity-90 text-center break-all">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-blue-600 to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-xl"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full blur-xl"></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-8 sm:mb-12 text-center">
            WHAT OUR CUSTOMERS SAY
          </h2>

          <div className="relative max-w-7xl mx-auto">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${(currentSlide * 100) / slidesToShow}%)`,
                  width: `${(testimonials.length * 100) / slidesToShow}%`,
                }}
              >
                {testimonials.map((testimonial, idx) => (
                  <div
                    key={idx}
                    className={`px-2 sm:px-3`}
                    style={{ width: `${100 / testimonials.length}%` }}
                  >
                    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 h-full flex flex-col justify-between min-h-[200px]">
                      <div>
                        <p className="text-gray-700 italic leading-relaxed text-sm sm:text-base mb-4">
                          "{testimonial.text}"
                        </p>
                        <div className="flex justify-center mb-4">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="font-semibold text-gray-900 text-center text-sm sm:text-base">
                        - {testimonial.author}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/20 hover:bg-white/30 text-white p-2 sm:p-3 rounded-full backdrop-blur-sm transition-all duration-300 z-10"
              aria-label="Previous testimonials"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/20 hover:bg-white/30 text-white p-2 sm:p-3 rounded-full backdrop-blur-sm transition-all duration-300 z-10"
              aria-label="Next testimonials"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="text-center mt-8 sm:mt-12">
            <button className="group bg-gradient-to-r from-pink-600 to-pink-700 hover:from-pink-700 hover:to-pink-800 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm sm:text-base font-semibold">
              WRITE A REVIEW
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
