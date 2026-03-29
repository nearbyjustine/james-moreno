import siteConfig from '../config/site.config';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="footer__name">{siteConfig.name}</span>
        <span className="footer__copy">
          © {new Date().getFullYear()} — All rights reserved.
        </span>
      </div>
    </footer>
  );
}
