import { useState } from 'react'

function AgentPreview({ prompt }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="agent-preview">
      <div className="preview-header">
        <h4>Prompt Generado Automáticamente</h4>
        <button 
          className="btn-secondary btn-small"
          onClick={handleCopy}
        >
          {copied ? '✓ Copiado' : '📋 Copiar'}
        </button>
      </div>
      <div className="prompt-content">
        <pre>{prompt}</pre>
      </div>
      <div className="preview-info">
        <p>
          ✅ Este prompt ha sido generado automáticamente a partir de tu configuración.
          El agente utilizará estas instrucciones para atender llamadas telefónicas.
        </p>
      </div>
    </div>
  )
}

export default AgentPreview
