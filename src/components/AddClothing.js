import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCloset } from '../context/ClosetContext';
import { clothingCategories, colors, occasions, weatherConditions } from '../data/closetData';
import './AddClothing.css';

const AddClothing = () => {
  const navigate = useNavigate();
  const { saveClothing } = useCloset();
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [success, setSuccess] = useState(false);
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);
  const streamRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    color: '',
    brand: '',
    size: '',
    notes: '',
    occasions: [],
    weather: []
  });

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
      setShowCamera(true);
    } catch (err) {
      alert('No se pudo acceder a la cámara. Por favor, verifica los permisos.');
      console.error('Error accessing camera:', err);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoRef.current, 0, 0);
      const imageData = canvas.toDataURL('image/jpeg');
      setCapturedImage(imageData);
      stopCamera();
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setShowCamera(false);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCapturedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (e, field) => {
    const { value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [field]: checked
        ? [...prev[field], value]
        : prev[field].filter(item => item !== value)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.category) {
      alert('Por favor completa al menos el nombre y la categoría');
      return;
    }

    const newClothing = {
      ...formData,
      image: capturedImage,
      createdAt: new Date().toISOString()
    };

    saveClothing(newClothing);
    setSuccess(true);

    // Reset form
    setTimeout(() => {
      setFormData({
        name: '',
        category: '',
        color: '',
        brand: '',
        size: '',
        notes: '',
        occasions: [],
        weather: []
      });
      setCapturedImage(null);
      setSuccess(false);
      navigate('/my-closet');
    }, 2000);
  };

  return (
    <div className="add-clothing-container">
      <div className="add-clothing-card">
        <div className="add-clothing-header">
          <h1 className="add-clothing-title">📸 Agregar Prenda</h1>
          <p className="add-clothing-subtitle">
            Toma una foto o sube una imagen de tu prenda
          </p>
        </div>

        {success && (
          <div className="success-message">
            ✅ ¡Prenda agregada exitosamente!
          </div>
        )}

        <div className="camera-section">
          <div className="camera-preview">
            {showCamera ? (
              <video ref={videoRef} autoPlay playsInline />
            ) : capturedImage ? (
              <img src={capturedImage} alt="Captured" />
            ) : (
              <div className="camera-placeholder">📷</div>
            )}
          </div>

          <div className="camera-buttons">
            {!showCamera && !capturedImage && (
              <>
                <button 
                  className="camera-button camera-button-primary"
                  onClick={startCamera}
                >
                  📸 Usar Cámara
                </button>
                <button 
                  className="camera-button camera-button-secondary"
                  onClick={() => fileInputRef.current?.click()}
                >
                  📁 Subir Archivo
                </button>
              </>
            )}

            {showCamera && (
              <>
                <button 
                  className="camera-button camera-button-primary"
                  onClick={capturePhoto}
                >
                  📸 Capturar
                </button>
                <button 
                  className="camera-button camera-button-secondary"
                  onClick={stopCamera}
                >
                  ❌ Cancelar
                </button>
              </>
            )}

            {capturedImage && !showCamera && (
              <button 
                className="camera-button camera-button-secondary"
                onClick={() => setCapturedImage(null)}
              >
                🔄 Tomar otra foto
              </button>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="file-input"
            onChange={handleFileSelect}
          />
        </div>

        <form className="clothing-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Nombre de la prenda *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Ej: Camisa blanca"
                required
              />
            </div>

            <div className="form-group">
              <label>Categoría *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Selecciona una categoría</option>
                {clothingCategories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.icon} {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Color</label>
              <select
                name="color"
                value={formData.color}
                onChange={handleChange}
              >
                <option value="">Selecciona un color</option>
                {colors.map(color => (
                  <option key={color.id} value={color.id}>
                    {color.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Marca</label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                placeholder="Marca (opcional)"
              />
            </div>

            <div className="form-group">
              <label>Talla</label>
              <input
                type="text"
                name="size"
                value={formData.size}
                onChange={handleChange}
                placeholder="XS, S, M, L, XL..."
              />
            </div>
          </div>

          <div className="form-group">
            <label>Ocasiones</label>
            <div className="checkbox-group">
              {occasions.map(occasion => (
                <label key={occasion.id} className="checkbox-item">
                  <input
                    type="checkbox"
                    value={occasion.id}
                    checked={formData.occasions.includes(occasion.id)}
                    onChange={(e) => handleCheckboxChange(e, 'occasions')}
                  />
                  <span>{occasion.icon} {occasion.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Clima adecuado</label>
            <div className="checkbox-group">
              {weatherConditions.map(weather => (
                <label key={weather.id} className="checkbox-item">
                  <input
                    type="checkbox"
                    value={weather.id}
                    checked={formData.weather.includes(weather.id)}
                    onChange={(e) => handleCheckboxChange(e, 'weather')}
                  />
                  <span>{weather.icon} {weather.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Notas adicionales</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Agrega cualquier detalle adicional..."
            />
          </div>

          <button type="submit" className="submit-button">
            ✅ Guardar Prenda
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddClothing;
