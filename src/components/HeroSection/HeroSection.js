import React from 'react';
import styles from './HeroSection.module.css';

const HeroSection = () => {
  return (
    <div className={styles.heroSection}>
      <div className={styles.heroContent}>
        <h1>Welcome to our Gurukul</h1>
        <p>A place for traditional learning.</p>
        <button className={styles.heroButton}>Get Started</button>
      </div>
    </div>
  );
};

export default HeroSection;
