import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import VegetableGrid from '../components/VegetableGrid';
import Recipes from '../components/Recipes';
import BlogSection from '../components/BlogSection';
import HealthTips from '../components/HealthTips';
import FunFacts from '../components/FunFacts';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';

function Home({ darkMode, toggleDarkMode }) {
  return (
    <>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero />
      <Benefits />
      <VegetableGrid />
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-card card">
            <h3>95%</h3>
            <p>Adults don’t eat enough vegetables</p>
          </div>
          <div className="stat-card card">
            <h3>50+</h3>
            <p>Healthy recipes</p>
          </div>
          <div className="stat-card card">
            <h3>100+</h3>
            <p>Nutrition articles</p>
          </div>
          <div className="stat-card card">
            <h3>20+</h3>
            <p>Vegetables featured</p>
          </div>
        </div>
      </section>
      <Recipes />
      <BlogSection />
      <HealthTips />
      <FunFacts />
      <About />
      <Contact />
      <Footer />
      <ScrollTop />
    </>
  );
}

export default Home;
