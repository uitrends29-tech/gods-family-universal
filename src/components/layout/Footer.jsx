
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  HeartHandshake,
} from "lucide-react";
import "../../styles/footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <h2>GOD'S FAMILY</h2>
          <h4>THE UNIVERSAL FAMILY</h4>
          <p>
            Sharing God's Love, Care, Compassion and Salvation with
            the People and Families of the World.
          </p>
          <strong>WE LOVE, WE CARE, WE SHARE AND WE PRAY.</strong>
        </div>

        <div>
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about-us">About Us</Link></li>
            <li><Link to="/founder">Our Founder</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact-us">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3>Our Ministries</h3>
          <ul>
            <li><Link to="/prayer-tower">Prayer Tower</Link></li>
            <li><Link to="/evangelism">Evangelism</Link></li>
            <li><Link to="/blessings">Blessings</Link></li>
            <li><Link to="/multiple-ministries">Multiple Ministries</Link></li>
            <li><Link to="/compassion-ministries">Compassion Ministries</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><Phone size={16} /> +91 8754054789</p>
          <p><Phone size={16} /> +91 9677486631</p>
          <p><Phone size={16} /> +91 8124013328</p>
          <p><Phone size={16} /> +91 8754685724</p>
          <p><Mail size={16} /> godsfamily2001@gmail.com</p>
          <p>
            <MapPin size={16} />
            GOD'S FAMILY PRAYER TOWER, Indira Super Specialty Hospital,
            Silk Mill, Katpadi Road, Vellore – 632007, Tamil Nadu, India.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>
            © {new Date().getFullYear()} GOD'S FAMILY – THE UNIVERSAL FAMILY.
            All Rights Reserved.
          </p>
          <p>Made with <HeartHandshake size={15} /> for God's Glory.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
