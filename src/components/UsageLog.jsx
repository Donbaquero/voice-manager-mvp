function UsageLog({ logs }) {
  if (logs.length === 0) {
    return (
      <div className="usage-log empty">
        <p>No hay registros de uso aún. Las pruebas y activaciones aparecerán aquí.</p>
      </div>
    )
  }

  return (
    <div className="usage-log">
      <div className="log-table-container">
        <table className="log-table">
          <thead>
            <tr>
              <th>Fecha y Hora</th>
              <th>Plantilla</th>
              <th>Negocio</th>
              <th>Tipo</th>
              <th>Estado</th>
              <th>Duración</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => (
              <tr key={log.id}>
                <td>{log.date}</td>
                <td>{log.template_name}</td>
                <td>{log.business_name}</td>
                <td>
                  {log.test_type || 'Activación'}
                </td>
                <td>
                  <span className={`status-badge ${log.status.toLowerCase().replace(/\s+/g, '-')}`}>
                    {log.status}
                  </span>
                </td>
                <td>
                  {log.duration ? `${log.duration}s` : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="log-summary">
        <p>
          <strong>Total de registros:</strong> {logs.length}
        </p>
      </div>
    </div>
  )
}

export default UsageLog
