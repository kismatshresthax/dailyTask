const Footer = () => {
  return (
       <footer className="bg-gray-800 text-white py-12 mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white font-semibold mb-4">About Us</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Eva's K Kleen provides premium cleaning services with a focus on quality and customer satisfaction. We offer professional cleaning solutions for homes and offices with attention to detail.
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Contact Us</h3>
              <ul className="text-gray-300 text-sm space-y-2">
                <li>Perth, WA</li>
                <li>Australia</li>
                <li>Phone: 9425846427</li>
                <li>Email: info@evakleen.com</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Opening Hours</h3>
              <ul className="text-gray-300 text-sm space-y-2">
                <li>Mon - Fri: 8:00 AM - 6:00 PM</li>
                <li>Saturday: 9:00 AM - 4:00 PM</li>
                <li>Sunday: Closed</li>
              </ul>
              <div className="mt-4">
                <h4 className="text-white font-semibold mb-2">Follow us on Social Media</h4>
                <div className="flex space-x-3">
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-500">
                    <span className="text-xs">f</span>
                  </div>
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-500">
                    <span className="text-xs">t</span>
                  </div>
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-500">
                    <span className="text-xs">i</span>
                  </div>
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-500">
                    <span className="text-xs">y</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-600 mt-8 pt-6 text-center text-gray-400 text-xs">
            © 2024 - Eva Kleen. All Rights Reserved.
          </div>
        </div>
      </footer>
  );
};

export default Footer;