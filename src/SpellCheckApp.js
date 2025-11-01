import React, { useState, useEffect } from 'react';

const customDictionary = {
  leh: "the",
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example"
};

const SpellCheckApp = () => {
  const [text, setText] = useState('');
  const [suggestion, setSuggestion] = useState('');

  useEffect(() => {
    if (!text.trim()) {
      setSuggestion('');
      return;
    }

    // Split text into words (including punctuation)
    const words = text.split(/\s+/);

    // Find the first misspelling
    for (let word of words) {
      // Remove punctuation for checking but keep original for display
      const cleanWord = word.toLowerCase().replace(/[.,!?;:]/g, '');

      if (customDictionary[cleanWord]) {
        setSuggestion(`Did you mean: ${customDictionary[cleanWord]}?`);
        return;
      }
    }

    // No misspelling found
    setSuggestion('');
  }, [text]);

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Spell Check and Auto-Correction</h1>
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Enter text..."
        rows="10"
        cols="50"
        style={{
          width: '100%',
          padding: '10px',
          fontSize: '16px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          fontFamily: 'inherit'
        }}
      />
      {suggestion && (
        <div style={{ marginTop: '10px', color: '#d32f2f', fontSize: '16px' }}>
          {suggestion}
        </div>
      )}
    </div>
  );
};

export default SpellCheckApp;
