import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ClosetProvider } from './context/ClosetContext';
import Auth from './components/Auth';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import AddClothing from './components/AddClothing';
import MyCloset from './components/MyCloset';
import OutfitGenerator from './components/OutfitGenerator';
import SavedOutfits from './components/SavedOutfits';
import Suitcase from './components/Suitcase';
import Settings from './components/Settings';
import './App.css';

// Componente para proteger rutas
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      fontSize: '24px'
    }}>
      Cargando...
    </div>;
  }
  
  return isAuthenticated ? children : <Navigate to="/auth" />;
};

// Componente principal de la aplicación
const AppContent = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="app">
      {isAuthenticated && <Navbar />}
      
      <div className="app-content">
        <Routes>
          <Route path="/auth" element={
            isAuthenticated ? <Navigate to="/" /> : <Auth />
          } />
          
          <Route path="/" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/add-clothing" element={
            <ProtectedRoute>
              <AddClothing />
            </ProtectedRoute>
          } />
          
          <Route path="/my-closet" element={
            <ProtectedRoute>
              <MyCloset />
            </ProtectedRoute>
          } />
          
          <Route path="/outfit-generator" element={
            <ProtectedRoute>
              <OutfitGenerator />
            </ProtectedRoute>
          } />
          
          <Route path="/saved-outfits" element={
            <ProtectedRoute>
              <SavedOutfits />
            </ProtectedRoute>
          } />
          
          <Route path="/suitcase" element={
            <ProtectedRoute>
              <Suitcase />
            </ProtectedRoute>
          } />
          
          <Route path="/settings" element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <ClosetProvider>
          <AppContent />
        </ClosetProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
