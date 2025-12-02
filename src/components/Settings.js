import React from 'react';
import './Dashboard.css';

const Settings = () => {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-welcome">⚙️ Configuración y Ayuda</h1>
        <p className="dashboard-subtitle">
          Información útil sobre Smart Closet
        </p>
      </div>

      <div className="dashboard-tips">
        <h2 className="tips-header">
          📖 Cómo usar Smart Closet
        </h2>
        <div className="tips-list">
          <div className="tip-item">
            <div className="tip-type">Paso 1</div>
            <div className="tip-text">
              <strong>Agregar Ropa:</strong> Usa la cámara o sube fotos de tus prendas.
              Categorízalas por tipo, color, ocasión y clima.
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-type">Paso 2</div>
            <div className="tip-text">
              <strong>Organizar tu Closet:</strong> Revisa todas tus prendas en "Mi Closet".
              Filtra por categoría o color para encontrar lo que necesitas.
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-type">Paso 3</div>
            <div className="tip-text">
              <strong>Generar Outfits:</strong> Selecciona el clima y la ocasión, y deja que 
              la IA te sugiera combinaciones perfectas basadas en tu guardarropa.
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-type">Paso 4</div>
            <div className="tip-text">
              <strong>Guardar Favoritos:</strong> Guarda tus outfits favoritos para acceder 
              rápidamente a ellos cuando lo necesites.
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-type">Paso 5</div>
            <div className="tip-text">
              <strong>Preparar Maletas:</strong> Crea maletas para tus viajes y recibe 
              sugerencias inteligentes sobre qué empacar.
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-tips">
        <h2 className="tips-header">
          💡 Consejos para aprovechar al máximo
        </h2>
        <div className="tips-list">
          <div className="tip-item">
            <div className="tip-text">
              📸 Toma fotos claras de tus prendas con buena iluminación
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-text">
              🏷️ Agrega detalles como marca, talla y ocasiones para mejores recomendaciones
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-text">
              🌈 El análisis de colores te ayuda a crear combinaciones armoniosas
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-text">
              ✨ Entre más prendas agregues, mejores serán las sugerencias de outfits
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-text">
              🧳 Usa las plantillas de maletas como guía para no olvidar nada importante
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-tips">
        <h2 className="tips-header">
          🎨 Funciones de IA
        </h2>
        <div className="tips-list">
          <div className="tip-item">
            <div className="tip-text">
              <strong>Generación de Outfits:</strong> Algoritmo inteligente que combina 
              prendas según clima, ocasión y compatibilidad de colores.
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-text">
              <strong>Análisis de Colores:</strong> Evalúa las combinaciones de colores 
              y sugiere alternativas basadas en teoría del color.
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-text">
              <strong>Análisis de Guardarropa:</strong> Identifica gaps en tu closet y 
              sugiere piezas que podrían complementar tu colección.
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-text">
              <strong>Sugerencias de Maletas:</strong> Recomendaciones personalizadas 
              basadas en destino, duración y actividades planeadas.
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-text">
              <strong>Consejos de Estilo:</strong> Tips personalizados según temporada 
              y tendencias actuales de moda.
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-tips">
        <h2 className="tips-header">
          🔒 Privacidad y Datos
        </h2>
        <div className="tips-list">
          <div className="tip-item">
            <div className="tip-text">
              Todos tus datos se guardan localmente en tu navegador (LocalStorage)
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-text">
              Las fotos de tus prendas nunca se envían a servidores externos
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-text">
              Puedes exportar o eliminar tus datos en cualquier momento
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-tips">
        <h2 className="tips-header">
          ℹ️ Información del Proyecto
        </h2>
        <div className="tips-list">
          <div className="tip-item">
            <div className="tip-text">
              <strong>Versión:</strong> 1.0.0
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-text">
              <strong>Tecnologías:</strong> React, LocalStorage, IA para análisis de estilo
            </div>
          </div>

          <div className="tip-item">
            <div className="tip-text">
              <strong>Funcionalidades:</strong> Gestión de guardarropa, generación de outfits,
              análisis de colores, maletas inteligentes, consejos de estilo
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
