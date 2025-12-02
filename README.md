# 👔 Smart Closet

**Organiza tu guardarropa con inteligencia artificial**

Smart Closet es una aplicación web moderna que te ayuda a gestionar tu ropa, crear outfits perfectos y preparar maletas inteligentes para tus viajes.

## ✨ Características Principales

### 📸 Captura y Organización
- **Toma fotos de tu ropa** o sube imágenes existentes
- **Categoriza automáticamente** por tipo, color, marca y talla
- **Etiqueta por ocasiones** (casual, trabajo, formal, fiesta, etc.)
- **Clasifica por clima** (caluroso, frío, lluvioso, etc.)

### 🎨 Generador de Outfits con IA
- **Sugerencias inteligentes** basadas en clima y ocasión
- **Análisis de combinación de colores** con puntuación
- **Recomendaciones de colores complementarios**
- **Guarda tus outfits favoritos** para acceso rápido

### 🧳 Maletas Inteligentes
- **Crea maletas personalizadas** para tus viajes
- **Sugerencias basadas en destino** y duración
- **Plantillas predefinidas** para diferentes tipos de viaje
- **Checklist automático** de prendas esenciales

### 💡 Consejos de Estilo
- **Análisis de guardarropa** con identificación de gaps
- **Tips personalizados por temporada**
- **Recomendaciones de moda** según tendencias
- **Guías de combinación** de colores y estilos

## 🚀 Inicio Rápido

### Instalación

1. **Clona o descarga el proyecto**
```bash
cd SmartCloset
```

2. **Instala las dependencias**
```bash
npm install
```

3. **Inicia la aplicación**
```bash
npm start
```

4. **Abre tu navegador** en `http://localhost:3000`

## 📱 Cómo Usar

### 1️⃣ Registro e Inicio de Sesión
- Crea una cuenta con tu nombre, email y contraseña
- Los datos se guardan localmente en tu navegador

### 2️⃣ Agregar Prendas
- Ve a "Agregar Ropa"
- Toma una foto con tu cámara o sube una imagen
- Completa los detalles: nombre, categoría, color, talla
- Selecciona ocasiones y clima adecuado
- Guarda la prenda

### 3️⃣ Organizar tu Closet
- Accede a "Mi Closet" para ver todas tus prendas
- Filtra por categoría o color
- Gestiona y elimina prendas según necesites

### 4️⃣ Generar Outfits
- Ve a "Generar Outfit"
- Selecciona el clima actual y la ocasión
- Obtén sugerencias instantáneas con análisis de colores
- Guarda tus combinaciones favoritas

### 5️⃣ Preparar Maletas
- Accede a "Maletas"
- Crea una nueva maleta con destino y duración
- Recibe sugerencias inteligentes de qué empacar
- Usa como checklist para tu viaje

## 🎯 Funcionalidades Detalladas

### Categorías de Ropa
- 👕 Blusas/Camisas
- 👖 Pantalones
- 👗 Vestidos
- 🩱 Faldas
- 🧥 Chaquetas
- 👞 Zapatos
- 👜 Accesorios
- 👟 Ropa deportiva

### Ocasiones Soportadas
- 😊 Casual
- 💼 Trabajo
- 🎩 Formal
- ⚽ Deportivo
- 🎉 Fiesta
- 💕 Cita
- 🏖️ Playa
- ❄️ Invierno

### Condiciones Climáticas
- ☀️ Caluroso (25°C+)
- 🌤️ Cálido (20-25°C)
- ⛅ Templado (15-20°C)
- 🌥️ Fresco (10-15°C)
- 🌨️ Frío (0-10°C)
- 🌧️ Lluvioso

## 🤖 Inteligencia Artificial

### Algoritmo de Generación de Outfits
1. **Filtrado inteligente** por clima y ocasión
2. **Selección aleatoria** de prendas compatibles
3. **Análisis de combinación** de colores
4. **Puntuación de confianza** de la recomendación

### Análisis de Colores
- Teoría del color aplicada
- Colores complementarios y análogos
- Puntuación de armonía cromática
- Sugerencias de mejora

### Recomendaciones Personalizadas
- Análisis de tu guardarropa actual
- Identificación de piezas faltantes
- Tips según temporada
- Consejos de estilo personalizados

## 🔒 Privacidad y Seguridad

- **Almacenamiento local**: Todos tus datos se guardan en tu navegador
- **Sin servidores externos**: Las fotos nunca salen de tu dispositivo
- **Control total**: Puedes eliminar tus datos en cualquier momento
- **Sin tracking**: No se recopila información personal

## 💻 Tecnologías Utilizadas

- **React 18** - Framework UI
- **React Router** - Navegación
- **LocalStorage** - Persistencia de datos
- **CSS3** - Estilos modernos
- **MediaDevices API** - Acceso a cámara
- **FileReader API** - Manejo de imágenes

## 📋 Scripts Disponibles

```bash
# Iniciar en modo desarrollo
npm start

# Compilar para producción
npm run build

# Ejecutar tests
npm test
```

## 🎨 Personalización

### Colores del Tema
La aplicación usa un esquema de colores morado-azul. Puedes personalizarlo editando:
- `src/index.css` - Estilos globales
- Variables de color en cada componente

### Agregar Categorías
Edita `src/data/closetData.js` para agregar más:
- Categorías de ropa
- Colores
- Ocasiones
- Condiciones climáticas

## 🐛 Solución de Problemas

### La cámara no funciona
- Verifica los permisos del navegador
- Usa HTTPS o localhost
- Prueba con la opción de subir archivo

### Los datos no se guardan
- Asegúrate de que LocalStorage esté habilitado
- Verifica que no estés en modo incógnito
- Limpia la caché si hay problemas

### La aplicación está lenta
- Reduce el tamaño de las fotos
- Elimina prendas que no uses
- Limpia el almacenamiento del navegador

## 🚀 Próximas Funcionalidades

- [ ] Exportar/importar datos
- [ ] Compartir outfits
- [ ] Estadísticas de uso
- [ ] Integración con APIs del clima
- [ ] Modo oscuro
- [ ] App móvil nativa
- [ ] Reconocimiento automático de prendas con IA

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Si tienes ideas o mejoras:

1. Haz un fork del proyecto
2. Crea una rama para tu feature
3. Realiza tus cambios
4. Envía un pull request

## 📧 Contacto

Para preguntas, sugerencias o reportes de bugs, abre un issue en el repositorio.

---

**¡Disfruta organizando tu guardarropa con Smart Closet!** 👔✨
