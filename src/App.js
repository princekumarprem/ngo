// import React from "react";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Footer from "./components/Footer";
// import { Prience } from "./components/Prience";
// import DonationBanner from "./components/DonationBanner";
// import WarImpact from "./components/WarImpact";
// import WhatsAppFloat from "./components/WhatsAppFloat";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Prience />
//       <Home />
//       <DonationBanner />
//       <WarImpact />
//       <Footer />
//       <WhatsAppFloat />
//     </>
//   );
// }
// export default App;
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import '@fortawesome/fontawesome-free/css/all.min.css';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import OurWork from "./pages/OurWork";
import Contact from "./pages/Contact";
import DonationBanner from "./components/DonationBanner";
import WarImpact from "./components/WarImpact";
import WhatsAppFloat from "./components/WhatsAppFloat";
import { Prience } from "./components/Prience";
import { Media } from "./pages/Media";
import JoinUs from "./pages/JoinUs";
import DonatePage from "./pages/DonatePage";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <Prience />
              <Home />
              <DonationBanner />
              <WarImpact />
            </>
          }
        />

        {/* OTHER ROUTES */}
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/our-work" element={<OurWork />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/media" element={<Media />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/join-us" element={<JoinUs />} />
      </Routes>

      <WhatsAppFloat />
      <Footer />
    </Router>
  );
}

export default App;
