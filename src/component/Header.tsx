const Header = () => {
  return (
    <header className="bg-white shadow-sm py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* Logo */}
        <div className="flex items-center">
          <div className="relative">
            {/* Decorative bubbles around logo */}
            <div className="absolute -top-2 -left-2 w-4 h-4 sm:w-6 sm:h-6 bg-blue-200 rounded-full opacity-70"></div>
            <div className="absolute -top-1 right-6 sm:right-8 w-3 h-3 sm:w-4 sm:h-4 bg-blue-300 rounded-full opacity-60"></div>
            <div className="absolute bottom-0 right-2 w-4 h-4 sm:w-5 sm:h-5 bg-blue-200 rounded-full opacity-50"></div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-pink-500 italic cursor-pointer">4Eva Kleen</h1>
          </div>
        </div>

        {/* Contact Info */}
        <div className="text-center sm:text-right">
          <p className="text-gray-600 text-sm">Call Now:</p>
          <p className="text-blue-500 text-lg sm:text-xl font-bold">0423646427</p>
        </div>
      </div>
    </header>
  );
};
export default Header;
