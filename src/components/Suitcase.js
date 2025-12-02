import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCloset } from '../context/ClosetContext';
import { suitcaseTemplates } from '../data/closetData';
import AIStyleService from '../services/AIStyleService';
import './OutfitGenerator.css';

const Suitcase = () => {
  const navigate = useNavigate();
  const { clothing, suitcases, saveSuitcase, deleteSuitcase } = useCloset();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    destination: '',
    duration: '3',
    activities: []
  });

  const handleCreateSuitcase = () => {
    if (!formData.name || !formData.destination) {
      alert('Por favor completa el nombre y destino');
      return;
    }

    const suggestions = AIStyleService.suggestSuitcaseItems(
      formData.destination,
      formData.duration,
      formData.activities
    );

    saveSuitcase({
      ...formData,
      suggestions,
      items: []
    });

    alert('¡Maleta creada exitosamente!');
    setShowForm(false);
    setFormData({
      name: '',
      destination: '',
      duration: '3',
      activities: []
    });
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`¿Eliminar maleta "${name}"?`)) {
      deleteSuitcase(id);
    }
  };

  return (
    <div className="outfit-generator-container">
      <div className="generator-header">
        <h1 className="generator-title">🧳 Mis Maletas</h1>
        <p className="generator-subtitle">
          Organiza tus viajes con maletas inteligentes
        </p>
      </div>

      <div className="generator-controls">
        <button 
          className="generate-button" 
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '❌ Cancelar' : '➕ Nueva Maleta'}
        </button>

        {showForm && (
          <div style={{ marginTop: '20px' }}>
            <div className="controls-row">
              <div className="control-group">
                <label>Nombre de la maleta</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Ej: Viaje a la playa"
                  style={{
                    padding: '12px 16px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '10px',
                    fontSize: '16px'
                  }}
                />
              </div>

              <div className="control-group">
                <label>Destino</label>
                <input
                  type="text"
                  value={formData.destination}
                  onChange={(e) => setFormData({...formData, destination: e.target.value})}
                  placeholder="Ciudad, país..."
                  style={{
                    padding: '12px 16px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '10px',
                    fontSize: '16px'
                  }}
                />
              </div>

              <div className="control-group">
                <label>Duración (días)</label>
                <select
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                >
                  <option value="1">1 día</option>
                  <option value="3">3 días</option>
                  <option value="5">5 días</option>
                  <option value="7">7 días</option>
                  <option value="14">14 días</option>
                </select>
              </div>
            </div>

            <button 
              className="generate-button" 
              onClick={handleCreateSuitcase}
              style={{ marginTop: '15px' }}
            >
              ✅ Crear Maleta
            </button>
          </div>
        )}
      </div>

      {suitcases.length === 0 ? (
        <div className="outfit-result">
          <div className="no-outfit">
            <div className="no-outfit-icon">🧳</div>
            <p>No tienes maletas creadas todavía</p>
            <p>Crea tu primera maleta para organizar tus viajes</p>
          </div>
        </div>
      ) : (
        <div className="closet-grid" style={{ display: 'grid', gap: '20px' }}>
          {suitcases.map(suitcase => (
            <div key={suitcase.id} className="outfit-result">
              <div className="outfit-header">
                <h2>{suitcase.name}</h2>
                <p>📍 {suitcase.destination} | 📅 {suitcase.duration} días</p>
              </div>

              {suitcase.suggestions && (
                <div className="color-analysis">
                  <h3>📋 Sugerencias de IA</h3>
                  
                  <div style={{ marginBottom: '15px' }}>
                    <strong>Ropa esencial:</strong>
                    <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
                      {suitcase.suggestions.clothing.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {suitcase.suggestions.accessories.length > 0 && (
                    <div>
                      <strong>Accesorios:</strong>
                      <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
                        {suitcase.suggestions.accessories.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              <div className="outfit-actions" style={{ marginTop: '20px' }}>
                <button 
                  className="outfit-action-btn regenerate-btn"
                  onClick={() => handleDelete(suitcase.id, suitcase.name)}
                >
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Suitcase;
