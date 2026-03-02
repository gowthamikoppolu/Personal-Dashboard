import React, { useState } from 'react';  // Add useState here
import useLocalStorage from '../hooks/useLocalStorage';

const defaultLinks = [
  { id: 1, name: 'GitHub', url: 'https://github.com', icon: '🔗' },
  { id: 2, name: 'Gmail', url: 'https://gmail.com', icon: '📧' },
  { id: 3, name: 'Google', url: 'https://google.com', icon: '🔍' },
  { id: 4, name: 'YouTube', url: 'https://youtube.com', icon: '▶️' },
  { id: 5, name: 'Reddit', url: 'https://reddit.com', icon: '💬' },
  { id: 6, name: 'Stack Overflow', url: 'https://stackoverflow.com', icon: '💻' },
];

function LinksGrid() {
  const [links, setLinks] = useLocalStorage('favoriteLinks', defaultLinks);
  const [showAddForm, setShowAddForm] = useState(false);  // This needs useState
  const [newLink, setNewLink] = useState({ name: '', url: '' });  // This needs useState

  const addLink = (e) => {
    e.preventDefault();
    if (newLink.name && newLink.url) {
      setLinks([...links, { 
        ...newLink, 
        id: Date.now(),
        icon: '🔖'
      }]);
      setNewLink({ name: '', url: '' });
      setShowAddForm(false);
    }
  };

  const deleteLink = (id) => {
    setLinks(links.filter(link => link.id !== id));
  };

  return (
    <div className="links-grid">
      <div className="links-header">
        <h3>Quick Links</h3>
        <button onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Cancel' : '+ Add Link'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={addLink} className="add-link-form">
          <input
            type="text"
            placeholder="Link name"
            value={newLink.name}
            onChange={(e) => setNewLink({...newLink, name: e.target.value})}
          />
          <input
            type="url"
            placeholder="https://..."
            value={newLink.url}
            onChange={(e) => setNewLink({...newLink, url: e.target.value})}
          />
          <button type="submit">Save</button>
        </form>
      )}

      <div className="grid">
        {links.map(link => (
          <div key={link.id} className="grid-item">
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              <span className="icon">{link.icon}</span>
              <span className="name">{link.name}</span>
            </a>
            <button 
              className="delete-link" 
              onClick={() => deleteLink(link.id)}
              title="Delete link"
            >×</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LinksGrid;