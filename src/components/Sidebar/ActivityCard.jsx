import React from "react";
import styles from "./Sidebar.module.css";

const ActivityCard = ({ article }) => (
  <div className={styles.activityCard} >
    <img
      src={article.article?.thumbnail_url || "https://via.placeholder.com/40"}
      alt="thumb"
      className={styles.activityThumb}
      loading="lazy"
    />
    <div className={styles.activityDetails}>
      <p className={styles.activityTitle}>{article.article?.title}</p>
      <div className={styles.activityProf}>
        <img
          src={article.shared_by?.picture || "https://via.placeholder.com/24"}
          alt="user"
          className={styles.activityAvatar}
          loading="lazy"
        />
        <p className={styles.activityUser}>
          {article.shared_by?.name || "Unknown User"}:{" "}
          {article.article?.description}
        </p>
      </div>
    </div>
  </div>
);

export default ActivityCard;
