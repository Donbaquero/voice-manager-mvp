import { useState } from 'react'

function AgentTest({ prompt, configuration, onTestComplete }) {
  const [isTesting, setIsTesting] = useState(false)
  const [testResult, setTestResult] = useState(null)
  const [testType, setTestType] = useState('')

  // Simulación de respuestas del agente basadas en el prompt
  const simulateAgentResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()
    
    // Respuestas simuladas basadas en palabras clave
    if (lowerMessage.includes('hola') || lowerMessage.includes('buenos días') || lowerMessage.includes('buenas tardes')) {
      return `¡Hola! Bienvenido a ${configuration.business_name || 'nuestro negocio'}. ¿En qué puedo ayudarte hoy?`
    }
    
    if (lowerMessage.includes('agendar') || lowerMessage.includes('cita') || lowerMessage.includes('reservar')) {
      return `Perfecto, puedo ayudarte a agendar una cita. ¿Qué fecha y hora te gustaría? Nuestros horarios son: ${configuration.schedule || 'consultar disponibilidad'}.`
    }
    
    if (lowerMessage.includes('servicio') || lowerMessage.includes('qué ofrecen') || lowerMessage.includes('información')) {
      return `Ofrecemos los siguientes servicios: ${configuration.services || configuration.products_services || 'consultar con nosotros'}. ¿Te gustaría más información sobre alguno en particular?`
    }
    
    if (lowerMessage.includes('horario') || lowerMessage.includes('cuándo')) {
      return `Nuestros horarios de atención son: ${configuration.schedule || 'consultar disponibilidad'}. ¿Hay algo más en lo que pueda ayudarte?`
    }
    
    if (lowerMessage.includes('gracias') || lowerMessage.includes('adiós') || lowerMessage.includes('hasta luego')) {
      return `¡Fue un placer ayudarte! Que tengas un excelente día. ¡Hasta pronto!`
    }
    
    return `Entiendo tu consulta. Déjame ayudarte con eso. ¿Podrías darme un poco más de información para poder asistirte mejor?`
  }

  const handleTest = (type) => {
    setIsTesting(true)
    setTestType(type)
    setTestResult(null)

    // Simular llamada con delay
    setTimeout(() => {
      let userMessage = ''
      let agentResponse = ''

      if (type === 'informacion') {
        userMessage = 'Hola, me gustaría información sobre sus servicios'
        agentResponse = simulateAgentResponse(userMessage)
      } else if (type === 'agendamiento') {
        userMessage = 'Quisiera agendar una cita'
        agentResponse = simulateAgentResponse(userMessage)
      } else {
        userMessage = 'Hola, buenos días'
        agentResponse = simulateAgentResponse(userMessage)
      }

      const result = {
        type: type === 'informacion' ? 'Solicitud de información' : 
              type === 'agendamiento' ? 'Intento de agendamiento' : 'Saludo inicial',
        userMessage,
        agentResponse,
        duration: Math.floor(Math.random() * 3) + 2, // 2-4 segundos
        timestamp: new Date().toLocaleTimeString('es-ES'),
        success: true
      }

      setTestResult(result)
      setIsTesting(false)

      // Notificar al componente padre
      if (onTestComplete) {
        onTestComplete({
          type: result.type,
          duration: result.duration,
          result: result.success ? 'Exitosa' : 'Fallida'
        })
      }
    }, 2000)
  }

  return (
    <div className="agent-test">
      <div className="test-description">
        <p>
          Prueba tu agente de voz simulando diferentes tipos de llamadas.
          El agente responderá según la configuración y el prompt generado.
        </p>
      </div>

      <div className="test-buttons">
        <button
          className="btn-primary"
          onClick={() => handleTest('saludo')}
          disabled={isTesting}
        >
          🎙️ Probar Saludo Inicial
        </button>
        <button
          className="btn-primary"
          onClick={() => handleTest('informacion')}
          disabled={isTesting}
        >
          ℹ️ Probar Solicitud de Información
        </button>
        {configuration.schedule && (
          <button
            className="btn-primary"
            onClick={() => handleTest('agendamiento')}
            disabled={isTesting}
          >
            📅 Probar Agendamiento
          </button>
        )}
      </div>

      {isTesting && (
        <div className="test-loading">
          <div className="spinner"></div>
          <p>Simulando llamada...</p>
        </div>
      )}

      {testResult && (
        <div className="test-result">
          <h4>Resultado de la Prueba</h4>
          <div className="test-conversation">
            <div className="conversation-item user">
              <strong>Usuario:</strong> {testResult.userMessage}
            </div>
            <div className="conversation-item agent">
              <strong>Agente:</strong> {testResult.agentResponse}
            </div>
          </div>
          <div className="test-metrics">
            <div className="metric">
              <span className="metric-label">Tipo:</span>
              <span className="metric-value">{testResult.type}</span>
            </div>
            <div className="metric">
              <span className="metric-label">Duración:</span>
              <span className="metric-value">{testResult.duration}s</span>
            </div>
            <div className="metric">
              <span className="metric-label">Estado:</span>
              <span className="metric-value success">✓ Exitosa</span>
            </div>
            <div className="metric">
              <span className="metric-label">Hora:</span>
              <span className="metric-value">{testResult.timestamp}</span>
            </div>
          </div>
        </div>
      )}

      <div className="test-info">
        <p>
          <strong>Nota:</strong> Esta es una simulación básica. En producción, el agente 
          se conectaría a un servicio de voz real (como VAPI, Twilio, etc.) para recibir 
          llamadas telefónicas reales.
        </p>
      </div>
    </div>
  )
}

export default AgentTest
