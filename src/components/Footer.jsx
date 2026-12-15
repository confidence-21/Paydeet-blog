import {
  Facebook,
  Twitter,
  Instagram,
  Mail,
  MapPin,
  Phone
} from "lucide-react";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <a href="#" className="footer-logo">
          Paydeet.
        </a>

        <div className="footer-links">
          <a href="/">Home</a>
          <a href="#dashboard">Dashboard</a>
          <a href="#pricing">Pricing</a>
          <a href="#privacy">Privacy Policies</a>
          <a href="#terms">Terms & Conditions</a>
        </div>

        <div className="footer-contact">

          <span>
            <MapPin size={15} />
            Port Harcourt, Rivers State, Nigeria
          </span>

          <span>
            <Mail size={15} />
            info@paydeet.com
          </span>

          <span>
            <Phone size={15} />
            +234 000 000 0000
          </span>

        </div>

        <div className="footer-bottom">

          <p>
            Copyright © 2026. All Rights Reserved.
          </p>

          <div className="social-links">
            <a href="#facebook" aria-label="Facebook">
              <Facebook size={18} />
            </a>

            <a href="#twitter" aria-label="Twitter">
              <Twitter size={18} />
            </a>

            <a href="#instagram" aria-label="Instagram">
              <Instagram size={18} />
            </a>
          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;