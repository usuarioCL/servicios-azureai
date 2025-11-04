# Azure AI Services - Proyecto de Demostración

Proyecto web que integra múltiples servicios de inteligencia artificial de Microsoft Azure, proporcionando una interfaz minimalista y moderna para interactuar con diferentes capacidades de IA.

## 📋 Descripción

Este proyecto demuestra la integración de tres servicios principales de Azure AI:

1. **Azure Bot Service** - Chatbot conversacional
2. **Azure Computer Vision** - Análisis inteligente de imágenes
3. **Azure Text Analytics** - Extracción y análisis de información textual

## 🚀 Servicios Implementados

### 1. Chatbot SUNAT
**Archivo:** `chatbot.html`

Chatbot conversacional integrado mediante Azure que proporciona asistencia a preguntas frecuentes de la SUNAT.

### 2. Computer Vision
**Archivos:** `computervision.html`, `js/analisis-imagen.js`

Servicio de análisis de imágenes que utiliza Azure Computer Vision API v2023-10-01.

**Capacidades:**
- 🏷️ **Detección de objetos** - Identifica objetos en la imagen con nivel de confianza
- 📖 **OCR (Reconocimiento de texto)** - Extrae texto de imágenes
- 🔖 **Etiquetado automático** - Genera tags descriptivos de la imagen
- 📊 **Metadatos** - Información sobre dimensiones y modelo utilizado

**Funcionalidades:**
- Carga de imágenes por URL
- Carga de archivos locales
- Vista previa de imagen
- Resultados detallados con nivel de confianza

### 3. Text Analytics
**Archivos:** `language.html`, `js/extraer-información.js`

Servicio de procesamiento de lenguaje natural que utiliza Azure Text Analytics API v3.1.

**Capacidades:**
- 👤 **Named Entity Recognition (NER)** - Identifica entidades nombradas (personas, lugares, organizaciones)
- 🔒 **PII Detection** - Detecta y censura información personal identificable
- 🔗 **Entity Linking** - Vincula entidades con bases de conocimiento (Wikipedia)
- 🔑 **Key Phrase Extraction** - Extrae frases clave del texto

**Características:**
- Análisis configurables (selecciona qué extraer)
- Ejemplos predefinidos
- Resultados organizados por categoría
- Niveles de confianza para cada detección


## ⚙️ Configuración

### Configuración de APIs

#### Computer Vision
Edita `js/analisis-imagen.js`:

```javascript
const ENDPOINT = 'TU_ENDPOINT_AQUÍ';
const API_KEY = 'TU_API_KEY_AQUÍ';
```

#### Text Analytics
Edita `js/extraer-información.js`:

```javascript
this.endpoint = 'TU_ENDPOINT_AQUÍ';
this.apiKey = 'TU_API_KEY_AQUÍ';
```

#### Chatbot
Edita `chatbot.html` y reemplaza el `src` del iframe con tu URL de Web Chat.

## 🚀 Instalación y Uso

1. **Clonar o descargar el proyecto**
   ```bash
   git clone [tu-repositorio]
   cd servicios-azureIA
   ```

2. **Configurar las credenciales de Azure**
   - Actualiza los endpoints y API keys en los archivos JavaScript

3. **Abrir en un navegador**
   ```bash
   # Puedes usar cualquier servidor web local

4. **Navegar a `http://localhost:8000`** (o abrir `index.html`)

## 📖 Cómo Usar

### Página Principal (index.html)
- Accede a cualquiera de los tres servicios mediante las tarjetas interactivas

### Computer Vision
1. Ingresa una URL de imagen o sube un archivo local
2. Haz clic en "Analizar"
3. Revisa los resultados:
   - Objetos detectados con porcentaje de confianza
   - Texto extraído (OCR)
   - Etiquetas generadas automáticamente

### Text Analytics
1. Escribe o pega el texto a analizar (o usa un ejemplo)
2. Selecciona los tipos de análisis que deseas realizar
3. Haz clic en "Extraer Información"
4. Revisa los resultados organizados por categoría

### Chatbot
- Simplemente comienza a escribir en el chat
- El bot responderá automáticamente