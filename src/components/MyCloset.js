import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCloset } from '../context/ClosetContext';
import { clothingCategories, colors } from '../data/closetData';
import './MyCloset.css';

const MyCloset = () => {
  const { clothing, deleteClothing } = useCloset();
  const [filterCategory, setFilterCategory] = useState('');
  const [filterColor, setFilterColor] = useState('');

  const filteredClothing = clothing.filter(item => {
    const categoryMatch = !filterCategory || item.category === filterCategory;
    const colorMatch = !filterColor || item.color === filterColor;
    return categoryMatch && colorMatch;
  });

  const handleDelete = (id, name) => {
    if (window.confirm(`¿Estás seguro de eliminar "${name}"?`)) {
      deleteClothing(id);
    }
  };

  const getCategoryName = (categoryId) => {
    const category = clothingCategories.find(c => c.id === categoryId);
    return category ? `${category.icon} ${category.name}` : categoryId;
  };

  const getColorName = (colorId) => {
    const color = colors.find(c => c.id === colorId);
    return color ? color.name : colorId;
  };

  if (clothing.length === 0) {
    return (
      <div className="my-closet-container">
        <div className="empty-state">
          <div className="empty-icon">👗</div>
          <h2 className="empty-title">Tu closet está vacío</h2>
          <p className="empty-description">
            Empieza a agregar prendas para organizar tu guardarropa
          </p>
          <Link to="/add-clothing" className="empty-button">
            📸 Agregar Primera Prenda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="my-closet-container">
      <div className="closet-header">
        <h1 className="closet-title">👔 Mi Closet</h1>
        
        <div className="closet-filters">
          <div className="filter-group">
            <label>Categoría</label>
            <select 
              value={filterCategory} 
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="">Todas las categorías</option>
              {clothingCategories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Color</label>
            <select 
              value={filterColor} 
              onChange={(e) => setFilterColor(e.target.value)}
            >
              <option value="">Todos los colores</option>
              {colors.map(color => (
                <option key={color.id} value={color.id}>
                  {color.name}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>&nbsp;</label>
            <div style={{ 
              fontSize: '14px', 
              color: '#667eea', 
              fontWeight: 'bold',
              padding: '10px 0'
            }}>
              {filteredClothing.length} prenda{filteredClothing.length !== 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </div>

      <div className="closet-grid">
        {filteredClothing.map(item => (
          <div key={item.id} className="clothing-card">
            <div className="clothing-image">
              {item.image ? (
                <img src={item.image} alt={item.name} />
              ) : (
                <div className="clothing-placeholder">👕</div>
              )}
            </div>

            <div className="clothing-info">
              <h3 className="clothing-name">{item.name}</h3>

              <div className="clothing-details">
                <div className="clothing-detail">
                  📂 {getCategoryName(item.category)}
                </div>
                {item.color && (
                  <div className="clothing-detail">
                    🎨 {getColorName(item.color)}
                  </div>
                )}
                {item.brand && (
                  <div className="clothing-detail">
                    🏷️ {item.brand}
                  </div>
                )}
                {item.size && (
                  <div className="clothing-detail">
                    📏 Talla {item.size}
                  </div>
                )}
              </div>

              {(item.occasions?.length > 0 || item.weather?.length > 0) && (
                <div className="clothing-tags">
                  {item.occasions?.map(occ => (
                    <span key={occ} className="clothing-tag">{occ}</span>
                  ))}
                  {item.weather?.map(w => (
                    <span key={w} className="clothing-tag">{w}</span>
                  ))}
                </div>
              )}

              <div className="clothing-actions">
                <button 
                  className="action-btn action-btn-delete"
                  onClick={() => handleDelete(item.id, item.name)}
                >
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyCloset;
