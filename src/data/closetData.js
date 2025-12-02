// Categorías de ropa
export const clothingCategories = [
  { id: 'tops', name: 'Blusas/Camisas', icon: '👕' },
  { id: 'pants', name: 'Pantalones', icon: '👖' },
  { id: 'dresses', name: 'Vestidos', icon: '👗' },
  { id: 'skirts', name: 'Faldas', icon: '🩱' },
  { id: 'jackets', name: 'Chaquetas', icon: '🧥' },
  { id: 'shoes', name: 'Zapatos', icon: '👞' },
  { id: 'accessories', name: 'Accesorios', icon: '👜' },
  { id: 'sportswear', name: 'Deportiva', icon: '👟' }
];

// Colores disponibles
export const colors = [
  { id: 'black', name: 'Negro', hex: '#000000' },
  { id: 'white', name: 'Blanco', hex: '#FFFFFF' },
  { id: 'gray', name: 'Gris', hex: '#808080' },
  { id: 'red', name: 'Rojo', hex: '#FF0000' },
  { id: 'blue', name: 'Azul', hex: '#0000FF' },
  { id: 'green', name: 'Verde', hex: '#00FF00' },
  { id: 'yellow', name: 'Amarillo', hex: '#FFFF00' },
  { id: 'pink', name: 'Rosa', hex: '#FFC0CB' },
  { id: 'purple', name: 'Morado', hex: '#800080' },
  { id: 'brown', name: 'Café', hex: '#A52A2A' },
  { id: 'beige', name: 'Beige', hex: '#F5F5DC' },
  { id: 'navy', name: 'Azul Marino', hex: '#000080' }
];

// Tipos de ocasión
export const occasions = [
  { id: 'casual', name: 'Casual', icon: '😊' },
  { id: 'work', name: 'Trabajo', icon: '💼' },
  { id: 'formal', name: 'Formal', icon: '🎩' },
  { id: 'sport', name: 'Deportivo', icon: '⚽' },
  { id: 'party', name: 'Fiesta', icon: '🎉' },
  { id: 'date', name: 'Cita', icon: '💕' },
  { id: 'beach', name: 'Playa', icon: '🏖️' },
  { id: 'winter', name: 'Invierno', icon: '❄️' }
];

// Estilos de moda
export const fashionStyles = [
  { id: 'casual', name: 'Casual', description: 'Cómodo y relajado' },
  { id: 'elegant', name: 'Elegante', description: 'Sofisticado y refinado' },
  { id: 'sporty', name: 'Deportivo', description: 'Activo y funcional' },
  { id: 'bohemian', name: 'Bohemio', description: 'Libre y artístico' },
  { id: 'classic', name: 'Clásico', description: 'Atemporal y tradicional' },
  { id: 'trendy', name: 'Moderno', description: 'A la última moda' },
  { id: 'minimalist', name: 'Minimalista', description: 'Simple y limpio' },
  { id: 'vintage', name: 'Vintage', description: 'Retro y nostálgico' }
];

// Condiciones climáticas
export const weatherConditions = [
  { id: 'hot', name: 'Caluroso', temp: '25°C+', icon: '☀️' },
  { id: 'warm', name: 'Cálido', temp: '20-25°C', icon: '🌤️' },
  { id: 'mild', name: 'Templado', temp: '15-20°C', icon: '⛅' },
  { id: 'cool', name: 'Fresco', temp: '10-15°C', icon: '🌥️' },
  { id: 'cold', name: 'Frío', temp: '0-10°C', icon: '🌨️' },
  { id: 'rainy', name: 'Lluvioso', temp: 'Variable', icon: '🌧️' }
];

// Consejos de estilo por IA
export const styleRecommendations = {
  color_matching: {
    complementary: {
      'blue': ['orange', 'yellow', 'white'],
      'red': ['white', 'black', 'beige'],
      'green': ['brown', 'beige', 'white'],
      'black': ['white', 'red', 'yellow', 'pink'],
      'white': ['black', 'blue', 'red', 'navy'],
      'gray': ['pink', 'yellow', 'blue', 'red']
    }
  },
  body_types: [
    {
      type: 'Reloj de arena',
      tips: ['Resalta tu cintura', 'Vestidos entallados', 'Cinturones']
    },
    {
      type: 'Triángulo',
      tips: ['Colores claros arriba', 'Pantalones oscuros', 'Escotes llamativos']
    },
    {
      type: 'Triángulo invertido',
      tips: ['Pantalones con volumen', 'Tops simples', 'Faldas plisadas']
    },
    {
      type: 'Rectángulo',
      tips: ['Crea curvas', 'Cinturones', 'Capas y texturas']
    }
  ],
  seasonal_tips: {
    spring: ['Colores pasteles', 'Capas ligeras', 'Florales'],
    summer: ['Colores brillantes', 'Telas ligeras', 'Sandalias'],
    fall: ['Tonos tierra', 'Capas', 'Botas'],
    winter: ['Colores oscuros', 'Abrigos', 'Accesorios cálidos']
  }
};

// Plantillas de maletas predefinidas
export const suitcaseTemplates = [
  {
    id: 'weekend',
    name: 'Fin de semana',
    duration: '2-3 días',
    items: [
      { category: 'tops', quantity: 3 },
      { category: 'pants', quantity: 2 },
      { category: 'shoes', quantity: 2 },
      { category: 'accessories', quantity: 3 }
    ]
  },
  {
    id: 'week_vacation',
    name: 'Vacaciones (1 semana)',
    duration: '7 días',
    items: [
      { category: 'tops', quantity: 7 },
      { category: 'pants', quantity: 4 },
      { category: 'dresses', quantity: 2 },
      { category: 'shoes', quantity: 3 },
      { category: 'accessories', quantity: 5 }
    ]
  },
  {
    id: 'business',
    name: 'Viaje de negocios',
    duration: '3-5 días',
    items: [
      { category: 'tops', quantity: 4 },
      { category: 'pants', quantity: 3 },
      { category: 'jackets', quantity: 1 },
      { category: 'shoes', quantity: 2 },
      { category: 'accessories', quantity: 3 }
    ]
  }
];
