import React, { useState, useEffect } from 'react';

const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
];

const QuoteWidget = () => {
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      const random = quotes[Math.floor(Math.random() * quotes.length)];
      setQuote(random);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="quote-widget glass-mini">
      <div className="quote-icon">"</div>
      <p className="quote-text">{quote.text}</p>
      <p className="quote-author">- {quote.author}</p>
    </div>
  );
};

export default QuoteWidget;