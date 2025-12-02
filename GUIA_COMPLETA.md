# 🎯 GUÍA COMPLETA - Smart Closet

## 📋 Índice

1. [Introducción](#introducción)
2. [Instalación](#instalación)
3. [Primeros Pasos](#primeros-pasos)
4. [Funcionalidades](#funcionalidades)
5. [Consejos Avanzados](#consejos-avanzados)
6. [Solución de Problemas](#solución-de-problemas)

---

## 🌟 Introducción

### ¿Qué hace Smart Closet?

Smart Closet es tu asistente personal de moda que combina:

- **Organización Digital** - Digitaliza tu guardarropa completo
- **Inteligencia Artificial** - Genera outfits perfectos automáticamente
- **Análisis de Estilo** - Evalúa combinaciones de colores
- **Planificación de Viajes** - Crea maletas inteligentes

### Beneficios Principales

✅ **Ahorra Tiempo** - Decide qué ponerte en segundos
✅ **Optimiza tu Ropa** - Descubre combinaciones que no habías considerado
✅ **Nunca Olvides Nada** - Maletas inteligentes para viajes
✅ **Mejora tu Estilo** - Consejos personalizados de moda
✅ **100% Privado** - Tus datos nunca salen de tu dispositivo

---

## 💻 Instalación

### Requisitos del Sistema

- **Node.js** v14 o superior
- **npm** v6 o superior
- **Navegador moderno** (Chrome, Firefox, Safari, Edge)
- **Cámara** (opcional, para captura directa)

### Verificar Requisitos

```bash
node --version  # Debe ser v14+
npm --version   # Debe ser v6+
```

### Pasos de Instalación

1. **Navegar al proyecto**
```bash
cd /Users/macmini/Documents/Devshouse/SmartCloset
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar la aplicación**
```bash
npm start
```

O usa el script de inicio:
```bash
./start.sh
```

4. **Abrir en navegador**
La app se abrirá automáticamente en: `http://localhost:3000`

---

## 🚀 Primeros Pasos

### 1. Crear tu Cuenta

1. Al abrir la app verás la pantalla de autenticación
2. Haz clic en "Regístrate"
3. Completa:
   - **Nombre**: Tu nombre completo
   - **Email**: Tu correo electrónico
   - **Contraseña**: Mínimo 6 caracteres
4. Haz clic en "Registrarse"

**Nota**: Los datos se guardan localmente en tu navegador.

### 2. Dashboard Principal

Tras iniciar sesión verás:

- **Estadísticas**: Prendas, outfits, maletas
- **Acciones Rápidas**: Botones para funciones principales
- **Consejos de Estilo**: Tips personalizados
- **Recomendaciones**: Sugerencias de IA

### 3. Agregar tu Primera Prenda

**Opción A: Usar la Cámara**

1. Ve a "📸 Agregar Ropa"
2. Haz clic en "Usar Cámara"
3. Permite permisos de cámara
4. Enfoca la prenda con buena luz
5. Haz clic en "Capturar"

**Opción B: Subir Archivo**

1. Ve a "📸 Agregar Ropa"
2. Haz clic en "Subir Archivo"
3. Selecciona una foto de tu galería
4. Confirma la selección

**Completar Información**

- **Nombre** (Requerido): Ej. "Camisa blanca de algodón"
- **Categoría** (Requerido): Tops, Pantalones, Vestidos, etc.
- **Color**: Selecciona el color principal
- **Marca**: Nombre de la marca (opcional)
- **Talla**: Tu talla (XS, S, M, L, XL, etc.)
- **Ocasiones**: Marca todas las que apliquen
  - Casual, Trabajo, Formal, Fiesta, etc.
- **Clima**: Marca condiciones adecuadas
  - Caluroso, Frío, Lluvioso, etc.
- **Notas**: Cualquier detalle adicional

### 4. Organizar tu Closet

1. Ve a "👔 Mi Closet"
2. Verás todas tus prendas en tarjetas
3. Usa los filtros:
   - **Por Categoría**: Solo tops, pantalones, etc.
   - **Por Color**: Solo prendas de un color específico
4. Haz clic en cualquier prenda para ver detalles
5. Usa "Eliminar" para quitar prendas

**Consejos**:
- Agrega al menos 10-15 prendas para mejores resultados
- Varía categorías y colores
- Mantén tu closet actualizado

---

## ✨ Funcionalidades

### Generador de Outfits con IA

**Cómo Funciona**

1. Ve a "✨ Generar Outfit"
2. Selecciona:
   - **Clima**: Estado actual del tiempo
   - **Ocasión**: Dónde vas o qué harás
3. Haz clic en "Generar Outfit"
4. La IA te mostrará:
   - Combinación de prendas
   - Puntuación de confianza
   - Análisis de colores

**Análisis de Colores**

- **Puntuación**: 0-100 sobre armonía cromática
- **Feedback**: Evaluación de la combinación
- **Sugerencias**: Colores alternativos que funcionan mejor

**Guardar Outfits**

1. Si te gusta la combinación, haz clic en "Guardar Outfit"
2. Dale un nombre descriptivo
3. Accede desde "💾 Mis Outfits"

**Regenerar**

- Haz clic en "Generar Otro" para nuevas sugerencias
- Cada generación es aleatoria pero inteligente

### Mis Outfits Guardados

1. Ve a "💾 Mis Outfits"
2. Verás todas tus combinaciones guardadas
3. Cada outfit muestra:
   - Nombre que le diste
   - Prendas incluidas
   - Clima y ocasión
   - Puntuación de confianza

### Maletas Inteligentes

**Crear Maleta**

1. Ve a "🧳 Maletas"
2. Haz clic en "Nueva Maleta"
3. Completa:
   - **Nombre**: Ej. "Viaje a la playa"
   - **Destino**: Ciudad/país
   - **Duración**: Número de días
4. Haz clic en "Crear Maleta"

**Sugerencias de IA**

La IA te sugerirá:
- Cantidad de prendas por categoría
- Ropa esencial según destino
- Accesorios importantes
- Checklist completo

**Plantillas Predefinidas**

- Fin de semana (2-3 días)
- Vacaciones (7 días)
- Viaje de negocios (3-5 días)

### Análisis de Guardarropa

En el Dashboard verás:

**Estadísticas**
- Total de prendas
- Distribución por categoría
- Colores más usados
- Gaps identificados

**Recomendaciones**
- Piezas básicas faltantes
- Sugerencias de compra
- Optimización del closet

### Consejos de Estilo

**Tipos de Consejos**

1. **Por Temporada**
   - Primavera: Pasteles, capas ligeras
   - Verano: Colores brillantes, telas ligeras
   - Otoño: Tonos tierra, capas
   - Invierno: Colores oscuros, abrigos

2. **Combinación de Colores**
   - Complementarios
   - Análogos
   - Monocromáticos

3. **Por Tipo de Cuerpo**
   - Reloj de arena
   - Triángulo
   - Triángulo invertido
   - Rectángulo

---

## 🎨 Consejos Avanzados

### Fotografía de Prendas

**Iluminación**
- ✅ Luz natural difusa
- ✅ Sin sombras fuertes
- ❌ Evitar flash directo
- ❌ No tomar a contraluz

**Fondo**
- ✅ Fondo claro y uniforme
- ✅ Pared blanca o beige
- ❌ Evitar fondos complejos
- ❌ No con otras prendas visibles

**Encuadre**
- ✅ Solo la prenda
- ✅ Prenda completa visible
- ✅ Enfoque nítido
- ❌ Evitar cortes

### Organización Eficiente

**Nombres Descriptivos**
- ✅ "Camisa blanca oxford manga larga"
- ✅ "Jeans azul oscuro skinny"
- ❌ "Camisa 1"
- ❌ "Pantalón"

**Etiquetado Completo**
- Completa TODAS las ocasiones aplicables
- Marca TODOS los climas adecuados
- Agrega notas sobre combinaciones que funcionan

**Mantenimiento**
- Actualiza cuando cambies de temporada
- Elimina prendas que ya no uses
- Agrega nuevas compras inmediatamente

### Maximizar la IA

**Para Mejores Outfits**
- Mínimo 15-20 prendas en total
- Al menos 3-4 prendas por categoría principal
- Variedad de colores (neutros + acentos)
- Prendas para diferentes ocasiones

**Análisis de Colores**
- Aprende qué colores te quedan mejor
- Experimenta con nuevas combinaciones
- Usa el feedback para mejorar compras

**Estilo Personal**
- Guarda outfits que te hagan sentir bien
- Identifica patrones en tus favoritos
- Úsalos como guía para nuevas prendas

---

## 🔧 Solución de Problemas

### La Cámara No Funciona

**Problema**: No se activa la cámara

**Soluciones**:
1. Verifica permisos del navegador
   - Safari: Preferencias > Sitios web > Cámara
   - Chrome: Configuración > Privacidad > Cámara
2. Usa HTTPS o localhost (requerido para cámara)
3. Usa la opción "Subir Archivo" como alternativa
4. Prueba otro navegador

### No Se Guardan los Datos

**Problema**: Mis prendas/outfits desaparecen

**Soluciones**:
1. No uses modo incógnito/privado
2. Verifica que LocalStorage esté habilitado
3. No limpies datos del navegador
4. Usa siempre el mismo navegador y dispositivo

### La App Está Lenta

**Problema**: Rendimiento lento

**Soluciones**:
1. Reduce el tamaño de las fotos antes de subir
2. Limita prendas a 50-100 (elimina no usadas)
3. Cierra otras pestañas del navegador
4. Limpia caché del navegador

### Errores de Instalación

**Problema**: `npm install` falla

**Soluciones**:
1. Actualiza Node.js a v14+
2. Limpia caché: `npm cache clean --force`
3. Elimina `node_modules` y `package-lock.json`
4. Vuelve a ejecutar `npm install`

### La App No Inicia

**Problema**: `npm start` no funciona

**Soluciones**:
1. Verifica que estés en el directorio correcto
2. Ejecuta `npm install` primero
3. Verifica que el puerto 3000 esté libre
4. Revisa mensajes de error en terminal

---

## 📊 Mejores Prácticas

### Workflow Recomendado

**Semana 1: Construcción**
- Día 1-2: Agrega todas tus prendas básicas
- Día 3-4: Genera y prueba outfits
- Día 5-7: Refina etiquetas y categorías

**Semana 2+: Uso Regular**
- Lunes: Genera outfits para la semana
- Diario: Prueba nuevas combinaciones
- Viernes: Prepara outfits de fin de semana
- Mensual: Actualiza guardarropa

### Casos de Uso

**Para el Día a Día**
1. Genera outfit según clima del día
2. Selecciona ocasión (trabajo/casual)
3. Guarda los que funcionan

**Para Eventos Especiales**
1. Crea outfit específico para el evento
2. Analiza colores cuidadosamente
3. Guarda para eventos similares futuros

**Para Viajes**
1. Crea maleta con anticipación
2. Usa sugerencias de IA como guía
3. Ajusta según actividades planeadas

---

## 🎓 Aprende Más

### Teoría del Color (Simplificada)

**Colores Complementarios**
- Azul + Naranja
- Rojo + Verde
- Amarillo + Morado

**Colores Análogos**
- Azul + Verde + Turquesa
- Rojo + Naranja + Amarillo

**Neutros Universales**
- Negro, Blanco, Gris, Beige
- Combinan con todo

### Estilos de Moda

**Casual**: Cómodo, relajado, diario
**Elegante**: Sofisticado, refinado, eventos
**Deportivo**: Activo, funcional, gym
**Bohemio**: Libre, artístico, creativo
**Clásico**: Atemporal, tradicional, formal
**Moderno**: Tendencias actuales, fashion
**Minimalista**: Simple, limpio, esencial
**Vintage**: Retro, nostálgico, único

---

## 📱 Accesos Rápidos

### Navegación

```
🏠 Inicio          → Dashboard principal
📸 Agregar Ropa    → Captura prendas
👔 Mi Closet       → Ver guardarropa
✨ Generar Outfit  → Sugerencias IA
💾 Mis Outfits     → Guardados
🧳 Maletas         → Viajes
⚙️ Configuración   → Ayuda
```

### Comandos Terminal

```bash
npm start          # Iniciar app
npm run build      # Compilar producción
npm test           # Ejecutar tests
./start.sh         # Script de inicio
```

---

## 🎯 Objetivos Sugeridos

### Corto Plazo (1 mes)
- [ ] Agregar 20+ prendas
- [ ] Generar 10+ outfits
- [ ] Guardar 3-5 favoritos
- [ ] Crear tu primera maleta

### Mediano Plazo (3 meses)
- [ ] Completar guardarropa digital
- [ ] Usar diariamente para outfit
- [ ] Identificar estilo personal
- [ ] Optimizar compras con análisis

### Largo Plazo (6 meses)
- [ ] Guardarropa perfectamente organizado
- [ ] Outfits para todas las ocasiones
- [ ] Viajes sin estrés con maletas IA
- [ ] Máxima eficiencia en decisiones de moda

---

## 💬 Feedback y Soporte

### Dentro de la App
- Ve a "⚙️ Configuración"
- Consulta FAQ
- Revisa consejos

### Documentación
- `README.md` - Documentación técnica
- `INICIO_RAPIDO.md` - Guía rápida
- `00_COMIENZA_AQUI.txt` - Primeros pasos

---

**¡Disfruta organizando tu guardarropa inteligentemente! 👔✨**

*Smart Closet - Tu asistente personal de moda con IA*
