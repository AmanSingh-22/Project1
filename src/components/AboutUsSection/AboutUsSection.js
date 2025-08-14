import React from 'react';
import styles from './AboutUsSection.module.css';

const AboutUsSection = () => {
  return (
    <section className={styles.aboutUsSection}>
      <div className={styles.aboutUsContent}>
        <h2>About Us</h2>
        <p>
          We are a non-profit organization dedicated to providing education to underprivileged children.
          Our mission is to create a better future for children by providing them with quality education.
        </p>
        <button className={styles.aboutUsButton}>Learn More</button>
      </div>
    </section>
  );
};

export default AboutUsSection;
