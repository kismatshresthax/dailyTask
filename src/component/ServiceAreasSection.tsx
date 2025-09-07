// components/ServiceAreasSection.js
const ServiceAreasSection = () => {
  const areas = [
    'Sydney CBD', 'North Sydney', 'Eastern Suburbs', 'Inner West',
    'Parramatta', 'Hills District', 'Northern Beaches', 'South Sydney',
    'South West Sydney', 'Western Sydney', 'Blacktown', 'Penrith'
  ];

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-400 mb-2 sm:mb-4">SERVICE AREAS</h2>
          <p className="text-gray-600 text-sm sm:text-base">We proudly serve Sydney and surrounding areas</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-100 rounded-lg p-6 mb-8 flex items-center justify-center">
            <div className="text-center">
              <div className="w-48 h-48 mx-auto bg-gray-300 rounded-full flex items-center justify-center mb-4">
                <span className="text-gray-500">Sydney Map</span>
              </div>
              <p className="text-gray-600">Serving all of Greater Sydney</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {areas.map((area, index) => (
              <div key={index} className="bg-blue-50 rounded-lg p-3 text-center">
                <p className="text-blue-700 font-medium text-sm">{area}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">Not sure if we service your area?</p>
            <button className="bg-pink-500 cursor-pointer hover:bg-pink-600 text-white px-6 py-2 rounded font-semibold transition-colors">
              CONTACT US
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreasSection;