import React, { useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

function ThemeToggle() {
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [darkMode]);

  return (
    <button 
      className="theme-toggle"
      onClick={() => setDarkMode(!darkMode)}
    >
      {darkMode ? '☀️ Light' : '🌙 Dark'} Mode
    </button>
  );
}

export default ThemeToggle;