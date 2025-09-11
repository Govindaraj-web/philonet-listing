import { useEffect, useState } from "react";
import { fetchArticles } from "../services/articleService";
import { useImagePreload } from "./useImagePreload";

export const useArticles = () => {
  const [articles, setArticles] = useState([]);
  const [sidebarArticles, setSidebarArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadArticles = async (pageNum) => {
    try {
      setLoading(true);
      const data = await fetchArticles(pageNum, 10);
      const newArticles = data.articles || [];

      if (newArticles.length === 0) {
        setHasMore(false);
        return;
      }

      // Preload images
      useImagePreload(newArticles);

      // append new ones
      setArticles((prev) =>
        pageNum === 1 ? newArticles : [...prev, ...newArticles]
      );

      if (pageNum === 1) {
        setSidebarArticles(
          [...newArticles].sort(() => Math.random() - 0.5).slice(0, 6)
        );
      }
    } catch (err) {
      console.error("Error fetching articles:", err);
    } finally {
      setLoading(false);
    }
  };

  // run whenever `page` changes
  useEffect(() => {
    loadArticles(page);
  }, [page]);

  return { articles, sidebarArticles, loading, hasMore, setPage };
};
 
// the sidebar content show random overall data
// import { useEffect, useState } from "react";
// import { fetchArticles } from "../services/articleService";
// import { useImagePreload } from "./useImagePreload";

// export const useArticles = () => {
//   const [articles, setArticles] = useState([]);
//   const [sidebarArticles, setSidebarArticles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);

//   const loadArticles = async (pageNum) => {
//     try {
//       setLoading(true);
//       const data = await fetchArticles(pageNum, 10);
//       const newArticles = data.articles || [];

//       if (newArticles.length === 0) {
//         setHasMore(false);
//         return;     
        
//       }

//       // Preload images
//       useImagePreload(newArticles);

//       // append new ones
//       setArticles((prev) =>
//         pageNum === 1 ? newArticles : [...prev, ...newArticles]
//       );

//       // ✅ pick random 10 from full articles so far
//       setSidebarArticles((prev) => {
//         const allArticles = pageNum === 1 ? newArticles : [...articles, ...newArticles];
//         return [...allArticles].sort(() => Math.random() - 0.5).slice(0, 10);
//       });
//     } catch (err) {
//       console.error("Error fetching articles:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // run whenever `page` changes
//   useEffect(() => {
//     loadArticles(page);
//   }, [page]);

  
//   return { articles, sidebarArticles, loading, hasMore, setPage };
// };
