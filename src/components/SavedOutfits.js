import React from 'react';
import { useCloset } from '../context/ClosetContext';
import { Link } from 'react-router-dom';
import './MyCloset.css';

const SavedOutfits = () => {
  const { outfits, deleteOutfit } = useCloset();

  const handleDelete = (id, name) => {
    if (window.confirm(`¿Eliminar "${name}"?`)) {
      deleteOutfit(id);
    }
  };

  if (outfits.length === 0) {
    return (
      <div className="my-closet-container">
        <div className="empty-state">
          <div className="empty-icon">✨</div>
          <h2 className="empty-title">No tienes outfits guardados</h2>
          <p className="empty-description">
            Genera y guarda tus combinaciones favoritas
          </p>
          <Link to="/outfit-generator" className="empty-button">
            ✨ Generar Outfit
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="my-closet-container">
      <div className="closet-header">
        <h1 className="closet-title">💾 Mis Outfits Guardados</h1>
      </div>

      <div className="closet-grid">
        {outfits.map(outfit => (
          <div key={outfit.id} className="clothing-card">
            <div className="clothing-info">
              <h3 className="clothing-name">{outfit.name}</h3>
              
              <div className="clothing-details">
                <div className="clothing-detail">
                  👗 {outfit.items.length} prendas
                </div>
                <div className="clothing-detail">
                  🌤️ {outfit.weather}
                </div>
                <div className="clothing-detail">
                  🎯 {outfit.occasion}
                </div>
                <div className="clothing-detail">
                  ⭐ Confianza: {outfit.confidence}%
                </div>
              </div>

              <div className="clothing-tags">
                {outfit.items.slice(0, 3).map((item, idx) => (
                  <span key={idx} className="clothing-tag">
                    {item.name}
                  </span>
                ))}
                {outfit.items.length > 3 && (
                  <span className="clothing-tag">
                    +{outfit.items.length - 3} más
                  </span>
                )}
              </div>

              <div className="clothing-actions">
                <button 
                  className="action-btn action-btn-delete"
                  onClick={() => handleDelete(outfit.id, outfit.name)}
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

export default SavedOutfits;
