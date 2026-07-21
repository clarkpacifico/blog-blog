import { useState } from 'react';
import { FiInstagram, FiFacebook, FiTwitter, FiYoutube } from 'react-icons/fi';

function Footer() {
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) {
      setNewsletterStatus('Please enter an email address.');
      return;
    }

    setNewsletterStatus(`Thanks! ${email} has been added to our weekly veggie list.`);
    setEmail('');
  };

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
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><FiInstagram /></a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><FiFacebook /></a>
            <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter"><FiTwitter /></a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><FiYoutube /></a>
          </div>
        </div>
        <div>
          <h4>Newsletter</h4>
          <p>Get weekly veggie inspiration.</p>
          <form className="newsletter" onSubmit={handleSubmit}>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" />
            <button className="btn btn-primary" type="submit">Join</button>
          </form>
          {newsletterStatus ? <p className="form-status">{newsletterStatus}</p> : null}
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 VeggieVibes. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
