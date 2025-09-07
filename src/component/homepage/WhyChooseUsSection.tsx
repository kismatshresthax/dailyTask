const WhyChooseUsSection = () => {
  const reasons = [
    {
      title: "And Happiness Guaranteed",
      description:
        "Your happiness is our top priority — we will make sure that we give you 100% satisfaction for all the services you need.",
      icon: 'img1.png', // placeholder image
      badge: "100% GUARANTEED",
    },
    {
      title: "Fully Screened and Insured",
      description:
        "We're trusted members of your local community, police-checked, registered ABN including GST, and fully insured before entering a client's home.",
      icon:'img2.png', // placeholder image
      badge: "SECURE",
    },
    {
      title: "Experienced, Dependable People",
      description:
        "4EVA KLEEN has backgrounds in end of lease cleaning, window cleaning, carpet and tile steam cleaning with 5-star ratings.",
      icon: 'img3.png', // placeholder image
      badge: "5 STARS",
    },
  ];

  return (
    <section className="py-16 bg-blue-400 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">WHY CHOOSE US</h2>
        <p className="text-base sm:text-lg max-w-3xl mx-auto mb-12">
          4Eva Kleen has been excelling at cleaning services providing: End of Lease cleaning, Carpet steam cleaning, Tile & Grout steam cleaning, Windows cleaning, Post Construction cleaning, Pre-sale cleaning.
        </p>

        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {reasons.map((reason, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="relative mb-4">
                <img
                  src={reason.icon}
                  alt={reason.title}
                  className="w-24 h-24 sm:w-30 sm:h-30 rounded-full p-2"
                  style={{ filter: "drop-shadow(0 0 10px white)" }} // glow effect
                />
              </div>
              <div className="text-yellow-400 font-bold text-lg sm:text-xl mb-2">{reason.title}</div>
              <p className="text-white text-sm sm:text-base max-w-xs">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
