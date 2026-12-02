import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container notfound">
      <h1>404</h1>
      <h2>الصفحة دي مش موجودة</h2>
      <Link to="/" className="btn btn--primary">الرجوع للرئيسية</Link>
    </div>
  );
}

export default NotFound;
