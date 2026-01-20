# 🎙️ Voice Manager - MVP

Plataforma SaaS para crear agentes de voz con IA a partir de plantillas predefinidas.

## 📋 Descripción

Voice Manager es un MVP que permite a las PyMES crear agentes de voz con IA mediante el uso de plantillas predefinidas. El usuario únicamente debe completar un formulario con información básica del negocio, tras lo cual el sistema genera automáticamente el prompt del agente y habilita su uso para atención telefónica, validando el enfoque de configuración simplificada y bajo esfuerzo técnico.

## ✨ Características del MVP

- ✅ **Plantillas reutilizables**: 2 plantillas predefinidas (Agendamiento e Información general)
- ✅ **Formulario simplificado**: Configuración sin conocimientos técnicos
- ✅ **Generación automática**: Conversión de configuración en prompt de IA
- ✅ **Simulación de prueba**: Prueba del agente con diferentes escenarios
- ✅ **Registro de uso**: Tabla básica con historial de activaciones y pruebas

## 🚀 Instalación y Uso

### Requisitos previos

- Node.js 16+ y npm

### Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build
```

### Uso

1. Abre la aplicación en tu navegador (por defecto: http://localhost:5173)
2. Selecciona una plantilla de agente
3. Completa el formulario con información de tu negocio
4. Revisa el prompt generado automáticamente
5. Crea y activa el agente
6. Prueba el agente con diferentes escenarios
7. Revisa el registro de uso

## 📁 Estructura del Proyecto

```
voice-manager/
├── src/
│   ├── components/
│   │   ├── TemplateSelector.jsx    # Selección de plantillas
│   │   ├── ConfigurationForm.jsx   # Formulario de configuración
│   │   ├── AgentPreview.jsx        # Vista previa del prompt
│   │   ├── AgentTest.jsx           # Simulación de pruebas
│   │   └── UsageLog.jsx            # Registro de uso
│   ├── data/
│   │   └── templates.js            # Definición de plantillas
│   ├── utils/
│   │   └── promptGenerator.js      # Generador de prompts
│   ├── styles/
│   │   └── App.css                 # Estilos globales
│   ├── App.jsx                     # Componente principal
│   └── main.jsx                    # Punto de entrada
├── index.html
├── package.json
└── vite.config.js
```

## 🧱 Componentes del MVP

### 1. Plantillas de Agentes

Las plantillas están definidas en `src/data/templates.js` e incluyen:
- Variables configurables
- Prompt base con placeholders
- Descripción y categoría

### 2. Formulario de Configuración

Formulario dinámico que se adapta a la plantilla seleccionada:
- Campos requeridos y opcionales
- Validación de datos
- Interfaz intuitiva sin términos técnicos

### 3. Generación de Prompt

El sistema toma los valores del formulario y los inyecta en la plantilla usando `promptGenerator.js`:
- Reemplazo de variables `{{variable}}`
- Manejo de bloques condicionales `{{#variable}}...{{/variable}}`

### 4. Simulación de Prueba

Pruebas simuladas que demuestran el funcionamiento del agente:
- Diferentes tipos de llamadas (saludo, información, agendamiento)
- Respuestas basadas en el prompt generado
- Métricas de duración y resultado

### 5. Registro de Uso

Tabla simple que muestra:
- Fecha y hora
- Plantilla utilizada
- Nombre del negocio
- Tipo de actividad
- Estado y duración

## 🎯 Flujo del Usuario

1. **Selección de plantilla** → El usuario elige entre plantillas disponibles
2. **Configuración** → Completa formulario con datos del negocio
3. **Generación** → Sistema crea el prompt automáticamente
4. **Activación** → Usuario crea y activa el agente
5. **Prueba** → Simula llamadas para validar funcionamiento
6. **Registro** → Visualiza historial de uso

## 📝 Notas Técnicas

- **Frontend**: React 18 con Vite
- **Sin backend**: Todo funciona en el cliente (válido para MVP)
- **Sin base de datos**: Los datos se almacenan en estado de React
- **Simulación**: Las pruebas son simuladas (no requieren servicios externos)

## 🔄 Próximos Pasos (Fuera del MVP)

- Integración con proveedores de voz reales (VAPI, Twilio)
- Base de datos para persistencia
- Autenticación y multi-tenant
- Panel de administración avanzado
- Facturación y suscripciones

## 📄 Licencia

Este es un proyecto MVP para validación de concepto.
