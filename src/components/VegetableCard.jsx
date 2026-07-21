import { motion } from 'framer-motion';

function VegetableCard({ item }) {
  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.01 }}
      className="card vegetable-card"
    >
      <img src={item.image} alt={item.name} />
      <div className="card-body">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="pill-row">
          <span>{item.nutrition}</span>
          <span>{item.benefit}</span>
        </div>
        <a href={item.detailUrl} target="_blank" rel="noreferrer" className="text-link">Read More</a>
      </div>
    </motion.article>
  );
}

export default VegetableCard;
