export const useImagePreload = (articles) => {
  articles.forEach((article) => {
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
