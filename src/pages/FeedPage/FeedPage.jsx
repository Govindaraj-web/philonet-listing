import React, { useRef, useCallback } from "react";
import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";
import PostCard from "../../components/Post/PostCard";
import PostSkeleton from "../../components/ui/PostSkeleton"; // ✅ skeleton for posts
import { useSticky } from "../../hooks/useSticky";
import { useArticles } from "../../hooks/useArticles";
import styles from "./FeedPage.module.css";

const FeedPage = () => {
  const sticky = useSticky();
  const { articles, sidebarArticles, loading, hasMore, setPage } = useArticles();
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
    <div className={styles.feedContainer}>
      <Header sticky={sticky} />

      <div className={styles.content}>
        <section className={styles.welcome}>
          <h2>Welcome back, SWASTI!</h2>
          <p>Join conversations in the latest hot rooms.</p>
        </section>

        <main className={styles.mainContent}>
          <div className={styles.feed}>
            {/* 🔹 Initial load (no articles yet) → show 3 skeleton posts */}
            {loading && articles.length === 0 && (
              <>
                {[...Array(3)].map((_, i) => (
                  <PostSkeleton key={i} />
                ))}
              </>
            )}

            {/* 🔹 Render posts normally */}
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

            {/* 🔹 Infinite scroll loading → show 2 skeletons at bottom */}
            {loading && articles.length > 0 && (
              <>
                {[...Array(2)].map((_, i) => (
                  <PostSkeleton key={`more-${i}`} />
                ))}
              </>
            )}
          </div>

          {/* 🔹 Sidebar skeleton handled inside Sidebar.jsx */}
          <Sidebar sidebarArticles={sidebarArticles} loading={loading} />
        </main>
      </div>
    </div>
  );
};

export default FeedPage;
