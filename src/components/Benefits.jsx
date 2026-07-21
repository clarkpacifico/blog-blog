import { motion } from 'framer-motion';
import { FiShield, FiHeart, FiZap, FiSun, FiCpu, FiTrendingDown } from 'react-icons/fi';

const benefits = [
  { icon: FiShield, title: 'Boosts Immunity', text: 'Vitamins and antioxidants help protect your body every day.' },
  { icon: FiHeart, title: 'Supports Heart Health', text: 'Leafy greens and colorful vegetables can support healthy circulation.' },
  { icon: FiZap, title: 'Improves Digestion', text: 'Fiber-rich foods help your body feel lighter and more energized.' },
  { icon: FiSun, title: 'Healthy Skin', text: 'Nutrients from vegetables nourish your skin from the inside out.' },
  { icon: FiCpu, title: 'Better Brain Function', text: 'Certain vegetables support focus, memory, and mood balance.' },
  { icon: FiTrendingDown, title: 'Weight Management', text: 'Low-calorie vegetables help fill your plate without excess intake.' },
];

function Benefits() {
  return (
    <section id="benefits">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Why it matters</p>
          <h2>Why Vegetables Matter</h2>
          <p>Small daily choices can create lasting wellness, and vegetables are one of the simplest ways to build a healthier routine.</p>
        </div>

        <div className="grid-3">
          {benefits.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="card benefit-card"
              >
                <div className="icon-wrap"><Icon /></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
