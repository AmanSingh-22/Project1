import React from 'react';
import styles from './SectionTwo.module.css';

const SectionTwo = () => {
  return (
    <section className={styles.sectionTwo}>
      <div className={styles.textContainer}>
        <h2>Our Gurukul</h2>
        <p>
          Our Gurukul is a traditional school where students learn from their gurus.
          We focus on holistic development of our students, including their physical,
          mental, and spiritual well-being.
        </p>
      </div>
      <div className={styles.imageContainer}>
        <img src="/path/to/gurukul-image.jpg" alt="Gurukul" />
      </div>
    </section>
  );
};

export default SectionTwo;
