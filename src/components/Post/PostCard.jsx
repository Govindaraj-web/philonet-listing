import React from "react";
import PostHeader from "./PostHeader";
import PostActions from "./PostActions";
import styles from "./PostCard.module.css";

const PostCard = ({ item }) => (
  <div className={styles.post}>
    <PostHeader item={item} />

    <p className={styles.postText}>
      {item.article?.summary || "No description available."}
    </p>

    {item.top_comment?.content && (
      <blockquote className={styles.quote}>{item.top_comment.content}</blockquote>
    )}

    <div
      className={styles.postCard}
      style={{ backgroundImage: `url(${item.article?.thumbnail_url})` }}
    >
      <div className={styles.postLine}>
        <h3 className={styles.postTitle}>{item.article?.title}</h3>
        <p className={styles.postCategory}>{item.article?.category}</p>
      </div>
    </div>

    <PostActions item={item} />
  </div>
);

export default PostCard;
