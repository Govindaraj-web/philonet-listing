import React, { useState, useEffect } from "react";
import PublicFeedHeader from "../../components/Header/PublicFeedHeader";
import Loader from "../../components/ui/Loader";
import { useSticky } from "../../hooks/useSticky";
import { useArticles } from "../../hooks/useArticles";
import FeedContent from "./FeedContentPublic";
import styles from "./FeedPage.module.css";

const PublicFeed = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  const sticky = useSticky();
  const { articles, loading, hasMore, setPage } = useArticles();

  if (!isLoaded) {
    return <Loader />;
  }

  return (
    <div className={styles.feedContainer}>
      <PublicFeedHeader sticky={sticky} />
      <div className={styles.contentpublic}>
        <main className={styles.mainContent}>
          <FeedContent
            articles={articles}
            loading={loading}
            hasMore={hasMore}
            setPage={setPage}
          />
        </main>
      </div>
    </div>
  );
};

export default PublicFeed;
