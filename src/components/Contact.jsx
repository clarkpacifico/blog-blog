import { useState } from 'react';
import { motion } from 'framer-motion';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = formData.name.trim() || 'friend';
    setStatus(`Thanks, ${name}! Your message is ready to send. We’ll be in touch soon.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact">
      <div className="container contact-grid">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="card contact-card"
        >
          <p className="eyebrow">Get in touch</p>
          <h2>Contact Us</h2>
          <p>Questions about recipes, nutrition, or healthy living? We’d love to hear from you.</p>
          <ul className="contact-list">
            <li>📍 247 Green Street, Portland</li>
            <li>✉️ hello@veggievibes.com</li>
            <li>📞 +1 (555) 123-4567</li>
          </ul>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="card contact-form"
          onSubmit={handleSubmit}
        >
          <label>
            Name
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your email" required />
          </label>
          <label>
            Message
            <textarea rows="5" name="message" value={formData.message} onChange={handleChange} placeholder="Tell us your health journey..." required />
          </label>
          <button className="btn btn-primary" type="submit">Send Message</button>
          {status ? <p className="form-status">{status}</p> : null}
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;
