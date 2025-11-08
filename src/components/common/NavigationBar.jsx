import { useEffect, useState } from "react";
import logo from '../../assets/logo1.png'
const Navigationbar = ({handleNavClick}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll detection for adding background blur on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
 <header className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="logo">
          <img src={logo} style={{ height: 60 }} alt="Grotric Solutions" />
        </div>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <button onClick={() => handleNavClick("aboutus")} className="dropdown-button">About Us</button>
          <button onClick={() => handleNavClick("safetydata")} className="dropdown-button">Safety Data</button>
          <button onClick={() => handleNavClick("informatics")} className="dropdown-button">Informatics</button>
          <button onClick={() => handleNavClick("development")} className="dropdown-button">Development</button>
           <button onClick={() => handleNavClick("healthcare")} className="dropdown-button">Healthcare Experts</button>
          <button onClick={() => handleNavClick("contactus")} className="contact-button">Contact Us</button>
        </nav>

        {/* Mobile Toggle */}
        <div className="mobile-toggle" onClick={toggleMobileMenu}>
          ☰
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <button onClick={() => { handleNavClick("aboutus"); toggleMobileMenu(); }} className="mobile-item">About Us</button>
          <button onClick={() => { handleNavClick("safetydata"); toggleMobileMenu(); }} className="mobile-item">Safety Data</button>
          <button onClick={() => { handleNavClick("informatics"); toggleMobileMenu(); }} className="mobile-item">Informatics</button>
          <button onClick={() => { handleNavClick("development"); toggleMobileMenu(); }} className="mobile-item">Development</button>
          <button onClick={() => { handleNavClick("healthcare"); toggleMobileMenu(); }} className="mobile-item">Healthcare Experts</button>
          <button onClick={() => { handleNavClick("contactus"); toggleMobileMenu(); }} className="mobile-item contact-button">Contact Us</button>
        </div>
      )}
    </header>
  );
};

export default Navigationbar;
