import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCloset } from '../context/ClosetContext';
import AIStyleService from '../services/AIStyleService';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const { clothing, outfits, suitcases } = useCloset();

  const tips = AIStyleService.getPersonalizedTips({}, 'spring');
  const wardrobeAnalysis = AIStyleService.analyzeWardrobe(clothing);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-welcome">
          ¡Hola, {user?.name}! 👋
        </h1>
        <p className="dashboard-subtitle">
          Organiza tu guardarropa de manera inteligente
        </p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">👗</div>
          <div className="stat-info">
            <div className="stat-number">{clothing.length}</div>
            <div className="stat-label">Prendas en tu closet</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✨</div>
          <div className="stat-info">
            <div className="stat-number">{outfits.length}</div>
            <div className="stat-label">Outfits guardados</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🧳</div>
          <div className="stat-info">
            <div className="stat-number">{suitcases.length}</div>
            <div className="stat-label">Maletas creadas</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <div className="stat-number">{Object.keys(wardrobeAnalysis.byCategory).length}</div>
            <div className="stat-label">Categorías</div>
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/add-clothing" className="action-card">
          <div className="action-icon">📸</div>
          <h3 className="action-title">Agregar Ropa</h3>
          <p className="action-description">
            Toma una foto de tu prenda y agrégala a tu guardarropa
          </p>
        </Link>

        <Link to="/outfit-generator" className="action-card">
          <div className="action-icon">✨</div>
          <h3 className="action-title">Generar Outfit</h3>
          <p className="action-description">
            Deja que la IA te sugiera el outfit perfecto para hoy
          </p>
        </Link>

        <Link to="/my-closet" className="action-card">
          <div className="action-icon">👔</div>
          <h3 className="action-title">Ver Mi Closet</h3>
          <p className="action-description">
            Explora y gestiona todas tus prendas organizadas
          </p>
        </Link>

        <Link to="/suitcase" className="action-card">
          <div className="action-icon">🧳</div>
          <h3 className="action-title">Preparar Maleta</h3>
          <p className="action-description">
            Crea maletas inteligentes para tus viajes
          </p>
        </Link>
      </div>

      <div className="dashboard-tips">
        <h2 className="tips-header">
          💡 Consejos de Estilo
        </h2>
        <div className="tips-list">
          {tips.slice(0, 4).map((tip, index) => (
            <div key={index} className="tip-item">
              <div className="tip-type">{tip.type}</div>
              <div className="tip-text">{tip.text}</div>
            </div>
          ))}
        </div>
      </div>

      {wardrobeAnalysis.recommendations.length > 0 && (
        <div className="dashboard-tips">
          <h2 className="tips-header">
            🎯 Recomendaciones Personalizadas
          </h2>
          <div className="tips-list">
            {wardrobeAnalysis.recommendations.map((rec, index) => (
              <div key={index} className="tip-item">
                <div className="tip-type">Recomendación</div>
                <div className="tip-text">{rec}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
