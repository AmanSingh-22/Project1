import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerLinks}>
        <a href="/">Home</a>
        <a href="/about">About Us</a>
        <a href="/donate">Donate</a>
      </div>
      <div className={styles.footerBottom}>
        <p>© 2024 Gurukul</p>
        <div className={styles.socialIcons}>
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
