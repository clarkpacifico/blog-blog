import { motion } from 'framer-motion';

const posts = [
  {
    category: 'Nutrition',
    title: 'Top 10 Benefits of Eating Vegetables Every Day',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
  },
  {
    category: 'Immunity',
    title: 'The Best Vegetables for Strong Immunity',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=900&q=80',
  },
  {
    category: 'Lifestyle',
    title: 'Easy Ways to Include Vegetables in Every Meal',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80',
  },
];

function BlogSection() {
  return (
    <section id="blog">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Stories & insights</p>
          <h2>From the Blog</h2>
          <p>Thoughtful articles that make healthy eating feel inspiring, achievable, and beautiful.</p>
        </div>

        <div className="grid-3">
          {posts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="card blog-card"
            >
              <img src={post.image} alt={post.title} />
              <div className="card-body">
                <div className="meta-row">
                  <span>{post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3>{post.title}</h3>
                <a href="#contact" className="text-link">Read More</a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
