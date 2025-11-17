import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AddItemExample() {
  const [items, setItems] = useState([]);
  const [newItemName, setNewItemName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/items');
      setItems(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch items');
      console.error('Error fetching items:', err);
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItemName.trim()) {
      setError('Item name cannot be empty');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await axios.post(`http://localhost:8000/api/items?name=${encodeURIComponent(newItemName)}`);
      setNewItemName('');
      fetchItems();
    } catch (err) {
      setError('Failed to add item');
      console.error('Error adding item:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    try {
      await axios.delete(`http://localhost:8000/api/items/${itemId}`);
      fetchItems();
    } catch (err) {
      setError('Failed to delete item');
      console.error('Error deleting item:', err);
    }
  };

  return (
    <div style={styles.container}>
      <h1>Add Item Example</h1>
      <p style={styles.description}>
        This example demonstrates how to add items to the PostgreSQL database through the FastAPI backend.
      </p>

      <div style={styles.formContainer}>
        <h2>Add New Item</h2>
        <form onSubmit={handleAddItem} style={styles.form}>
          <input
            type="text"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            placeholder="Enter item name"
            style={styles.input}
            disabled={loading}
          />
          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'Adding...' : 'Add Item'}
          </button>
        </form>
        {error && <p style={styles.error}>{error}</p>}
      </div>

      <div style={styles.itemsContainer}>
        <h2>Items List ({items.length})</h2>
        {items.length === 0 ? (
          <p style={styles.emptyMessage}>No items yet. Add your first item above!</p>
        ) : (
          <ul style={styles.itemsList}>
            {items.map((item) => (
              <li key={item.id} style={styles.item}>
                <div style={styles.itemContent}>
                  <span style={styles.itemId}>#{item.id}</span>
                  <span style={styles.itemName}>{item.name}</span>
                </div>
                <button 
                  onClick={() => handleDeleteItem(item.id)} 
                  style={styles.deleteButton}
                  title="Delete item"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto',
    fontFamily: 'Arial, sans-serif',
  },
  description: {
    color: '#666',
    marginBottom: '30px',
  },
  formContainer: {
    backgroundColor: '#f5f5f5',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '30px',
  },
  form: {
    display: 'flex',
    gap: '10px',
    marginTop: '15px',
  },
  input: {
    flex: 1,
    padding: '10px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },
  button: {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  error: {
    color: '#dc3545',
    marginTop: '10px',
  },
  itemsContainer: {
    marginTop: '30px',
  },
  itemsList: {
    listStyle: 'none',
    padding: 0,
  },
  item: {
    padding: '12px',
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    borderRadius: '4px',
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
  },
  itemContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  deleteButton: {
    padding: '6px 12px',
    fontSize: '14px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  itemId: {
    color: '#666',
    fontSize: '14px',
    fontWeight: 'bold',
  },
  itemName: {
    fontSize: '16px',
  },
  emptyMessage: {
    color: '#999',
    fontStyle: 'italic',
  },
};

export default AddItemExample;
