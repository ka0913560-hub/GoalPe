import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import ErrorOverlay from './components/ErrorOverlay'
import './styles.css'

/**
 * SAFETY WRAPPER: Catches top-level render errors to prevent blank white screen.
 * If any runtime error occurs during app initialization, we display an ErrorOverlay
 * instead of crashing silently. This is non-destructive and only activates on error.
 */
try {
  const rootElement = document.getElementById('root')
  
  if (!rootElement) {
    throw new Error('Root element not found. Please check your index.html file.')
  }
  
  createRoot(rootElement).render(<App />)
} catch (error) {
  console.error('Critical error during app initialization:', error)
  
  // Fallback: render error overlay directly if React root fails
  try {
    const rootElement = document.getElementById('root')
    if (rootElement) {
      createRoot(rootElement).render(
        <ErrorOverlay 
          error={error} 
          errorInfo={{ componentStack: error.stack || 'No stack trace available' }}
        />
      )
    } else {
      // Last resort: render raw HTML error message
      document.body.innerHTML = `
        <div style="padding: 20px; font-family: monospace; background: #fee; color: #c00;">
          <h1>Critical Error</h1>
          <p><strong>Message:</strong> ${error.message || 'Unknown error'}</p>
          <pre style="background: #fff; padding: 10px; overflow: auto;">${error.stack || 'No stack trace'}</pre>
          <button onclick="window.location.reload()" style="padding: 10px 20px; margin-top: 10px; cursor: pointer;">
            Reload Page
          </button>
        </div>
      `
    }
  } catch (fallbackError) {
    console.error('Failed to render error overlay:', fallbackError)
    document.body.innerHTML = `<h1 style="color:red;">Fatal Error - Please reload the page</h1>`
  }
}