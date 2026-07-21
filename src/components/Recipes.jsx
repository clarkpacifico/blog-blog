import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const recipes = [
  {
    title: 'Garden Salad',
    time: '10 min',
    difficulty: 'Easy',
    ingredients: ['Spinach', 'Tomato', 'Cucumber', 'Olive oil'],
    description: 'A refreshing salad that balances crunch, color, and everyday nutrition.',
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=900&q=80',
    slug: 'garden-salad',
  },
  {
    title: 'Vegetable Stir Fry',
    time: '20 min',
    difficulty: 'Medium',
    ingredients: ['Broccoli', 'Bell pepper', 'Carrot', 'Garlic'],
    description: 'Quick, vibrant, and full of texture for a weeknight dinner.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    slug: 'vegetable-stir-fry',
  },
  {
    title: 'Green Smoothie',
    time: '5 min',
    difficulty: 'Easy',
    ingredients: ['Spinach', 'Banana', 'Apple', 'Yogurt'],
    description: 'A low-effort breakfast that blends wellness and convenience.',
    image: 'https://images.unsplash.com/photo-1505576633757-0ac1084af824?auto=format&fit=crop&w=900&q=80',
    slug: 'green-smoothie',
  },
];

function Recipes() {
  return (
    <section id="recipes">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Healthy recipes</p>
          <h2>Healthy Recipes</h2>
          <p>Simple meals that make vegetables feel exciting, satisfying, and easy to enjoy.</p>
        </div>

        <div className="grid-3">
          {recipes.map((recipe, index) => (
            <motion.article
              key={recipe.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="card recipe-card"
            >
              <img src={recipe.image} alt={recipe.title} />
              <div className="card-body">
                <div className="meta-row">
                  <span>{recipe.time}</span>
                  <span>{recipe.difficulty}</span>
                </div>
                <h3>{recipe.title}</h3>
                <p>{recipe.description}</p>
                <div className="ingredients">
                  {recipe.ingredients.map((ingredient) => (
                    <span key={ingredient}>{ingredient}</span>
                  ))}
                </div>
                <Link to={`/recipe/${recipe.slug}`} className="btn btn-primary" style={{ display: 'inline-block', marginTop: '1rem' }}>
                  View Recipe
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Recipes;
