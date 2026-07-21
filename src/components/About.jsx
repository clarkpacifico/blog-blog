import { motion } from 'framer-motion';

function About() {
  return (
    <section id="about">
      <div className="container about-grid">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="about-copy"
        >
          <p className="eyebrow">About VeggieVibes</p>
          <h2>Our Mission</h2>
          <p>
            We believe that vegetables are more than ingredients; they are a foundation for
            vitality, confidence, and long-term wellness. Our mission is to inspire thoughtful,
            delicious eating through stories, recipes, and practical advice.
          </p>
          <p>
            Our vision is a world where healthy choices feel joyful, simple, and beautiful.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="about-visual card"
        >
          <img src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80" alt="Fresh vegetables arranged artfully" />
        </motion.div>
      </div>
    </section>
  );
}

export default About;
