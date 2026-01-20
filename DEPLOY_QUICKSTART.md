# ⚡ Despliegue Rápido en 3 Pasos

## 🚀 Opción más rápida: Vercel

### Paso 1: Subir a GitHub
```bash
git init
git add .
git commit -m "MVP Voice Manager"
git branch -M main
# Crea un repo en GitHub y luego:
git remote add origin https://github.com/TU_USUARIO/voice-manager.git
git push -u origin main
```

### Paso 2: Desplegar en Vercel
1. Ve a https://vercel.com
2. Click en "Add New..." → "Project"
3. Conecta tu repositorio de GitHub
4. Click "Deploy" (todo se configura automáticamente)

### Paso 3: ¡Listo! 
Tu app estará en una URL como: `https://voice-manager-xyz.vercel.app`

---

## 🌐 Alternativa: Netlify

### Paso 1: Subir a GitHub (igual que arriba)

### Paso 2: Desplegar en Netlify
1. Ve a https://netlify.com
2. Click en "Add new site" → "Import an existing project"
3. Conecta GitHub y selecciona tu repo
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Deploy site"

### Paso 3: ¡Listo!
Tu app estará en: `https://random-name.netlify.app`

---

## 💡 ¿Cuál elegir?

- **Vercel**: Más fácil, configuración automática
- **Netlify**: También fácil, más opciones de configuración

Ambas son **100% gratuitas** para este proyecto.
