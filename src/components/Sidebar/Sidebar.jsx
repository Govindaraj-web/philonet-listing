import React from "react";
import ActivityCard from "./ActivityCard";
import styles from "./Sidebar.module.css";
import ActivitySkeleton from "../ui/ActivitySkeleton";

const Sidebar = ({ sidebarArticles, loading, isLoggedIn }) => {
  if (!isLoggedIn) return null;
  return (
    <aside className={styles.sidebar}>
      {loading ? (
        [...Array(5)].map((_, i) => <ActivitySkeleton key={i} />)
      ) : (
        sidebarArticles.length > 0 && (
          <>
            <h3>Latest Activity</h3>
            {sidebarArticles.map((a, i) => (
              <ActivityCard key={i} article={a} />
            ))}
          </>
        )
      )}
    </aside>
  );
};

export default Sidebar;