import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const tips = [
  'Eat vegetables of different colors to enjoy a wider range of nutrients.',
  'Fill half your plate with vegetables at lunch and dinner.',
  'Steam instead of frying when you want a lighter, brighter meal.',
  'Drink enough water to support digestion and overall wellness.',
];

function HealthTips() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((value) => (value + 1) % tips.length), 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="tips">
      <div className="container tip-banner card">
        <div className="section-heading">
          <p className="eyebrow">Daily habits</p>
          <h2>Daily Health Tips</h2>
        </div>
        <div className="tip-carousel">
          <AnimatePresence mode="wait">
            <motion.div
              key={tips[index]}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="tip-card"
            >
              <p>{tips[index]}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default HealthTips;
