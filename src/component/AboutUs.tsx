const AboutUs = () => {
  return (
    <div className="font-sans">
      <section className="px-6 py-12 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-8">
          ABOUT 4EVA KLEEN
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Text Content */}
          <div className="flex-1 text-gray-700 space-y-4">
            <p>
              4EVA KLEEN has been excelling at cleaning services providing Carpet
              steam cleaning, Upholstery steam cleaning, Tile & Grout cleaning,
              Windows cleaning and End of lease cleaning.
            </p>
            <p>
              Because 4EVA KLEEN is a family run business, We take your needs
              very seriously. We feel our Company’s reputation is at stake on
              each and every job! If something is not to your 100% satisfaction,
              we will return to the property and make good.
            </p>
            <p>
              That is our guarantee. We value and respect our clients ensuring
              quality, maintaining your trust and providing consistent
              reliability. 4EVA KLEEN is thorough!
            </p>
            <button className="bg-pink-600 cursor-pointer text-white px-6 py-2 rounded shadow hover:bg-pink-700">
              OUR SERVICES
            </button>
          </div>

          {/* Random Image Grid */}
          <div className="flex-1 grid grid-cols-2 gap-4">
            <img
              src="https://picsum.photos/400/300?random=1"
              alt="Random 1"
              className="rounded-md shadow hover:scale-105 transition-transform duration-300"
            />
            <img
              src="https://picsum.photos/400/300?random=2"
              alt="Random 2"
              className="rounded-md shadow hover:scale-105 transition-transform duration-300"
            />
            <img
              src="https://picsum.photos/400/300?random=3"
              alt="Random 3"
              className="rounded-md shadow hover:scale-105 transition-transform duration-300"
            />
            <img
              src="https://picsum.photos/400/300?random=4"
              alt="Random 4"
              className="rounded-md shadow hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
