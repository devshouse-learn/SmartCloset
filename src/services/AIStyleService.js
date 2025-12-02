import { styleRecommendations, colors } from '../data/closetData';

// Servicio de IA para recomendaciones de estilo
class AIStyleService {
  
  // Generar outfit basado en clima y ocasión
  generateOutfit(clothing, weather, occasion) {
    if (!clothing || clothing.length === 0) {
      return null;
    }

    const filteredClothing = this.filterByWeatherAndOccasion(clothing, weather, occasion);
    
    if (filteredClothing.length === 0) {
      return this.generateBasicOutfit(clothing);
    }

    // Seleccionar prendas aleatorias de cada categoría
    const top = this.selectItem(filteredClothing, 'tops');
    const bottom = this.selectItem(filteredClothing, ['pants', 'skirts', 'dresses']);
    const shoes = this.selectItem(filteredClothing, 'shoes');
    const jacket = weather === 'cold' || weather === 'cool' 
      ? this.selectItem(filteredClothing, 'jackets') 
      : null;
    const accessory = this.selectItem(filteredClothing, 'accessories');

    return {
      items: [top, bottom, shoes, jacket, accessory].filter(Boolean),
      weather,
      occasion,
      confidence: this.calculateConfidence(filteredClothing.length)
    };
  }

  // Filtrar ropa por clima y ocasión
  filterByWeatherAndOccasion(clothing, weather, occasion) {
    return clothing.filter(item => {
      const weatherMatch = this.matchesWeather(item, weather);
      const occasionMatch = this.matchesOccasion(item, occasion);
      return weatherMatch && occasionMatch;
    });
  }

  // Verificar si la prenda coincide con el clima
  matchesWeather(item, weather) {
    if (!item.weather || item.weather.length === 0) return true;
    return item.weather.includes(weather);
  }

  // Verificar si la prenda coincide con la ocasión
  matchesOccasion(item, occasion) {
    if (!item.occasions || item.occasions.length === 0) return true;
    return item.occasions.includes(occasion);
  }

  // Seleccionar un item aleatorio de una categoría
  selectItem(clothing, category) {
    const categories = Array.isArray(category) ? category : [category];
    const items = clothing.filter(item => categories.includes(item.category));
    
    if (items.length === 0) return null;
    
    return items[Math.floor(Math.random() * items.length)];
  }

  // Generar outfit básico sin filtros
  generateBasicOutfit(clothing) {
    const top = this.selectItem(clothing, 'tops');
    const bottom = this.selectItem(clothing, ['pants', 'skirts']);
    const shoes = this.selectItem(clothing, 'shoes');

    return {
      items: [top, bottom, shoes].filter(Boolean),
      weather: 'any',
      occasion: 'casual',
      confidence: 50
    };
  }

  // Calcular confianza de la recomendación
  calculateConfidence(itemsCount) {
    if (itemsCount > 20) return 95;
    if (itemsCount > 10) return 85;
    if (itemsCount > 5) return 75;
    return 60;
  }

  // Obtener combinaciones de colores recomendadas
  getColorRecommendations(primaryColor) {
    const complementary = styleRecommendations.color_matching.complementary;
    return complementary[primaryColor] || ['white', 'black', 'gray'];
  }

  // Analizar combinación de colores
  analyzeColorCombination(outfit) {
    if (!outfit || !outfit.items || outfit.items.length < 2) {
      return { score: 0, feedback: 'Necesitas más prendas para analizar' };
    }

    const colors = outfit.items
      .map(item => item.color)
      .filter(Boolean);

    if (colors.length < 2) {
      return { score: 70, feedback: 'Combinación neutral' };
    }

    // Verificar si los colores combinan bien
    const primaryColor = colors[0];
    const recommendedColors = this.getColorRecommendations(primaryColor);
    
    const matchingColors = colors.slice(1).filter(color => 
      recommendedColors.includes(color) || color === primaryColor
    );

    const score = (matchingColors.length / (colors.length - 1)) * 100;

    let feedback = '';
    if (score >= 80) {
      feedback = '¡Excelente combinación de colores!';
    } else if (score >= 60) {
      feedback = 'Buena combinación, muy balanceada';
    } else if (score >= 40) {
      feedback = 'Combinación aceptable, pero puedes mejorar';
    } else {
      feedback = 'Te recomendamos revisar la combinación de colores';
    }

    return { score: Math.round(score), feedback, recommendedColors };
  }

  // Sugerencias de estilo personalizadas
  getPersonalizedTips(userPreferences, season = 'spring') {
    const tips = [];
    
    // Tips por temporada
    const seasonalTips = styleRecommendations.seasonal_tips[season] || [];
    tips.push(...seasonalTips.map(tip => ({ type: 'seasonal', text: tip })));

    // Tips generales
    tips.push(
      { type: 'general', text: 'Invierte en piezas básicas de calidad' },
      { type: 'general', text: 'Los accesorios pueden transformar un outfit' },
      { type: 'general', text: 'Conoce tu paleta de colores personal' },
      { type: 'general', text: 'La confianza es el mejor accesorio' }
    );

    return tips;
  }

  // Análisis de guardarropa
  analyzeWardrobe(clothing) {
    const analysis = {
      totalItems: clothing.length,
      byCategory: {},
      byColor: {},
      mostUsed: [],
      gaps: [],
      recommendations: []
    };

    // Contar por categoría
    clothing.forEach(item => {
      analysis.byCategory[item.category] = (analysis.byCategory[item.category] || 0) + 1;
      analysis.byColor[item.color] = (analysis.byColor[item.color] || 0) + 1;
    });

    // Identificar gaps
    const essentialCategories = ['tops', 'pants', 'shoes', 'jackets'];
    essentialCategories.forEach(category => {
      const count = analysis.byCategory[category] || 0;
      if (count < 3) {
        analysis.gaps.push({
          category,
          message: `Considera agregar más ${category}`
        });
      }
    });

    // Recomendaciones
    if (clothing.length < 10) {
      analysis.recommendations.push('Construye un guardarropa básico con piezas versátiles');
    }
    if (!analysis.byColor['black'] && !analysis.byColor['white']) {
      analysis.recommendations.push('Agrega piezas en colores neutros (negro, blanco, gris)');
    }

    return analysis;
  }

  // Generar sugerencias para maleta
  suggestSuitcaseItems(destination, duration, activities) {
    const suggestions = {
      essentials: [],
      clothing: [],
      accessories: []
    };

    // Esenciales siempre
    suggestions.essentials = [
      'Ropa interior (suficiente para cada día)',
      'Artículos de higiene personal',
      'Documentos importantes'
    ];

    // Ropa según duración
    const daysCount = parseInt(duration) || 3;
    suggestions.clothing = [
      `${daysCount} mudas de ropa superior`,
      `${Math.ceil(daysCount / 2)} pantalones/faldas`,
      `${Math.min(daysCount, 3)} pares de zapatos`,
      '1 prenda abrigadora'
    ];

    // Accesorios según actividades
    if (activities.includes('sport')) {
      suggestions.accessories.push('Ropa deportiva', 'Tenis deportivos');
    }
    if (activities.includes('formal')) {
      suggestions.accessories.push('Vestido/traje formal', 'Zapatos elegantes');
    }
    if (activities.includes('beach')) {
      suggestions.accessories.push('Traje de baño', 'Sandalias', 'Protector solar');
    }

    return suggestions;
  }
}

export default new AIStyleService();
