import { Link, useParams } from "react-router-dom";
import NotFound from "./NotFound";
import data from "../data/posts.json";

function BlogDetails() {
  const { slug } = useParams();
  const post = data.posts.find((p) => p.slug === slug);

  // لو التدوينة مش موجودة
  if (!post) {
    return <NotFound />;
  }

  // المحتوى بيتقسم فقرات، واللي بيبدأ بـ ## يبقى عنوان
  const blocks = post.content.split("\n\n");

  return (
    <div className="container section article">
      <Link to="/blog" className="link">→ العودة للمدونة</Link>

      <div className="article__head">
        <span className="badge badge--static">{post.category}</span>
        <h1>{post.title}</h1>
        <div className="meta">
          <div className="author">
            <img src={post.author.avatar} alt={post.author.name} />
            <strong>{post.author.name}</strong>
          </div>
          <span>•</span>
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
      </div>

      <img className="article__cover" src={post.image} alt={post.title} />

      <div className="article__content">
        {blocks.map((block, index) => {
          if (block.startsWith("## ")) {
            return <h2 key={index}>{block.replace("## ", "")}</h2>;
          }
          return <p key={index}>{block}</p>;
        })}
      </div>

      <div className="tags">
        {post.tags.map((tag) => (
          <span key={tag} className="tag"># {tag}</span>
        ))}
      </div>
    </div>
  );
}

export default BlogDetails;
