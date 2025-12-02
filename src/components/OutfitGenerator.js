import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCloset } from '../context/ClosetContext';
import { weatherConditions, occasions } from '../data/closetData';
import AIStyleService from '../services/AIStyleService';
import './OutfitGenerator.css';

const OutfitGenerator = () => {
  const navigate = useNavigate();
  const { clothing, saveOutfit } = useCloset();
  const [weather, setWeather] = useState('mild');
  const [occasion, setOccasion] = useState('casual');
  const [generatedOutfit, setGeneratedOutfit] = useState(null);
  const [colorAnalysis, setColorAnalysis] = useState(null);

  const handleGenerate = () => {
    if (clothing.length === 0) {
      alert('Necesitas agregar prendas a tu closet primero');
      navigate('/add-clothing');
      return;
    }

    const outfit = AIStyleService.generateOutfit(clothing, weather, occasion);
    setGeneratedOutfit(outfit);

    if (outfit) {
      const analysis = AIStyleService.analyzeColorCombination(outfit);
      setColorAnalysis(analysis);
    }
  };

  const handleSaveOutfit = () => {
    if (!generatedOutfit) return;

    const outfitName = prompt('Nombre para este outfit:');
    if (!outfitName) return;

    saveOutfit({
      name: outfitName,
      items: generatedOutfit.items,
      weather: generatedOutfit.weather,
      occasion: generatedOutfit.occasion,
      confidence: generatedOutfit.confidence
    });

    alert('¡Outfit guardado exitosamente!');
    navigate('/saved-outfits');
  };

  return (
    <div className="outfit-generator-container">
      <div className="generator-header">
        <h1 className="generator-title">✨ Generador de Outfits</h1>
        <p className="generator-subtitle">
          Deja que la IA te sugiera el outfit perfecto
        </p>
      </div>

      <div className="generator-controls">
        <div className="controls-row">
          <div className="control-group">
            <label>🌤️ Clima</label>
            <select value={weather} onChange={(e) => setWeather(e.target.value)}>
              {weatherConditions.map(w => (
                <option key={w.id} value={w.id}>
                  {w.icon} {w.name} ({w.temp})
                </option>
              ))}
            </select>
          </div>

          <div className="control-group">
            <label>🎯 Ocasión</label>
            <select value={occasion} onChange={(e) => setOccasion(e.target.value)}>
              {occasions.map(occ => (
                <option key={occ.id} value={occ.id}>
                  {occ.icon} {occ.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button className="generate-button" onClick={handleGenerate}>
          ✨ Generar Outfit
        </button>
      </div>

      {generatedOutfit && (
        <div className="outfit-result">
          <div className="outfit-header">
            <h2>Tu Outfit Sugerido</h2>
            <div className="outfit-confidence">
              Confianza: {generatedOutfit.confidence}%
            </div>
          </div>

          {generatedOutfit.items.length > 0 ? (
            <>
              <div className="outfit-grid">
                {generatedOutfit.items.map((item, index) => (
                  <div key={index} className="outfit-item">
                    <div className="outfit-item-image">
                      {item.image ? (
                        <img src={item.image} alt={item.name} />
                      ) : (
                        <div className="outfit-item-placeholder">👕</div>
                      )}
                    </div>
                    <div className="outfit-item-info">
                      <div className="outfit-item-name">{item.name}</div>
                      <div className="outfit-item-category">{item.category}</div>
                    </div>
                  </div>
                ))}
              </div>

              {colorAnalysis && (
                <div className="color-analysis">
                  <h3>🎨 Análisis de Colores</h3>
                  <div className="color-score">
                    Puntuación: {colorAnalysis.score}/100
                  </div>
                  <div className="color-feedback">
                    {colorAnalysis.feedback}
                  </div>
                  {colorAnalysis.recommendedColors && (
                    <div>
                      <strong>Colores recomendados:</strong>
                      <div className="recommended-colors">
                        {colorAnalysis.recommendedColors.map(color => (
                          <span key={color} className="color-chip">
                            {color}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="outfit-actions">
                <button className="outfit-action-btn save-outfit-btn" onClick={handleSaveOutfit}>
                  💾 Guardar Outfit
                </button>
                <button className="outfit-action-btn regenerate-btn" onClick={handleGenerate}>
                  🔄 Generar Otro
                </button>
              </div>
            </>
          ) : (
            <div className="no-outfit">
              <div className="no-outfit-icon">😔</div>
              <p>No se pudo generar un outfit con las condiciones seleccionadas.</p>
              <p>Intenta agregar más prendas o cambiar los filtros.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OutfitGenerator;
