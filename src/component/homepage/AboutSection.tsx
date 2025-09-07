const AboutSection = () => {
  return (
    <section
      id="about-us"
      className="py-12 sm:py-16 lg:py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-500 tracking-tight">
            ABOUT 4EVA KLEEN
          </h2>
        </div>
        
        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16">
          
          {/* Left: Text Content */}
          <div className="text-gray-700 space-y-4 sm:space-y-6 text-base sm:text-lg leading-relaxed">
            <p>
              4EVA KLEEN has been excelling at cleaning services providing Carpet steam cleaning, Upholstery steam cleaning, Tile & Grout cleaning, Windows cleaning and End of lease cleaning.
            </p>
            
            <p>
              Because 4EVA KLEEN is a family run business, We take your needs very seriously. We feel our Company's reputation is at stake on each and every job! If something is not to your 100% satisfaction, we will return to the property and make good.
            </p>
            
            <p>
              That is our guarantee.
            </p>
            
            <p>
              We value and respect our clients ensuring quality, maintaining your trust and providing consistent reliability.
            </p>
            
            <p>
              4 EVA KLEEN is thorough!
            </p>
            
            <div>
              <button className="mt-4 cursor-pointer bg-pink-500 hover:bg-pink-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold transition-colors shadow-md">
                READ MORE
              </button>
            </div>
          </div>
          
          {/* Right: Muck Image */}
          <div className="w-full">
            <div className="bg-gray-100 rounded-xl p-6 sm:p-10 flex justify-center items-center shadow-sm">
              <div className="w-full max-w-sm mx-auto">
                <img
                  src="https://picsum.photos/500/350?random=1"
                  alt="Professional Team"
                  className="w-full h-56 sm:h-64 object-cover rounded-lg shadow-md"
                />
                <p className="text-gray-500 text-center text-sm sm:text-base mt-3">
                  Professional Team Photo
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
