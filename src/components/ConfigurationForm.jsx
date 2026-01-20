import { useState, useEffect } from 'react'

function ConfigurationForm({ template, onSubmit, initialConfig = {} }) {
  const [formData, setFormData] = useState(initialConfig)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    // Inicializar formData con valores vacíos para todas las variables
    const initialData = {}
    template.variables.forEach(variable => {
      initialData[variable.key] = initialConfig[variable.key] || ''
    })
    setFormData(initialData)
  }, [template, initialConfig])

  const handleChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value
    }))
    // Limpiar error al cambiar
    if (errors[key]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[key]
        return newErrors
      })
    }
  }

  const validateForm = () => {
    const newErrors = {}
    template.variables.forEach(variable => {
      if (variable.required && !formData[variable.key]?.trim()) {
        newErrors[variable.key] = `${variable.label} es requerido`
      }
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  return (
    <form className="configuration-form" onSubmit={handleSubmit}>
      <div className="form-description">
        <p>
          Completa el siguiente formulario con información básica de tu negocio.
          No necesitas conocimientos técnicos, solo proporciona los datos solicitados.
        </p>
      </div>

      {template.variables.map(variable => (
        <div key={variable.key} className="form-group">
          <label htmlFor={variable.key}>
            {variable.label}
            {variable.required && <span className="required">*</span>}
          </label>
          
          {variable.type === 'textarea' ? (
            <textarea
              id={variable.key}
              value={formData[variable.key] || ''}
              onChange={(e) => handleChange(variable.key, e.target.value)}
              placeholder={variable.placeholder}
              rows={variable.key === 'services' || variable.key === 'products_services' ? 3 : 2}
              className={errors[variable.key] ? 'error' : ''}
            />
          ) : variable.type === 'select' ? (
            <select
              id={variable.key}
              value={formData[variable.key] || ''}
              onChange={(e) => handleChange(variable.key, e.target.value)}
              className={errors[variable.key] ? 'error' : ''}
            >
              <option value="">Selecciona una opción</option>
              {variable.options.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          ) : (
            <input
              type={variable.type}
              id={variable.key}
              value={formData[variable.key] || ''}
              onChange={(e) => handleChange(variable.key, e.target.value)}
              placeholder={variable.placeholder}
              className={errors[variable.key] ? 'error' : ''}
            />
          )}
          
          {errors[variable.key] && (
            <span className="error-message">{errors[variable.key]}</span>
          )}
        </div>
      ))}

      <button type="submit" className="btn-primary btn-large">
        Generar Prompt del Agente
      </button>
    </form>
  )
}

export default ConfigurationForm
