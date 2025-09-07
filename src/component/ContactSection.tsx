const ContactSection = () => {
  return (
    <section id="contact-us" className="py-8 sm:py-12 lg:py-16 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-400 mb-6 sm:mb-8">CONTACT US</h2>
        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 max-w-2xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Get a Free Quote Today!</h3>
          <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">Contact us for professional cleaning services</p>
          <div className="space-y-3 sm:space-y-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm sm:text-base">Call us now:</p>
              <p className="text-2xl sm:text-3xl font-bold text-blue-500">0423646427</p>
            </div>
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-bold transition-colors w-full">
              BOOK NOW
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ContactSection;