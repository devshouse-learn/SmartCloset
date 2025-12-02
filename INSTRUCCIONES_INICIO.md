# ▶️ INSTRUCCIONES DE INICIO - Smart Closet

## 🎯 Para Iniciar la Aplicación

### Opción 1: Comando directo
```bash
cd /Users/macmini/Documents/Devshouse/SmartCloset
npm start
```

### Opción 2: Script de inicio
```bash
cd /Users/macmini/Documents/Devshouse/SmartCloset
./start.sh
```

## 📱 Acceso a la Aplicación

Una vez iniciada, la aplicación estará disponible en:
**http://localhost:3000**

El navegador debería abrirse automáticamente.

## 🆕 Primera Vez

Si es la primera vez que ejecutas la app:

1. **Crear cuenta**
   - Haz clic en "Regístrate"
   - Completa: Nombre, Email, Contraseña
   - Inicia sesión

2. **Explorar el Dashboard**
   - Verás las estadísticas (inicialmente en 0)
   - Acciones rápidas disponibles
   - Consejos de estilo

3. **Agregar primera prenda**
   - Ve a "📸 Agregar Ropa"
   - Toma foto o sube archivo
   - Completa los datos
   - Guarda

4. **Generar outfit**
   - Agrega al menos 3-4 prendas
   - Ve a "✨ Generar Outfit"
   - Selecciona clima y ocasión
   - Genera y guarda favoritos

## 🔧 Si hay Problemas

### Error: "npm no encontrado"
```bash
# Instalar Node.js desde: https://nodejs.org/
node --version  # Verificar instalación
```

### Error: "Puerto 3000 ocupado"
```bash
# Opción 1: Matar proceso en puerto 3000
lsof -ti:3000 | xargs kill

# Opción 2: Usar otro puerto
PORT=3001 npm start
```

### Error: "Faltan dependencias"
```bash
npm install
```

## 📚 Documentación

- **README.md** → Documentación completa
- **GUIA_COMPLETA.md** → Guía de usuario detallada
- **INICIO_RAPIDO.md** → Guía rápida
- **RESUMEN_EJECUTIVO.md** → Resumen del proyecto

## 💡 Consejos Rápidos

1. **Buena iluminación** para fotos de prendas
2. **Completa todos los detalles** para mejores sugerencias
3. **Agrega variedad** de categorías y colores
4. **Explora todas las secciones** de la app

## 🎉 ¡Listo!

Todo está configurado y funcionando. 

**Disfruta organizando tu guardarropa con Smart Closet! 👔✨**
