import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import Navigation from "./component/Navigation";
import Footer from "./component/Footer";
import ContactPage from "./component/ContactPage.jsx";
import GalleryPage from "./component/GalleryPage.js";
import Services from "./component/Services.js";
import AboutUs from "./component/AboutUs.js";
import Homepage from "./component/homepage/Homepage.js";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Navigation />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<AboutUs />} />

        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
