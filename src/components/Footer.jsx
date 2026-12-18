import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="sar-footer pt-5 pb-3">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-4">
            <h4 className="brand-font">
              SAR <span className="text-gold">Test</span>
            </h4>
            <p className="text-white-50">
              Fresh ingredients, timeless recipes and a warm welcome. Come hungry,
              leave happy.
            </p>
          </div>
          <div className="col-6 col-md-2">
            <h6 className="text-gold">Explore</h6>
            <ul className="list-unstyled">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="col-6 col-md-3">
            <h6 className="text-gold">Opening Hours</h6>
            <ul className="list-unstyled text-white-50">
              <li>Mon - Fri: 12:00 - 23:00</li>
              <li>Sat - Sun: 11:00 - 00:00</li>
            </ul>
          </div>
          <div className="col-md-3">
            <h6 className="text-gold">Visit Us</h6>
            <ul className="list-unstyled text-white-50">
              <li>123 Food Street, Karachi</li>
              <li>+92 300 1234567</li>
              <li>hello@sartest.com</li>
            </ul>
          </div>
        </div>
        <hr className="border-secondary mt-4" />
        <p className="text-center text-white-50 small mb-0">
          &copy; {new Date().getFullYear()} SAR Test Restaurant. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
