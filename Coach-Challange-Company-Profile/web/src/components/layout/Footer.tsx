import { Link } from "react-router-dom";
import "../../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
          <h3>Charcoal Export</h3>
          <p>Premium coconut charcoal briquettes for global markets.</p>
        </div>

        <div>
          <h4>Navigation</h4>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/blog">Blog</Link>
            </li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: indoprima@baitya.com</p>
          <p>WhatsApp: 085607038615</p>
          <p>Address: Ds. Panderejo, Kec.Gempol, Kab. Pasuruan, Jawa Timur</p>
        </div>
      </div>

      <p className="footer-bottom">© 2026 Charcoal Export Company</p>
    </footer>
  );
};

export default Footer;
