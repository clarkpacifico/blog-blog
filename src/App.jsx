import { useEffect, useState } from 'react';
import Home from './pages/Home';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark-theme', darkMode);
  }, [darkMode]);

  return (
    <div className={`app-shell ${darkMode ? 'dark' : ''}`}>
      <Home darkMode={darkMode} toggleDarkMode={() => setDarkMode((value) => !value)} />
    </div>
  );
}

export default App;
