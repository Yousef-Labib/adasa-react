import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="brand">
          <span className="brand__logo">◉</span>
          <span>عدسة</span>
        </Link>

        <nav className="navbar__links">
          <NavLink to="/" end>الرئيسية</NavLink>
          <NavLink to="/blog">المدونة</NavLink>
          <NavLink to="/about">من نحن</NavLink>
        </nav>

        <Link to="/blog" className="btn btn--primary navbar__cta">ابدأ القراءة</Link>
      </div>
    </header>
  );
}

export default Navbar;
