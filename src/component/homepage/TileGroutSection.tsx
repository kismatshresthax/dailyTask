
const TileGroutSection = () => {
  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb + Heading */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-block mb-2 sm:mb-4">
            <span className="text-gray-500 text-xs sm:text-sm">Home</span>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-500 text-xs sm:text-sm">Our Services</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-400">
            TILE &amp; GROUT CLEANING
          </h2>
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row gap-8 sm:gap-12">
          {/* Left Text Section */}
          <div className="lg:w-2/3">
            <p className="text-gray-700 mb-3 sm:mb-4 text-sm sm:text-base">
              We use our high-pressure, high heat and vacuum recovery tile &amp;
              grout cleaning system. The high pressure rinse system together
              with industry-grade professional tile cleaning detergents ensures
              that your floors are brought back to their original condition.
            </p>

            <div className="space-y-2 sm:space-y-4 text-gray-700 text-sm sm:text-base">
              <p>
                <strong>How we do it:</strong>
              </p>
              <p>
                <em>Firstly we apply a specially formulated cleaning agent.</em>
              </p>
              <p>
                <em>
                  Secondly, we power scrub the surfaces to agitate the grout and
                  tile surface.
                </em>
              </p>
              <p>
                <em>
                  Thirdly, we power rinse and extract with high pressure heated
                  water.
                </em>
              </p>
              <p>
                <em>
                  The result — the floor is not only clean, it is dry and ready
                  to walk on.
                </em>
              </p>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="lg:w-1/3">
            <div className="bg-gradient-to-b from-blue-300 to-blue-400 rounded-lg p-3 sm:p-4 shadow-lg">
              <div className="bg-white p-3 sm:p-4 rounded mb-3 sm:mb-4 shadow">
                <h3 className="text-lg sm:text-xl lg:text-2xl text-pink-500 italic font-bold text-center">
                  4Eva Kleen
                </h3>
              </div>
              <h4 className="text-base sm:text-lg lg:text-xl font-bold text-center text-white mb-3 sm:mb-4">
                Tile &amp; Grout Cleaning
              </h4>

              {/* Images Grid */}
              <div className="grid grid-cols-3 gap-2">
                <img
                  src="https://picsum.photos/600/400?random=1"
                  alt="Tile cleaning before"
                  className="rounded h-20 sm:h-24 w-full object-cover shadow-md"
                />
                <img
                  src="https://picsum.photos/600/400?random=2"
                  alt="Tile cleaning process"
                  className="rounded h-20 sm:h-24 w-full object-cover shadow-md"
                />
                <img
                  src="https://picsum.photos/600/400?random=3"
                  alt="Tile cleaning after"
                  className="rounded h-20 sm:h-24 w-full object-cover shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TileGroutSection;
