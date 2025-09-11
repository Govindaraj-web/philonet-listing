import React from "react";
import styles from "./Skeleton.module.css";

const PostSkeleton = () => {
  return (
    <div className={styles.post} style={{width:"830px"}}>
      {/* Header */}
      <div className={styles.postHeader}>
        <div className={styles.avatar}></div>
        <div className={styles.proNear}>
          <div className={styles.name}></div>
          <div className={styles.meta}></div>
        </div>
        <div className={styles.skeletonBtn}></div>
        <div className={styles.skeletonIcon}></div>
      </div>

      {/* Text */}
      <div className={styles.fullLine}></div>

      {/* Quote */}
      <div className={styles.quote}></div>

      {/* Image Card */}
      <div className={styles.img}></div>

      {/* Actions */}
      <div className={styles.postActions}>
        <div className={styles.skeletonBtn}></div>
        <div className={styles.skeletonBtn}></div>
        <div className={styles.skeletonBtn}></div>
      </div>
    </div>
  );
};

export default PostSkeleton;
