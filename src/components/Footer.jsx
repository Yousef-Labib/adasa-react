import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <h3 className="brand">
            <span className="brand__logo">◉</span> عدسة
          </h3>
          <p className="muted">مدونة متخصصة في عالم التصوير الفوتوغرافي</p>
        </div>

        <div>
          <h4>روابط سريعة</h4>
          <ul>
            <li><Link to="/blog">المدونة</Link></li>
            <li><Link to="/about">من نحن</Link></li>
            <li><Link to="/terms">شروط الاستخدام</Link></li>
            <li><Link to="/privacy">سياسة الخصوصية</Link></li>
          </ul>
        </div>

        <form className="newsletter" onSubmit={(e) => e.preventDefault()}>
          <h4>ابقَ على اطلاع</h4>
          <input className="input" type="email" placeholder="بريدك الإلكتروني" />
          <button className="btn btn--primary">اشترك</button>
        </form>
      </div>
      <div className="footer__bottom">© 2026 عدسة. جميع الحقوق محفوظة.</div>
    </footer>
  );
}

export default Footer;
