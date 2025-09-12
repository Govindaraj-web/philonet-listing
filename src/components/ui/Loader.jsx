import React from "react";
import styles from "./Loader.module.css"; 
const Loader = () => {
  return (
    <div className={styles.loadingScreen}>
      <div className={styles.loadingBox}>
        <div className={styles.loadingBrand}>Philonet</div>
        <div className={styles.loadingText}>Loading...</div>
        <div className={styles.loadingBar}>
          <div className={styles.loadingBarFill}></div>
        </div>
      </div>
    </div>
  );
};

export default Loader;
