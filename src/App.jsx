import { useState } from 'react'
import TemplateSelector from './components/TemplateSelector'
import ConfigurationForm from './components/ConfigurationForm'
import AgentPreview from './components/AgentPreview'
import AgentTest from './components/AgentTest'
import UsageLog from './components/UsageLog'
import { templates } from './data/templates'
import { generatePrompt } from './utils/promptGenerator'

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [configuration, setConfiguration] = useState({})
  const [generatedPrompt, setGeneratedPrompt] = useState(null)
  const [agentCreated, setAgentCreated] = useState(false)
  const [usageLog, setUsageLog] = useState([])

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template)
    setConfiguration({})
    setGeneratedPrompt(null)
    setAgentCreated(false)
  }

  const handleConfigurationSubmit = (config) => {
    setConfiguration(config)
    // Generar el prompt automáticamente
    const prompt = generatePrompt(selectedTemplate, config)
    setGeneratedPrompt(prompt)
  }

  const handleAgentCreate = () => {
    setAgentCreated(true)
    // Simular creación del agente
    const logEntry = {
      id: Date.now(),
      date: new Date().toLocaleString('es-ES'),
      template_name: selectedTemplate.template_name,
      business_name: configuration.business_name || 'N/A',
      status: 'Activo',
      prompt_preview: generatedPrompt.substring(0, 100) + '...'
    }
    setUsageLog([logEntry, ...usageLog])
  }

  const handleTestCall = (testData) => {
    // Agregar entrada al log de uso
    const logEntry = {
      id: Date.now(),
      date: new Date().toLocaleString('es-ES'),
      template_name: selectedTemplate.template_name,
      business_name: configuration.business_name || 'N/A',
      status: 'Prueba realizada',
      test_type: testData.type,
      duration: testData.duration,
      result: testData.result
    }
    setUsageLog([logEntry, ...usageLog])
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎙️ Voice Manager</h1>
        <p className="subtitle">Plataforma de Plantillas de Agentes de Voz IA</p>
      </header>

      <main className="app-main">
        {!selectedTemplate ? (
          <TemplateSelector 
            templates={templates} 
            onSelect={handleTemplateSelect} 
          />
        ) : (
          <div className="workflow">
            <div className="workflow-header">
              <button 
                className="btn-secondary" 
                onClick={() => {
                  setSelectedTemplate(null)
                  setConfiguration({})
                  setGeneratedPrompt(null)
                  setAgentCreated(false)
                }}
              >
                ← Volver a plantillas
              </button>
              <h2>Plantilla: {selectedTemplate.template_name}</h2>
            </div>

            <div className="workflow-steps">
              <section className="step">
                <h3>1️⃣ Configuración del Agente</h3>
                <ConfigurationForm
                  template={selectedTemplate}
                  onSubmit={handleConfigurationSubmit}
                  initialConfig={configuration}
                />
              </section>

              {generatedPrompt && (
                <section className="step">
                  <h3>2️⃣ Prompt Generado</h3>
                  <AgentPreview prompt={generatedPrompt} />
                  {!agentCreated && (
                    <button 
                      className="btn-primary btn-large"
                      onClick={handleAgentCreate}
                    >
                      ✅ Crear y Activar Agente
                    </button>
                  )}
                  {agentCreated && (
                    <div className="success-message">
                      ✅ Agente creado y activado correctamente
                    </div>
                  )}
                </section>
              )}

              {agentCreated && (
                <section className="step">
                  <h3>3️⃣ Probar Agente</h3>
                  <AgentTest
                    prompt={generatedPrompt}
                    configuration={configuration}
                    onTestComplete={handleTestCall}
                  />
                </section>
              )}

              {usageLog.length > 0 && (
                <section className="step">
                  <h3>4️⃣ Registro de Uso</h3>
                  <UsageLog logs={usageLog} />
                </section>
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>MVP - Voice Manager | Plataforma de Agentes de Voz IA</p>
      </footer>
    </div>
  )
}

export default App
