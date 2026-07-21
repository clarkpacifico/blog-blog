import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import RecipeDetail from './pages/RecipeDetail';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark-theme', darkMode);
  }, [darkMode]);

  return (
    <Router>
      <div className={`app-shell ${darkMode ? 'dark' : ''}`}>
        <Routes>
          <Route path="/" element={<Home darkMode={darkMode} toggleDarkMode={() => setDarkMode((value) => !value)} />} />
          <Route path="/recipe/:slug" element={<RecipeDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
