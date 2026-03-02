import React, { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

function QuickNotes() {
  const [notes, setNotes] = useLocalStorage('quickNotes', []);
  const [newNote, setNewNote] = useState('');

  const addNote = (e) => {
    e.preventDefault();
    if (newNote.trim()) {
      setNotes([...notes, { 
        id: Date.now(), 
        text: newNote,
        timestamp: new Date().toLocaleString()
      }]);
      setNewNote('');
    }
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div className="quick-notes">
      <h3>Quick Notes</h3>
      <form onSubmit={addNote}>
        <input
          type="text"
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Write a note..."
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {notes.map(note => (
          <li key={note.id}>
            <span>{note.text}</span>
            <small>{note.timestamp}</small>
            <button onClick={() => deleteNote(note.id)}>×</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QuickNotes;