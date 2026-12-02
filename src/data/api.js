// طبقة بسيطة بتحاكي الـ API: الداتا جاية من ملف JSON بدل الـ Backend
import data from "./posts.json";

export const posts = [...data.posts].sort((a, b) => new Date(b.date) - new Date(a.date));
export const categories = data.categories;
export const siteInfo = data.siteInfo;

export const getPostBySlug = (slug) => posts.find((p) => p.slug === slug);
export const getFeaturedPosts = () => posts.filter((p) => p.featured);
export const getRelatedPosts = (post, limit = 3) =>
  posts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, limit);

export const formatDate = (iso) =>
  new Intl.DateTimeFormat("ar-EG", { year: "numeric", month: "long", day: "numeric" }).format(new Date(iso));
