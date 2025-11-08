import React from 'react';
import styles from '../../css/footer.module.css';
import  grotric from '../../assets/logo1.png'
const Footer = () => {
  return (
    <footer className={styles.footer} id='contactus' >
      <div className={styles.footercontainer} >
        <div className={styles.footergrid}>

          {/* Brand Info */}
          <div className={styles.footerbrand}>
            <div className={styles.footertitle}>Grotric Solutions</div>
            <p className={styles.footerdescription}>
              Empowering science with enriched data and intelligent management solutions.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className={styles.footerheading}>Contact Us</h4>
            <ul className={styles.footerlist}>
              <li>Grotric Solutions Private Limited</li>
              <li><i className="fa-solid fa-location-dot"></i>5/19, First Main Road, Karambakkam, Porur, Chennai, India, 600116</li>
              <li><i className="fa-solid fa-phone"></i>+91 97895 48333</li>
              <li>
                <i className="fa-solid fa-envelope"></i> <a className={styles.footerlink} href="mailto:info@grotrics.com">info@grotrics.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* <div className={styles.footerbottom}>

          <p>&copy; 2025 Grotric Solutions. All rights reserved.</p>
        </div> */}
        <div className={styles.footerbottom}>
  {/* Center Logo */}
  <div className={styles.footerlogo}>
    <img src={grotric} alt="Grotric Logo" />
  </div>

  {/* Social Media Icons */}
  <div className={styles.socialIcons}>
    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
      <i className="fab fa-facebook-f"></i>
    </a>
    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
      <i className="fab fa-instagram"></i>
    </a>
    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
      <i className="fab fa-twitter"></i>
    </a>
  </div>

  {/* Copyright */}
  <p>&copy; 2025 Grotric Solutions Private Limited.</p>
</div>

      </div>
    </footer>
  );
};

export default Footer;
