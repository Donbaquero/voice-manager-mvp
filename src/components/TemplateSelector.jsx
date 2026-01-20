function TemplateSelector({ templates, onSelect }) {
  return (
    <div className="template-selector">
      <h2>Selecciona una Plantilla de Agente</h2>
      <p className="description">
        Elige una plantilla predefinida para crear tu agente de voz con IA.
        Solo necesitarás completar un formulario simple con información básica de tu negocio.
      </p>
      
      <div className="templates-grid">
        {templates.map(template => (
          <div 
            key={template.id} 
            className="template-card"
            onClick={() => onSelect(template)}
          >
            <div className="template-icon">
              {template.category === 'Agendamiento' ? '📅' : 'ℹ️'}
            </div>
            <h3>{template.template_name}</h3>
            <p className="template-description">{template.description}</p>
            <div className="template-badge">{template.category}</div>
            <button className="btn-primary">Seleccionar</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TemplateSelector
