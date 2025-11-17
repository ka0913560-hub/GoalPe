import React from 'react'

/**
 * ErrorOverlay Component
 * 
 * SAFETY: Displays runtime errors with full stack trace to prevent blank white screen.
 * This component only appears when a critical error occurs. It provides:
 * - Error message and stack trace
 * - Timestamp of error
 * - Reload button
 * - Instructions to open browser console
 * 
 * Non-destructive: Only renders when passed an error prop.
 */
function ErrorOverlay({ error, errorInfo }) {
  const timestamp = new Date().toLocaleString()
  
  const copyStack = () => {
    const stackText = `Error: ${error?.message || 'Unknown error'}\n\nStack:\n${errorInfo?.componentStack || error?.stack || 'No stack available'}\n\nTimestamp: ${timestamp}`
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(stackText)
        .then(() => alert('Error details copied to clipboard'))
        .catch(() => console.log('Could not copy to clipboard'))
    }
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: '#fee',
      color: '#c00',
      fontFamily: 'monospace',
      padding: '20px',
      overflowY: 'auto',
      zIndex: 99999
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '10px' }}>
          ⚠️ Application Error
        </h1>
        
        <p style={{ fontSize: '14px', marginBottom: '20px', color: '#666' }}>
          <strong>Timestamp:</strong> {timestamp}
        </p>
        
        <div style={{
          backgroundColor: '#fff',
          padding: '15px',
          borderRadius: '4px',
          marginBottom: '20px',
          border: '2px solid #c00'
        }}>
          <h2 style={{ fontSize: '18px', marginBottom: '10px' }}>Error Message:</h2>
          <p style={{ fontSize: '14px', color: '#000' }}>
            {error?.message || 'An unknown error occurred'}
          </p>
        </div>
        
        <div style={{
          backgroundColor: '#fff',
          padding: '15px',
          borderRadius: '4px',
          marginBottom: '20px',
          border: '1px solid #ccc'
        }}>
          <h2 style={{ fontSize: '18px', marginBottom: '10px' }}>Stack Trace:</h2>
          <pre style={{
            fontSize: '12px',
            color: '#000',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            maxHeight: '300px',
            overflowY: 'auto',
            margin: 0
          }}>
            {errorInfo?.componentStack || error?.stack || 'No stack trace available'}
          </pre>
        </div>
        
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button 
            onClick={() => window.location.reload()}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              backgroundColor: '#c00',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#a00'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#c00'}
          >
            🔄 Reload Page
          </button>
          
          <button 
            onClick={copyStack}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              backgroundColor: '#666',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#555'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#666'}
          >
            📋 Copy Error Details
          </button>
          
          <button 
            onClick={() => {
              console.error('Error details:', { error, errorInfo, timestamp })
              alert('Press F12 or Ctrl+Shift+I (Cmd+Option+I on Mac) to open Developer Console')
            }}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              backgroundColor: '#007acc',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#005a9e'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#007acc'}
          >
            🔧 Open Console
          </button>
        </div>
        
        <div style={{
          marginTop: '30px',
          padding: '15px',
          backgroundColor: '#fffbcc',
          border: '1px solid #e6db55',
          borderRadius: '4px'
        }}>
          <h3 style={{ fontSize: '16px', marginBottom: '10px', color: '#000' }}>
            Troubleshooting Tips:
          </h3>
          <ul style={{ fontSize: '14px', color: '#333', margin: 0, paddingLeft: '20px' }}>
            <li>Clear your browser cache and reload</li>
            <li>Check browser console (F12) for more details</li>
            <li>Ensure you're using a modern browser (Chrome, Firefox, Edge, Safari)</li>
            <li>Try disabling browser extensions</li>
            <li>Check if localStorage is enabled</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ErrorOverlay
