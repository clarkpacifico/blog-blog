import { FiInstagram, FiFacebook, FiTwitter, FiYoutube } from 'react-icons/fi';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>VeggieVibes</h3>
          <p>Fresh choices, healthier lives.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#benefits">Benefits</a></li>
            <li><a href="#recipes">Recipes</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4>Social</h4>
          <div className="social-links">
            <a href="#"><FiInstagram /></a>
            <a href="#"><FiFacebook /></a>
            <a href="#"><FiTwitter /></a>
            <a href="#"><FiYoutube /></a>
          </div>
        </div>
        <div>
          <h4>Newsletter</h4>
          <p>Get weekly veggie inspiration.</p>
          <div className="newsletter">
            <input type="email" placeholder="Email address" />
            <button className="btn btn-primary">Join</button>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 VeggieVibes. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
