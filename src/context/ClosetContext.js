import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const ClosetContext = createContext();

export const useCloset = () => {
  const context = useContext(ClosetContext);
  if (!context) {
    throw new Error('useCloset debe usarse dentro de un ClosetProvider');
  }
  return context;
};

export const ClosetProvider = ({ children }) => {
  const { user } = useAuth();
  const [clothing, setClothing] = useState([]);
  const [outfits, setOutfits] = useState([]);
  const [suitcases, setSuitcases] = useState([]);

  // Cargar datos del usuario
  useEffect(() => {
    if (user) {
      const userClothing = JSON.parse(localStorage.getItem(`clothing_${user.id}`) || '[]');
      const userOutfits = JSON.parse(localStorage.getItem(`outfits_${user.id}`) || '[]');
      const userSuitcases = JSON.parse(localStorage.getItem(`suitcases_${user.id}`) || '[]');
      
      setClothing(userClothing);
      setOutfits(userOutfits);
      setSuitcases(userSuitcases);
    } else {
      setClothing([]);
      setOutfits([]);
      setSuitcases([]);
    }
  }, [user]);

  // Guardar ropa
  const saveClothing = (item) => {
    const newItem = {
      id: Date.now(),
      ...item,
      createdAt: new Date().toISOString()
    };
    const updatedClothing = [...clothing, newItem];
    setClothing(updatedClothing);
    localStorage.setItem(`clothing_${user.id}`, JSON.stringify(updatedClothing));
    return newItem;
  };

  // Eliminar ropa
  const deleteClothing = (id) => {
    const updatedClothing = clothing.filter(item => item.id !== id);
    setClothing(updatedClothing);
    localStorage.setItem(`clothing_${user.id}`, JSON.stringify(updatedClothing));
  };

  // Actualizar ropa
  const updateClothing = (id, updates) => {
    const updatedClothing = clothing.map(item => 
      item.id === id ? { ...item, ...updates } : item
    );
    setClothing(updatedClothing);
    localStorage.setItem(`clothing_${user.id}`, JSON.stringify(updatedClothing));
  };

  // Guardar outfit
  const saveOutfit = (outfit) => {
    const newOutfit = {
      id: Date.now(),
      ...outfit,
      createdAt: new Date().toISOString()
    };
    const updatedOutfits = [...outfits, newOutfit];
    setOutfits(updatedOutfits);
    localStorage.setItem(`outfits_${user.id}`, JSON.stringify(updatedOutfits));
    return newOutfit;
  };

  // Eliminar outfit
  const deleteOutfit = (id) => {
    const updatedOutfits = outfits.filter(outfit => outfit.id !== id);
    setOutfits(updatedOutfits);
    localStorage.setItem(`outfits_${user.id}`, JSON.stringify(updatedOutfits));
  };

  // Guardar maleta
  const saveSuitcase = (suitcase) => {
    const newSuitcase = {
      id: Date.now(),
      ...suitcase,
      createdAt: new Date().toISOString()
    };
    const updatedSuitcases = [...suitcases, newSuitcase];
    setSuitcases(updatedSuitcases);
    localStorage.setItem(`suitcases_${user.id}`, JSON.stringify(updatedSuitcases));
    return newSuitcase;
  };

  // Eliminar maleta
  const deleteSuitcase = (id) => {
    const updatedSuitcases = suitcases.filter(suitcase => suitcase.id !== id);
    setSuitcases(updatedSuitcases);
    localStorage.setItem(`suitcases_${user.id}`, JSON.stringify(updatedSuitcases));
  };

  // Actualizar maleta
  const updateSuitcase = (id, updates) => {
    const updatedSuitcases = suitcases.map(suitcase => 
      suitcase.id === id ? { ...suitcase, ...updates } : suitcase
    );
    setSuitcases(updatedSuitcases);
    localStorage.setItem(`suitcases_${user.id}`, JSON.stringify(updatedSuitcases));
  };

  const value = {
    clothing,
    outfits,
    suitcases,
    saveClothing,
    deleteClothing,
    updateClothing,
    saveOutfit,
    deleteOutfit,
    saveSuitcase,
    deleteSuitcase,
    updateSuitcase
  };

  return (
    <ClosetContext.Provider value={value}>
      {children}
    </ClosetContext.Provider>
  );
};
