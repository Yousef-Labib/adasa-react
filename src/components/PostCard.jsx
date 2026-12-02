import { Link } from "react-router-dom";

function PostCard({ post, view }) {
  return (
    <div className={view === "list" ? "card card--list" : "card"}>
      <Link to={"/blog/" + post.slug} className="card__img">
        <img src={post.image} alt={post.title} />
        <span className="badge">{post.category}</span>
      </Link>

      <div className="card__body">
        <div className="meta">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
        <h3 className="card__title">{post.title}</h3>
        <p className="card__excerpt">{post.excerpt}</p>
        <div className="card__footer">
          <div className="author">
            <img src={post.author.avatar} alt={post.author.name} />
            <span>{post.author.name}</span>
          </div>
          <Link to={"/blog/" + post.slug} className="link">اقرأ المزيد ←</Link>
        </div>
      </div>
    </div>
  );
}

export default PostCard;
