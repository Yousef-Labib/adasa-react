import { useState } from "react";
import PostCard from "../components/PostCard";
import Pagination from "../components/Pagination";
import data from "../data/posts.json";

function Blog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [view, setView] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 6;

  // search + filter
  const filteredPosts = data.posts.filter((post) => {
    const matchSearch = post.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" || post.category === category;
    return matchSearch && matchCategory;
  });

  // pagination
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const lastIndex = currentPage * postsPerPage;
  const firstIndex = lastIndex - postsPerPage;
  const currentPosts = filteredPosts.slice(firstIndex, lastIndex);

  function handleSearch(e) {
    setSearch(e.target.value);
    setCurrentPage(1);
  }

  function handleCategory(e) {
    setCategory(e.target.value);
    setCurrentPage(1);
  }

  return (
    <div className="container section">
      <div className="page-head">
        <h1>المدونة</h1>
        <p className="muted">مقالات ونصائح من مصورين محترفين</p>
      </div>

      <div className="toolbar">
        <input
          type="text"
          className="input"
          placeholder="ابحث عن تدوينة..."
          value={search}
          onChange={handleSearch}
        />

        <select className="input" value={category} onChange={handleCategory}>
          <option value="all">كل التصنيفات</option>
          {data.categories.map((cat) => (
            <option key={cat.name} value={cat.name}>{cat.name}</option>
          ))}
        </select>

        <div className="view-toggle">
          <button className={view === "grid" ? "active" : ""} onClick={() => setView("grid")}>▦</button>
          <button className={view === "list" ? "active" : ""} onClick={() => setView("list")}>☰</button>
        </div>
      </div>

      <p className="muted results">{filteredPosts.length} نتيجة</p>

      {currentPosts.length === 0 ? (
        <div className="empty">
          <h3>مفيش تدوينات مطابقة</h3>
        </div>
      ) : (
        <div className={view === "grid" ? "grid" : "list"}>
          {currentPosts.map((post) => (
            <PostCard key={post.id} post={post} view={view} />
          ))}
        </div>
      )}

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default Blog;
