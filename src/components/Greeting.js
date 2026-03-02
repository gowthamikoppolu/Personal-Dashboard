import React, { useState, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

function Greeting() {
  const [name, setName] = useLocalStorage('userName', '');
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  return (
    <div className="greeting">
      <h1>{greeting}{name ? `, ${name}` : ''}!</h1>
      {!name && (
        <div>
          <input
            type="text"
            placeholder="Enter your name"
            onBlur={(e) => setName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && setName(e.target.value)}
          />
        </div>
      )}
    </div>
  );
}

export default Greeting;