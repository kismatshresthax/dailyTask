
const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative h-[70vh] sm:h-[80vh] lg:h-[90vh] flex items-center justify-center text-white overflow-hidden"
    >
      {/* Background Image (mock random) */}
      <div className="absolute inset-0">
        <img
          src="https://picsum.photos/600/400?random=1"
          alt="Cleaning background"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Floating Bubbles */}
      <div className="absolute top-10 left-5 w-10 h-10 sm:w-16 sm:h-16 bg-white/20 rounded-full animate-bounce"></div>
      <div className="absolute top-1/3 right-8 w-8 h-8 sm:w-12 sm:h-12 bg-white/30 rounded-full animate-pulse"></div>
      <div
        className="absolute bottom-10 left-12 w-6 h-6 sm:w-10 sm:h-10 bg-white/25 rounded-full animate-bounce"
        style={{ animationDelay: "2s" }}
      ></div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6 leading-tight">
          CLEANING SPECIALIST
        </h2>
        <p className="text-sm sm:text-lg lg:text-xl font-light mb-6 sm:mb-8">
          Friendly, experienced cleaners available on your schedule.  
          Just pick a time and we’ll do the rest.
        </p>

        <button className="bg-pink-500 cursor-pointer hover:bg-pink-600 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-bold rounded-lg transition-all transform hover:scale-105 shadow-lg">
          BOOK CLEANING
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
