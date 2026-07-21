import { motion } from 'framer-motion';
import { FiArrowRight, FiPlayCircle } from 'react-icons/fi';

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-overlay" />
      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="hero-copy"
        >
          <p className="eyebrow">Fresh Choices • Healthier Lives</p>
          <h1>Eat More Greens.<br />Live Better.</h1>
          <p>
            Discover how vegetables transform your health through nutrition, delicious recipes,
            and practical lifestyle habits that fit real life.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#blog">Explore Articles <FiArrowRight /></a>
            <a className="btn btn-secondary" href="#recipes"><FiPlayCircle /> Healthy Recipes</a>
          </div>
          <div className="hero-badges">
            <span>🥗 100% Fresh</span>
            <span>🌈 Colorful Nutrition</span>
            <span>💚 Daily Wellness</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-illustration"
        >
          <div className="float-card card">🥕</div>
          <div className="float-card card leafy">🥬</div>
          <div className="float-card card tomato">🍅</div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
