import { Link, useParams } from 'react-router-dom';

const recipes = {
  'garden-salad': {
    title: 'Garden Salad',
    time: '10 min',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=1400&q=80',
    ingredients: ['2 cups spinach', '1 tomato, chopped', '1 cucumber, sliced', '1 tbsp olive oil', 'Salt and pepper'],
    steps: [
      'Wash and dry the vegetables thoroughly.',
      'Slice the tomato and cucumber and toss them with the spinach.',
      'Drizzle with olive oil and season lightly with salt and pepper.',
      'Serve immediately for a fresh, light meal.'
    ],
    notes: 'This salad is perfect for lunch, a quick side dish, or a light dinner.'
  },
  'vegetable-stir-fry': {
    title: 'Vegetable Stir Fry',
    time: '20 min',
    difficulty: 'Medium',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=80',
    ingredients: ['1 broccoli head', '1 bell pepper', '1 carrot', '2 cloves garlic', '2 tbsp soy sauce'],
    steps: [
      'Slice the vegetables into thin, even strips.',
      'Heat a pan and sauté the garlic for 30 seconds.',
      'Add the vegetables and cook until crisp-tender.',
      'Finish with soy sauce and serve warm over rice or noodles.'
    ],
    notes: 'This recipe is a great way to use up extra vegetables and keep dinner colorful.'
  },
  'green-smoothie': {
    title: 'Green Smoothie',
    time: '5 min',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1505576633757-0ac1084af824?auto=format&fit=crop&w=1400&q=80',
    ingredients: ['1 banana', '1 apple', '2 handfuls spinach', '1 cup yogurt', 'Ice cubes'],
    steps: [
      'Add all ingredients to a blender.',
      'Blend until smooth and creamy.',
      'Adjust with extra water or ice if you want a thinner texture.',
      'Enjoy immediately for a refreshing breakfast.'
    ],
    notes: 'A simple breakfast that packs a fresh, energizing start to your day.'
  }
};

function RecipeDetail() {
  const { slug } = useParams();
  const recipe = recipes[slug];

  if (!recipe) {
    return (
      <main className="container" style={{ padding: '5rem 1rem' }}>
        <div className="card" style={{ padding: '2rem' }}>
          <h2>Recipe not found</h2>
          <p>This recipe is not available right now. Please return to the recipes gallery.</p>
          <Link to="/" className="btn btn-primary" style={{ display: 'inline-block', marginTop: '1rem' }}>Back Home</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container" style={{ padding: '5rem 1rem' }}>
      <div className="card recipe-detail-card">
        <img src={recipe.image} alt={recipe.title} style={{ borderRadius: '24px', marginBottom: '1.5rem' }} />
        <p className="eyebrow">Recipe details</p>
        <h1>{recipe.title}</h1>
        <div className="meta-row" style={{ margin: '1rem 0' }}>
          <span>{recipe.time}</span>
          <span>{recipe.difficulty}</span>
        </div>
        <h3>Ingredients</h3>
        <ul style={{ paddingLeft: '1.2rem', lineHeight: 1.8 }}>
          {recipe.ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>
        <h3 style={{ marginTop: '1.2rem' }}>Instructions</h3>
        <ol style={{ paddingLeft: '1.2rem', lineHeight: 1.8 }}>
          {recipe.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p style={{ marginTop: '1rem', color: 'var(--muted)' }}>{recipe.notes}</p>
        <Link to="/" className="btn btn-primary" style={{ display: 'inline-block', marginTop: '1.2rem' }}>Back to Home</Link>
      </div>
    </main>
  );
}

export default RecipeDetail;
