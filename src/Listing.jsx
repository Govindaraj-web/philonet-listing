import React, { useEffect, useState } from "react";
import { MessageSquare, Brain, Zap, UserPlus, MoreVertical } from "lucide-react";
import "./Listing.css";
import PostSkeleton from "./PostSkeleton";
import ActivitySkeleton from "./ActivitySkeleton";

// Helper function to format "time ago"
const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
  if (seconds < 2592000) return `${Math.floor(seconds / 86400)}d`;
  if (seconds < 31104000) return `${Math.floor(seconds / 2592000)}m`;
  return `${Math.floor(seconds / 31104000)}y`;
};

const Listing = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sticky, setSticky] = useState(false);
  const [sidebarArticles, setSidebarArticles] = useState([]);

  // Sticky header
  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Preload images
  const preloadImages = (articlesList) => {
    articlesList.forEach((article) => {
      if (article.article?.thumbnail_url) {
        const img = new Image();
        img.src = article.article.thumbnail_url;
      }
      if (article.shared_by?.picture) {
        const img = new Image();
        img.src = article.shared_by.picture;
      }
    });
  };

  // Fetch articles
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          "https://philoquent-genie-389259153114.us-central1.run.app/v1/room/public/feedArticles?sort_by=trending&page=1&limit=10"
        );
        const data = await res.json();
        const allArticles = data.articles || [];

        // Preload images immediately
        preloadImages(allArticles);

        setArticles(allArticles);
        setSidebarArticles([...allArticles].sort(() => Math.random() - 0.5).slice(0, 6));
      } catch (err) {
        console.error("Error fetching articles:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  return (
    <div className="feed-container">
      {/* Header */}
      <header className={sticky ? "sticky" : ""}>
        <img className="logo" src="/philonet.png" alt="logo" />
        <nav>
          <a href="/">Home</a>
          <a href="/">Blogs</a>
          <a href="/">About us</a>
          <a href="/">Privacy Policy</a>
          <a href="/">Terms</a>
        </nav>
        <div className="profile">
          <div className="profile-log">S</div>
          SWASTI JAIN
          <select className="opti"></select>
        </div>
      </header>

      {/* Welcome Section */}
      <div className="content">
        <section className="welcome">
          <h2>Welcome back, SWASTI!</h2>
          <p>Join conversations in the latest hot rooms.</p>
        </section>

        <main className="main-content">
          {/* Left Feed */}
          <div className="feed">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <PostSkeleton key={i} />)
              : articles.map((item, index) => (
                <div key={index} className="post">
                  {/* Author Info */}
                  <div className="post-header">
                    <img
                      src={item.shared_by?.picture || "https://via.placeholder.com/40"}
                      alt="profile"
                      className="avatar"
                      loading="lazy"
                    />
                    <div className="pro-near">
                      <h4>{item.shared_by?.name || "Unknown User"}</h4>
                      <p className="post-meta">
                        {item.shared_by?.name && "•"} {item.article?.created_at ? timeAgo(item.article.created_at) : "Few hours ago"}
                      </p>
                    </div>

                    <button className="add-btn"> <UserPlus className="icon" /> Add Friend</button>
                    <MoreVertical className="icon" />
                  </div>

                  {/* Post Content */}
                  <p className="post-text">{item.article?.summary || "No description available."}</p>

                  {/* Quote */}
                  {item.top_comment?.content && (
                    <blockquote className="quote">{item.top_comment.content}</blockquote>
                  )}

                  {/* Title */}
                  <div
                    className="post-card"
                    style={{ backgroundImage: `url(${item.article?.thumbnail_url})` }}
                  >
                    <div className="post-line">
                      <h3 className="post-title">{item.article?.title}</h3>
                      <p className="post-category">{item.article?.category}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="post-actions">
                    <button className="action-btn">
                      <Zap className="icon" /> Resonate
                    </button>
                    <button className="action-btn">
                      <MessageSquare className="icon" /> {item.article?.comment_count || 0} Replies
                    </button>
                    <button className="action-btn">
                      <Brain className="icon" /> Thoughts
                    </button>
                  </div>
                </div>
              )
              )}
          </div>

          {/* Right Sidebar */}
          <aside className="sidebar">
            {loading ? (
              // show only skeletons while loading
              Array.from({ length: 6 }).map((_, i) => <ActivitySkeleton key={i} />)
            ) : (
              <>
                <h3>Latest Activity</h3>
                {sidebarArticles.map((a, i) => (
                  <div key={i} className="activity-card">
                    <img
                      src={a.article?.thumbnail_url || "https://via.placeholder.com/40"}
                      alt="thumb"
                      className="activity-thumb"
                      loading="lazy"
                    />
                    <div className="activity-details">
                      <p className="activity-title">{a.article?.title}</p>
                      <div className="activity-prof">
                        <img
                          src={a.shared_by?.picture || "https://via.placeholder.com/24"}
                          alt="user"
                          className="activity-avatar"
                          loading="lazy"
                        />
                        <p className="activity-user">
                          {a.shared_by?.name || "Unknown User"}: {a.article?.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </aside>

        </main>
      </div>
    </div>
  );
};

export default Listing;
