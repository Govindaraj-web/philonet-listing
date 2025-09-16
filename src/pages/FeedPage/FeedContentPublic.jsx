// src/components/Feed/FeedContent.jsx
import React, { useRef, useCallback } from "react";

import PostCard from "../../components/Post/PostCardPublic";
import PostSkeleton from "../../components/ui/PostSkeleton";
import styles from "./FeedPage.module.css"

const FeedContent = ({ articles, loading, hasMore, setPage }) => {
  const observer = useRef();

  const lastArticleRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore, setPage]
  );

  return (
    <div className={styles.feed}>
      {loading && articles.length === 0 && (
        <>
          {[...Array(3)].map((_, i) => (
            <PostSkeleton key={i} />
          ))}
        </>
      )}

      {articles.map((item, index) => {
        if (articles.length === index + 1) {
          return (
            <div ref={lastArticleRef} key={index}>
              <PostCard item={item} />
            </div>
          );
        } else {
          return <PostCard key={index} item={item} />;
        }
      })}

      {loading && articles.length > 0 && (
        <>
          {[...Array(2)].map((_, i) => (
            <PostSkeleton key={`more-${i}`} />
          ))}
        </>
      )}
    </div>
  );
};

export default FeedContent;
