import React, { useState, useEffect } from "react";
import PrivateFeedHeader from "../../components/Header/PrivateFeedHeader";
import Sidebar from "../../components/Sidebar/Sidebar";
import Loader from "../../components/ui/Loader";
import { useSticky } from "../../hooks/useSticky";
import { useArticles } from "../../hooks/useArticles";
import FeedContent from "./FeedContentPrivate";
import styles from "./FeedPage.module.css";

const PrivateFeed = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  const sticky = useSticky();
  const { articles, sidebarArticles, loading, hasMore, setPage } = useArticles();

  if (!isLoaded) {
    return <Loader />;
  }

  return (
    <div className={styles.feedContainer}>
      <PrivateFeedHeader sticky={sticky} />

      <div className={styles.content}>
        <section className={styles.welcome}>
          <h2>Welcome back, SWASTI!</h2>
          <p>Join conversations in the latest hot rooms.</p>
        </section>

        <main className={styles.mainContentpri}>
          <FeedContent
            articles={articles}
            loading={loading}
            hasMore={hasMore}
            setPage={setPage}
          />
          <Sidebar sidebarArticles={sidebarArticles} loading={loading} />
        </main>
      </div>
    </div>
  );
};

export default PrivateFeed;
