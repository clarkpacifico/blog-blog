import { motion } from 'framer-motion';

function Contact() {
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
        >
          <label>
            Name
            <input type="text" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" placeholder="Your email" />
          </label>
          <label>
            Message
            <textarea rows="5" placeholder="Tell us your health journey..." />
          </label>
          <button className="btn btn-primary" type="submit">Send Message</button>
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;
