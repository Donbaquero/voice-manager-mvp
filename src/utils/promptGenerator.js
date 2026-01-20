// Utilidad para generar el prompt final del agente a partir de una plantilla y configuración

export function generatePrompt(template, configuration) {
  let prompt = template.base_prompt;

  // Reemplazar variables simples {{variable}}
  Object.keys(configuration).forEach(key => {
    const value = configuration[key];
    if (value) {
      const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
      prompt = prompt.replace(regex, value);
    }
  });

  // Manejar bloques condicionales {{#variable}}...{{/variable}}
  // Si la variable existe y tiene valor, mantener el contenido
  // Si no, eliminar el bloque completo
  const conditionalRegex = /\{\{#(\w+)\}\}([\s\S]*?)\{\{\/\1\}\}/g;
  prompt = prompt.replace(conditionalRegex, (match, variable, content) => {
    if (configuration[variable] && configuration[variable].trim() !== '') {
      // Reemplazar variables dentro del bloque condicional
      let blockContent = content;
      Object.keys(configuration).forEach(key => {
        const value = configuration[key];
        if (value) {
          const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
          blockContent = blockContent.replace(regex, value);
        }
      });
      return blockContent;
    }
    return '';
  });

  // Limpiar líneas vacías múltiples
  prompt = prompt.replace(/\n{3,}/g, '\n\n');

  return prompt.trim();
}
