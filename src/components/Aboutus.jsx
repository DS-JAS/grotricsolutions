import React from 'react';
import styles from '../css/aboutus.module.css';  // separate CSS file

const AboutUs = () => {
  return (
    <section className={styles.featuresSection} id="aboutus">
      <div className={styles.featuresContainer}>
        <div className={styles.featuresHeader}>
          <h3 className={styles.title}>About Us</h3>
          <p className={styles.description}>
          Grotric Solutions supports the Scientific Data industry with varied
offerings including Safety Data Sheets Management, Scientific
Content Curation and Custom Application Development for Scientific
Data. With a formidable team of subject matter experts, data analysts and
developers Grotric Solutions can seamlessly manage your scientific
data requirements efficiently.

          </p>
        </div>

      
      </div>
    </section>
  );
};

export default AboutUs;
