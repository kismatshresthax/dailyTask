import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("/");
  const navigate = useNavigate();

  const navItems = [
    { name: "HOME", link: "/" },
    { name: "ABOUT US", link: "/about" },
    { name: "SERVICES", link: "/services" },
    { name: "GALLERY", link: "/gallery" },
    { name: "CONTACT US", link: "/contact" },
  ];

  const scrollToSection = (sectionId: string, link?: string) => {
    if (link) {
      navigate(link);
      setActiveSection(link);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 120;
        const elementPosition = element.offsetTop;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
        setActiveSection(sectionId);
      }
    }
    setIsMenuOpen(false);
  };
  useEffect(() => {
    const handleScroll = () => {
      navItems.forEach((item) => {
        const section = document.getElementById((item as any).id);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 130 && rect.bottom >= 130) {
            setActiveSection(item.link || (item as any).id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between py-3">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src="/logo.png"
            alt="Logo"
            className="h-20 w-auto cursor-pointer transition-transform duration-300 hover:scale-105"
            onClick={() => scrollToSection("home", "/")}
          />
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-blue-500 hover:text-blue-600 cursor-pointer focus:outline-none transition-transform duration-200"
            aria-label="Toggle menu"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Navigation Items */}
        <ul
          className={`${
            isMenuOpen ? "flex" : "hidden"
          } lg:flex flex-col lg:flex-row absolute lg:static top-16 left-0 w-full lg:w-auto bg-white lg:bg-transparent shadow-md lg:shadow-none space-y-4 lg:space-y-0 lg:space-x-8 text-blue-500 font-medium items-center py-4 lg:py-0 transition-all duration-300`}
        >
          {navItems.map((item) => {
            const isActive =
              activeSection === item.link || activeSection === (item as any).id;
            return (
              <li key={item.name}>
                <button
                  onClick={() => scrollToSection((item as any), item.link)}
                  className={`transition-all cursor-pointer duration-300 py-2 block w-full lg:w-auto ${
                    isActive
                      ? "text-blue-600 border-b-2 border-blue-600 scale-105"
                      : "hover:text-blue-600"
                  }`}
                >
                  {item.name}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
