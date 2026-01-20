# 🚀 Guía de Despliegue - Voice Manager MVP

Esta guía te ayudará a desplegar Voice Manager en servidores gratuitos.

## 🌟 Opción 1: Vercel (RECOMENDADO - Más fácil)

Vercel es perfecto para aplicaciones React/Vite y ofrece despliegue gratuito con SSL automático.

### Pasos:

1. **Sube tu código a GitHub** (si aún no lo has hecho):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/voice-manager.git
   git push -u origin main
   ```

2. **Ve a [vercel.com](https://vercel.com)** y crea una cuenta (puedes usar GitHub)

3. **Haz clic en "New Project"**

4. **Importa tu repositorio de GitHub**

5. **Configura el proyecto**:
   - Framework Preset: **Vite**
   - Build Command: `npm run build` (automático)
   - Output Directory: `dist` (automático)
   - Install Command: `npm install` (automático)

6. **Haz clic en "Deploy"**

7. **¡Listo!** Tu app estará disponible en una URL como: `https://voice-manager.vercel.app`

### Ventajas:
- ✅ SSL automático
- ✅ Despliegue automático con cada push a GitHub
- ✅ CDN global
- ✅ Dominio personalizado gratuito
- ✅ Preview de cada pull request

---

## 🌐 Opción 2: Netlify

Netlify también es excelente para aplicaciones React/Vite.

### Pasos:

1. **Sube tu código a GitHub** (mismo proceso que arriba)

2. **Ve a [netlify.com](https://netlify.com)** y crea una cuenta

3. **Haz clic en "Add new site" → "Import an existing project"**

4. **Conecta tu repositorio de GitHub**

5. **Configura el build**:
   - Build command: `npm run build`
   - Publish directory: `dist`

6. **Haz clic en "Deploy site"**

7. **¡Listo!** Tu app estará en: `https://random-name.netlify.app`

### Ventajas:
- ✅ SSL automático
- ✅ Despliegue automático
- ✅ Formularios sin backend
- ✅ Funciones serverless

---

## 📦 Opción 3: Render

Render ofrece hosting gratuito con más opciones.

### Pasos:

1. **Sube tu código a GitHub**

2. **Ve a [render.com](https://render.com)** y crea una cuenta

3. **Haz clic en "New +" → "Static Site"**

4. **Conecta tu repositorio**

5. **Configura**:
   - Build Command: `npm run build`
   - Publish Directory: `dist`

6. **Haz clic en "Create Static Site"**

7. **¡Listo!** Tu app estará disponible

---

## 🔧 Despliegue manual (construir localmente)

Si prefieres construir manualmente y subir los archivos:

```bash
# Construir para producción
npm run build

# Los archivos estarán en la carpeta dist/
# Puedes subirlos a cualquier hosting estático:
# - GitHub Pages
# - Cloudflare Pages
# - Firebase Hosting
# - AWS S3 + CloudFront
```

---

## 🎯 Recomendación

**Para este MVP, te recomiendo Vercel** porque:
- ✅ Configuración automática de Vite
- ✅ Despliegue más rápido
- ✅ Mejor integración con GitHub
- ✅ Actualizaciones automáticas

## 📝 Notas importantes

- Todas estas opciones son **100% gratuitas** para este tipo de proyecto
- No necesitas base de datos ni backend (todo funciona en el cliente)
- El proyecto está listo para desplegarse sin cambios adicionales
- La aplicación funcionará exactamente igual que en local

---

## 🆘 Problemas comunes

### Error: "Build failed"
- Verifica que todas las dependencias estén en `package.json`
- Asegúrate de que el comando `npm run build` funcione localmente primero

### Error: "404 en rutas"
- Vite ya está configurado correctamente para SPA
- No deberías tener este problema

### La app no carga
- Verifica que el Output Directory sea `dist`
- Revisa los logs de build en la plataforma
