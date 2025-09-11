import { API_BASE_URL } from "./api";

export const fetchArticles = async (page = 1, limit = 10) => {
  const res = await fetch(
    `${API_BASE_URL}/room/public/feedArticles?sort_by=trending&page=${page}&limit=${limit}`
  );
  if (!res.ok) throw new Error("Failed to fetch articles");
  return res.json();
};
