// Configuración de Azure Computer Vision
const ENDPOINT = 'TU_ENDPOINT_AQUÍ'; // Reemplaza con tu endpoint de Azure
const API_KEY = 'TU_API_KEY_AQUÍ'; // Reemplaza con tu clave de Azure

/**
 * Analiza una imagen usando Azure Computer Vision
 */
async function analyzeImage() {
  const imageUrl = document.getElementById('imageUrl').value;
  const imageFile = document.getElementById('imageFile').files[0];
  const resultsDiv = document.getElementById('results');
  const imagePreview = document.getElementById('imagePreview');
  const loading = document.querySelector('.loading');
  
  // Validar entrada
  if (!imageFile && !imageUrl) {
    resultsDiv.innerHTML = '<div class="alert alert-warning">Por favor, proporciona una URL o sube una imagen.</div>';
    return;
  }
  
  // Mostrar loading
  if (loading) loading.style.display = 'block';
  resultsDiv.innerHTML = '';
  
  try {
    let response;
    // Usar características básicas más compatibles con todas las regiones
    const features = 'Objects,Read,Tags';
    const apiUrl = `${ENDPOINT}computervision/imageanalysis:analyze?api-version=2023-10-01&features=${features}`;
    
    if (imageFile) {
      const imageData = await imageFile.arrayBuffer();
      imagePreview.src = URL.createObjectURL(imageFile);
      imagePreview.style.display = 'block';
      
      response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Ocp-Apim-Subscription-Key': API_KEY,
          'Content-Type': 'application/octet-stream'
        },
        body: imageData
      });
    } else if (imageUrl) {
      imagePreview.src = imageUrl;
      imagePreview.style.display = 'block';
      
      response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Ocp-Apim-Subscription-Key': API_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: imageUrl })
      });
    }
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Error ${response.status}: ${errorText}`);
    }
    
    const result = await response.json();
    console.log('Image analysis results:', result);
    displayResults(result);
    
  } catch (error) {
    resultsDiv.innerHTML = `<div class="alert alert-danger">Error: ${error.message}</div>`;
    console.error('Error:', error);
  } finally {
    if (loading) loading.style.display = 'none';
  }
}

/**
 * Muestra los resultados del análisis en consola y en el DOM
 */
function displayResults(result) {
  console.log("Image analysis results:");
  
  // Caption
  if (result.captionResult) {
    console.log(" Caption:");
    console.log(`   '${result.captionResult.text}', Confidence ${result.captionResult.confidence.toFixed(4)}`);
  }
  
  // Dense Captions
  if (result.denseCaptionsResult && result.denseCaptionsResult.values) {
    console.log(" Dense Captions:");
    result.denseCaptionsResult.values.forEach(denseCaption => {
      const bbox = denseCaption.boundingBox 
        ? `{x:${denseCaption.boundingBox.x}, y:${denseCaption.boundingBox.y}, w:${denseCaption.boundingBox.w}, h:${denseCaption.boundingBox.h}}`
        : 'N/A';
      console.log(`   '${denseCaption.text}', Confidence ${denseCaption.confidence.toFixed(4)}, Bounding box ${bbox}`);
    });
  }
  
  // Objects
  if (result.objectsResult && result.objectsResult.values) {
    console.log(" Objects:");
    result.objectsResult.values.forEach(detectedObject => {
      const bbox = detectedObject.boundingBox 
        ? `{x:${detectedObject.boundingBox.x}, y:${detectedObject.boundingBox.y}, w:${detectedObject.boundingBox.w}, h:${detectedObject.boundingBox.h}}`
        : 'N/A';
      console.log(`   '${detectedObject.tags[0].name}', Bounding box ${bbox}`);
    });
  }
  
  // Read (OCR)
  if (result.readResult && result.readResult.blocks) {
    console.log(" Read:");
    result.readResult.blocks.forEach(block => {
      block.lines.forEach(line => {
        const polygon = line.boundingPolygon ? line.boundingPolygon.map(p => `{x:${p.x},y:${p.y}}`).join(' ') : 'N/A';
        console.log(`   Line: '${line.text}', Bounding Polygon: [${polygon}]`);
        
        line.words.forEach(word => {
          const wordPolygon = word.boundingPolygon ? word.boundingPolygon.map(p => `{x:${p.x},y:${p.y}}`).join(' ') : 'N/A';
          console.log(`     Word: '${word.text}', Confidence ${word.confidence.toFixed(4)}, Bounding Polygon: [${wordPolygon}]`);
        });
      });
    });
  }
  
  // Tags
  if (result.tagsResult && result.tagsResult.values) {
    console.log(" Tags:");
    result.tagsResult.values.forEach(tag => {
      console.log(`   '${tag.name}', Confidence ${tag.confidence.toFixed(4)}`);
    });
  }
  
  // People
  if (result.peopleResult && result.peopleResult.values) {
    console.log(" People:");
    result.peopleResult.values.forEach(person => {
      const bbox = person.boundingBox 
        ? `{x:${person.boundingBox.x}, y:${person.boundingBox.y}, w:${person.boundingBox.w}, h:${person.boundingBox.h}}`
        : 'N/A';
      console.log(`   Person: Bounding box ${bbox}, Confidence ${person.confidence.toFixed(4)}`);
    });
  }
  
  // SmartCrops
  if (result.smartCropsResult && result.smartCropsResult.values) {
    console.log(" SmartCrops:");
    result.smartCropsResult.values.forEach(cropRegion => {
      const bbox = cropRegion.boundingBox 
        ? `{x:${cropRegion.boundingBox.x}, y:${cropRegion.boundingBox.y}, w:${cropRegion.boundingBox.w}, h:${cropRegion.boundingBox.h}}`
        : 'N/A';
      console.log(`   Aspect ratio: ${cropRegion.aspectRatio}, Bounding box: ${bbox}`);
    });
  }
  
  // Metadata
  console.log(" Metadata:");
  console.log(`   Model: ${result.modelVersion}`);
  console.log(`   Image width: ${result.metadata.width}`);
  console.log(`   Image height: ${result.metadata.height}`);
  
  // Mostrar en el DOM
  renderResultsToDOM(result);
}

/**
 * Renderiza los resultados en el DOM
 */
function renderResultsToDOM(result) {
  const resultsDiv = document.getElementById('results');
  let html = '<div class="alert alert-success border-0 text-center mb-4"><i class="bi bi-check-circle me-2"></i>Análisis completado</div>';
  
  let hasContent = false;
  
  // Objects
  if (result.objectsResult && result.objectsResult.values && result.objectsResult.values.length > 0) {
    hasContent = true;
    html += '<div class="mb-4 pb-3 border-bottom">';
    html += '<h6 class="text-muted small text-uppercase mb-3">Objetos detectados</h6>';
    result.objectsResult.values.slice(0, 8).forEach(obj => {
      html += `<div class="mb-2">`;
      html += `<span class="badge bg-light text-dark me-2">${obj.tags[0].name}</span>`;
      html += `<small class="text-muted">${(obj.tags[0].confidence * 100).toFixed(1)}%</small>`;
      html += `</div>`;
    });
    html += '</div>';
  }
  
  // Read (OCR)
  if (result.readResult && result.readResult.blocks && result.readResult.blocks.length > 0) {
    hasContent = true;
    html += '<div class="mb-4 pb-3 border-bottom">';
    html += '<h6 class="text-muted small text-uppercase mb-3">Texto extraído</h6>';
    result.readResult.blocks.forEach((block, blockIndex) => {
      block.lines.forEach(line => {
        if (line.text.trim()) {
          html += `<div class="p-2 mb-2 bg-light rounded">`;
          html += `<div class="fw-light">"${line.text}"</div>`;
          html += `</div>`;
        }
      });
    });
    html += '</div>';
  }
  
  // Tags
  if (result.tagsResult && result.tagsResult.values && result.tagsResult.values.length > 0) {
    hasContent = true;
    html += '<div class="mb-4 pb-3 border-bottom">';
    html += '<h6 class="text-muted small text-uppercase mb-3">Etiquetas</h6>';
    html += '<div class="d-flex flex-wrap gap-1">';
    result.tagsResult.values.slice(0, 12).forEach(tag => {
      html += `<span class="badge bg-light text-dark small">${tag.name}</span>`;
    });
    html += '</div></div>';
  }
  
  // Si no hay contenido, mostrar mensaje informativo
  if (!hasContent) {
    html += '<div class="text-center py-4">';
    html += '<i class="bi bi-info-circle text-muted fs-4"></i>';
    html += '<div class="mt-2 text-muted">No se encontraron elementos específicos en la imagen</div>';
    html += '<small class="text-muted">La imagen fue procesada correctamente</small>';
    html += '</div>';
  }
  
  // Metadata
  if (result.metadata) {
    html += '<div class="text-center text-muted small mt-4">';
    html += `<div>Modelo: ${result.modelVersion || 'N/A'}</div>`;
    html += `<div>Dimensiones: ${result.metadata.width} × ${result.metadata.height}px</div>`;
    html += '</div>';
  }
  
  resultsDiv.innerHTML = html;
}