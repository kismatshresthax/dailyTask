import { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100">
      {/* Logo */}
      <div className="text-center py-8">
        <h1 className="text-5xl font-light italic text-pink-500">Eva Kleen</h1>
      </div>

      {/* Breadcrumb */}
      <div className="text-center text-gray-400 text-xs mb-8">
        Home - Contact Us
      </div>

      {/* Contact Options */}
      <div className="flex justify-center space-x-6 mb-12">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-8 rounded-lg text-center cursor-pointer hover:-translate-y-2 transition-transform duration-300 min-w-[150px]">
          <Phone className="w-8 h-8 mx-auto mb-4" />
          <h3 className="font-semibold mb-2">Call Us</h3>
          <p className="text-xs opacity-90">9425846427</p>
        </div>

        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-8 rounded-lg text-center cursor-pointer hover:-translate-y-2 transition-transform duration-300 min-w-[150px]">
          <Mail className="w-8 h-8 mx-auto mb-4" />
          <h3 className="font-semibold mb-2">Email Us</h3>
          <p className="text-xs opacity-90">info@evakleen.com</p>
        </div>

        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-8 rounded-lg text-center cursor-pointer hover:-translate-y-2 transition-transform duration-300 min-w-[150px]">
          <MapPin className="w-8 h-8 mx-auto mb-4" />
          <h3 className="font-semibold mb-2">Find Us</h3>
          <p className="text-xs opacity-90">Perth, WA</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto pb-5 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Info Section */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Get in Touch with us
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              If you have a question about our services or would like to get in
              contact with us for the first time, feel free to reach out and
              we'll get back to you.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              We offer professional cleaning services with attention to detail
              and customer satisfaction as our priority.
            </p>
            <div className="mt-6">
              <a href="#" className="text-blue-500 text-sm hover:underline">
                SEE MORE
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Get in Touch with us
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="Enter Your Name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                >
                  <option value="">Choose Service</option>
                  <option value="house-cleaning">House Cleaning</option>
                  <option value="office-cleaning">Office Cleaning</option>
                  <option value="deep-cleaning">Deep Cleaning</option>
                  <option value="carpet-cleaning">Carpet Cleaning</option>
                </select>
              </div>

              <textarea
                name="message"
                placeholder="Your message..."
                value={formData.message}
                onChange={handleInputChange}
                rows={5}
                className="w-full p-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 mb-6 resize-none"
              ></textarea>

              <button
                type="submit"
                className="w-full cursor-pointer bg-gradient-to-r from-pink-500 to-pink-600 text-white py-4 rounded-full text-sm uppercase tracking-wider font-semibold hover:-translate-y-1 hover:shadow-xl transition-transform duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="h-96 rounded-lg mb-12 shadow-lg overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.1539517735473!2d85.3123294150615!3d27.708955982792846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1909f23a1d59%3A0x1b4c8d44a14bcbb3!2sKathmandu%2C%20Nepal!5e0!3m2!1sen!2snp!4v1694422287166!5m2!1sen!2snp"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
