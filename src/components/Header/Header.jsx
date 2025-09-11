import React from "react";
import styles from "./Header.module.css";

const Header = ({ sticky }) => {
  return (
    <header className={sticky ? `${styles.header} ${styles.sticky}` : styles.header}>
      <img className={styles.logo} src="/philonet.png" alt="logo" 
      style={{ cursor: "pointer" }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
      <nav>
        <a href="/">Home</a>
        <a href="/">Blogs</a>
        <a href="/">About us</a>
        <a href="/">Privacy Policy</a>
        <a href="/">Terms</a>
      </nav>
      <div className={styles.profile}>
        <div className={styles.profileLog}>S</div>
        SWASTI JAIN
        <select className={styles.opti}></select>
      </div>
    </header>
  );
};

export default Header;
