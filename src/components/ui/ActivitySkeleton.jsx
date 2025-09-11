import React from "react";
import styles from "./Skeleton.module.css";

const ActivitySkeleton = () => {
  return (
    <div className={styles.activityCard} style={{width:"300px"}}>
      <div className={styles.thumb}></div>
      <div className={styles.details}>
        <div className={styles.title}></div>
        <div className={styles.prof}>
          <div className={styles.avatar}></div>
          <div className={styles.user}></div>
        </div>
      </div>
    </div>
  );
};

export default ActivitySkeleton;
