import React from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandCol}>
          <h2 className={styles.logoTitle}>DR. MANISSHA PANDIT</h2>
          <p className={styles.tagline}>
            Integrating science and soul to help women navigate midlife hormonal
            transitions with clarity, confidence, and vitality.
          </p>
          <div className={styles.socialIcons}>
            <a
              href="https://www.youtube.com/@hairhormonecoach"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
            >
              <div className={styles.iconBox}>
                <i className="ri-youtube-line"></i>
              </div>
            </a>
            <a
              href="https://www.instagram.com/hairhormonecoach"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
            >
              <div className={styles.iconBox}>
                <i className="ri-instagram-line"></i>
              </div>
            </a>
            <a
              href="https://www.tiktok.com/@drmanissha"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
            >
              <div className={styles.iconBox}>
                <i className="ri-tiktok-line"></i>
              </div>
            </a>
            <a
              href="https://ae.linkedin.com/in/dr-manissha-p-48a007185"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
            >
              <div className={styles.iconBox}>
                <i className="ri-linkedin-line"></i>
              </div>
            </a>
          </div>
        </div>

        <div className={styles.linksCol}>
          <h3 className={styles.linksHeading}>QUICK LINKS</h3>
          <ul className={styles.linksList}>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/ebook">The Ebook</Link>
            </li>
            <li>
              <Link to="/products">House of M</Link>
            </li>
            <li>
              <a
                href="https://feelvaleo.com/en-ae/dubai/services/hair-hormone-test-toolkit?utm_source=Affiliate&utm_medium=Dr%20Manissha&utm_campaign=hair_hormone_test_campaign"
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong><b>Hair Hormone Test</b></strong>
              </a>
            </li>
            <li>
              <a
                href="https://pay.ziina.com/houseofmanetraa/rJQQAkoPQ"
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong><b> Annual Membership </b></strong>
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.linksCol}>
          <h3 className={styles.linksHeading}>INQUIRIES</h3>
          <p className={styles.tagline} style={{ marginBottom: "15px" }}>
            Interested in coaching or wholesale? Contact us directly.
          </p>
          <a href="mailto:info@houseofmhealth.com" className={styles.emailLink}>
            info@houseofmhealth.com
          </a>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>&copy; 2026 DR. MANISSHA PANDIT. ALL RIGHTS RESERVED.</p>
        <p style={{ opacity: 0.72 }}>
          <a
            href="https://daydream.ae"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "inherit", textDecoration: "none" }}
          >
            Built by Daydream
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
