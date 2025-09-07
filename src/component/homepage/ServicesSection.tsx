// components/ServicesSection.js
import { Sparkles, Home, Layers, Sofa, Hammer, WindArrowDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ServicesSection = () => {
  const navigate = useNavigate()
  const services = [
    {
      title: "Carpet Steam Cleaning",
      description:
        "Professional carpet cleaning using high-grade equipment and eco-friendly solutions to restore your carpets to their original condition.",
      icon: <Home className="w-8 h-8 text-pink-500" />,
    },
    {
      title: "Upholstery Steam Cleaning",
      description:
        "Specialized upholstery cleaning services to refresh and sanitize your furniture, extending its life and maintaining its appearance.",
      icon: <Sofa className="w-8 h-8 text-pink-500" />,
    },
    {
      title: "Tile & Grout Cleaning",
      description:
        "Deep cleaning for tiles and grout using specialized equipment to remove dirt, stains, and bacteria from porous surfaces.",
      icon: <Layers className="w-8 h-8 text-pink-500" />,
    },
    {
      title: "Window Cleaning",
      description:
        "Crystal clear window cleaning services for both interior and exterior windows, including frames and tracks.",
      icon: <WindArrowDown className="w-8 h-8 text-pink-500" />,
    },
    {
      title: "End of Lease Cleaning",
      description:
        "Comprehensive cleaning service designed to help you get your full bond back when moving out of a rental property.",
      icon: <Sparkles className="w-8 h-8 text-pink-500" />,
    },
    {
      title: "Post Construction Cleaning",
      description:
        "Thorough cleaning after construction or renovation projects to remove dust, debris, and construction residues.",
      icon: <Hammer className="w-8 h-8 text-pink-500" />,
    },
  ];

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-500 mb-4">
            OUR SERVICES
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            We provide top-quality cleaning solutions tailored to your needs.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
            >
              <div className="bg-gradient-to-r from-blue-400 to-blue-500 p-6 flex flex-col items-center text-center relative">
                <div className="bg-white rounded-full p-4 mb-4 shadow-md group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-white">
                  {service.title}
                </h4>
              </div>
              <div className="p-6 flex flex-col justify-between text-center">
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {service.description}
                </p>
                <button onClick={()=>navigate('/about')} className="mt-6 cursor-pointer inline-block bg-pink-500 text-white text-sm font-semibold px-5 py-2 rounded-lg shadow hover:bg-pink-600 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
