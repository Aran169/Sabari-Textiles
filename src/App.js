import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './Scrolltotop'; // import your ScrollToTop component
import Header from './components/Header/Header';
import HomeSlide from './components/HomeSlide/homeslide';
import BodyPart from './components/BodyPart/BodyPart';
import Footer from './components/Footer/Footer';
import StoryPage from './Pages/StoryPage/StoryPage'; // import your story page
import ProductsPage from './Pages/ProductsPage/ProductsPage';
import FacilityPage from './Pages/FacilityPage/FacilityPage';
import ContactPage from './Pages/ContactPage/ContactPage';
import './App.css'; // import your CSS file

function App() {
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
    };
    document.addEventListener('contextmenu', handleContextMenu);

    // Cleanup
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, []);
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={
          <>
            <HomeSlide />
            <BodyPart />
          </>
        } />
        <Route path="/story" element={<StoryPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/facility" element={<FacilityPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
