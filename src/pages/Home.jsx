import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import data from "../data/posts.json";

function Home() {
  const featuredPosts = data.posts.filter((post) => post.featured);
  const latestPosts = data.posts.slice(0, 6);

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <span className="pill">{data.siteInfo.tagline}</span>
          <h1>اكتشف فن <span className="accent">التصوير الفوتوغرافي</span></h1>
          <p>{data.siteInfo.description}</p>
          <div className="hero__actions">
            <Link to="/blog" className="btn btn--primary">تصفح المدونة</Link>
            <Link to="/about" className="btn btn--ghost">من نحن</Link>
          </div>
          <div className="stats">
            <div><strong>{data.posts.length}</strong><span>تدوينة</span></div>
            <div><strong>{data.categories.length}</strong><span>تصنيفات</span></div>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section__head">
          <h2>التصنيفات</h2>
        </div>
        <div className="cats">
          {data.categories.map((cat) => (
            <Link key={cat.name} to="/blog" className="cat">
              <strong>{cat.name}</strong>
              <span>{cat.count} تدوينات</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section__head">
          <h2>تدوينات مميزة</h2>
          <Link to="/blog" className="link">عرض الكل ←</Link>
        </div>
        <div className="grid">
          {featuredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section__head">
          <h2>أحدث التدوينات</h2>
          <Link to="/blog" className="link">عرض الكل ←</Link>
        </div>
        <div className="grid">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
