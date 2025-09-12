import React from "react";
import { UserPlus, MoreVertical } from "lucide-react";
import styles from "./PostCard.module.css";
import { timeAgo } from "../../utils/timeUtils";

const PostHeader = ({ item }) => (
  <div className={styles.postHeader}>
    <img
      src={item.shared_by?.picture || "https://via.placeholder.com/40"}
      alt="profile"
      className={styles.avatar}
      loading="lazy"
    />
    <div className={styles.proNear}>
      <h4>{item.shared_by?.name || "Unknown User"}</h4>
      <p className={styles.postMeta}>
        {item.shared_by?.name && "•"}{" "}
        {item.article?.created_at
          ? timeAgo(item.article.created_at)
          : "Few hours ago"}
      </p>
    </div>
    <div className={styles.headerBtn}>
      <button className={styles.addBtn}>
        <UserPlus className={styles.icon} /> Add Friend
      </button>
      <MoreVertical className={styles.icon} />
    </div>
  </div>
);

export default PostHeader;
