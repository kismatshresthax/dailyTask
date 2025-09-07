const services = [
  {
    title: "Carpet Steam Cleaning",
    images: [
      "https://picsum.photos/400/250?random=11",
      "https://picsum.photos/400/250?random=12",
      "https://picsum.photos/400/250?random=13",
    ],
  },
  {
    title: "Upholstery Steam Cleaning",
    images: [
      "https://picsum.photos/400/250?random=21",
      "https://picsum.photos/400/250?random=22",
      "https://picsum.photos/400/250?random=23",
    ],
  },
  {
    title: "Tile & Grout Cleaning",
    images: [
      "https://picsum.photos/400/250?random=31",
      "https://picsum.photos/400/250?random=32",
      "https://picsum.photos/400/250?random=33",
    ],
  },
  {
    title: "Window Cleaning",
    images: [
      "https://picsum.photos/400/250?random=41",
      "https://picsum.photos/400/250?random=42",
      "https://picsum.photos/400/250?random=43",
    ],
  },
  {
    title: "End of Lease Cleaning",
    images: [
      "https://picsum.photos/400/250?random=51",
      "https://picsum.photos/400/250?random=52",
      "https://picsum.photos/400/250?random=53",
    ],
  },
];

const Services = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-4">
        Our Services
      </h2>
      <p className="text-center text-gray-600 mb-10">
        We offer a wide range of professional cleaning services
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-b from-blue-100 to-blue-200 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-transform transform hover:-translate-y-2"
          >
            <h3 className="text-xl font-semibold text-center mb-4 text-gray-800">
              {service.title}
            </h3>

            {/* Image Grid */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {service.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={service.title}
                  className="w-full h-28 object-cover rounded-lg cursor-pointer hover:scale-110 transition-transform duration-300"
                  onClick={() => window.open(img, "_blank")}
                />
              ))}
            </div>

            <div className="text-center">
              <button className="bg-pink-600 cursor-pointer text-white px-5 py-2 rounded-lg shadow hover:bg-pink-700 transition">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
