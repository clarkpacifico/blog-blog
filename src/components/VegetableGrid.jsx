import { motion } from 'framer-motion';
import VegetableCard from './VegetableCard';

const vegetables = [
  {
    name: 'Broccoli',
    description: 'Crisp and nutrient-dense, great for daily wellness and immune support.',
    nutrition: 'Vitamin C • Fiber',
    benefit: 'Immune support',
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=900&q=80',
    detailUrl: 'https://www.healthline.com/nutrition/broccoli',
  },
  {
    name: 'Spinach',
    description: 'A leafy powerhouse rich in iron, folate, and essential greens.',
    nutrition: 'Iron • Folate',
    benefit: 'Energy support',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80',
    detailUrl: 'https://www.healthline.com/nutrition/spinach',
  },
  {
    name: 'Carrots',
    description: 'Sweet and colorful, known for beta-carotene and vibrant health.',
    nutrition: 'Vitamin A • Beta-carotene',
    benefit: 'Eye health',
    image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=900&q=80',
    detailUrl: 'https://www.healthline.com/nutrition/carrots',
  },
  {
    name: 'Tomatoes',
    description: 'Juicy antioxidants that bring flavor and freshness to everyday meals.',
    nutrition: 'Vitamin C • Lycopene',
    benefit: 'Heart health',
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=80',
    detailUrl: 'https://www.healthline.com/nutrition/tomatoes',
  },
  {
    name: 'Bell Pepper',
    description: 'Bright and crunchy, packed with vitamins and bold color.',
    nutrition: 'Vitamin C • Capsaicin',
    benefit: 'Skin glow',
    image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80',
    detailUrl: 'https://www.healthline.com/nutrition/bell-peppers',
  },
  {
    name: 'Kale',
    description: 'A versatile green that brings texture, flavor, and nutrient density.',
    nutrition: 'Vitamin K • Fiber',
    benefit: 'Bone support',
    image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=900&q=80',
    detailUrl: 'https://www.healthline.com/nutrition/kale',
  },
];

function VegetableGrid() {
  return (
    <section id="vegetables">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Featured produce</p>
          <h2>Featured Vegetables</h2>
          <p>Find fresh inspiration from some of the most nutrient-rich vegetables you can enjoy daily.</p>
        </div>

        <div className="grid-3">
          {vegetables.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <VegetableCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default VegetableGrid;
