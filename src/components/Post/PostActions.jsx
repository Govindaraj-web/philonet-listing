import React from "react";
import { Zap, MessageSquare, Brain } from "lucide-react";
import styles from "./PostCard.module.css";

const PostActions = ({ item }) => (
  <div className={styles.postActions}>
    <button className={styles.actionBtn}>
      <Zap className={styles.icon} /> Resonate
    </button>
    <button className={styles.actionBtn}>
      <MessageSquare className={styles.icon} /> {item.article?.comment_count || 0} Replies
    </button>
    <button className={styles.actionBtn}>
      <Brain className={styles.icon} /> Thoughts
    </button>
  </div>
);

export default PostActions;
