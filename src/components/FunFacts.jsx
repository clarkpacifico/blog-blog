import { motion } from 'framer-motion';

const facts = [
  'Carrots were originally purple.',
  'Tomatoes are fruits, not vegetables.',
  'Broccoli contains more vitamin C than oranges per serving.',
  'Spinach is over 90% water.',
];

function FunFacts() {
  return (
    <section id="facts">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Fun facts</p>
          <h2>Fun Facts</h2>
          <p>Some of the most interesting food facts are also the most surprising.</p>
        </div>

        <div className="grid-4">
          {facts.map((fact, index) => (
            <motion.article
              key={fact}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="card fact-card"
            >
              <h3>0{index + 1}</h3>
              <p>{fact}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FunFacts;
