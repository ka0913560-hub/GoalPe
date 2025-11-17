import React from 'react'

/**
 * PageErrorBoundary - Component-level error boundary
 * 
 * SAFETY: Wraps individual pages to catch runtime errors and prevent white screen.
 * Shows a friendly fallback UI instead of breaking the entire app.
 * Non-destructive: Only renders error UI when an actual error occurs.
 */
class PageErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Page Error Caught:', error, errorInfo)
    this.setState({ error, errorInfo })
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null })
    // Optionally navigate to home page
    if (this.props.onReset) {
      this.props.onReset()
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-error-fallback">
          <div className="error-icon">⚠️</div>
          <h2 className="error-title">Something went wrong</h2>
          <p className="error-message">
            {this.state.error?.message || 'An unexpected error occurred on this page'}
          </p>
          <div className="error-actions">
            <button 
              className="btn-primary" 
              onClick={this.handleReset}
            >
              Try Again
            </button>
            <button 
              className="btn-secondary" 
              onClick={() => window.location.href = '/'}
            >
              Go to Home
            </button>
          </div>
          {this.props.showDetails && this.state.errorInfo && (
            <details className="error-details">
              <summary>Technical Details</summary>
              <pre className="error-stack">
                {this.state.error?.stack || 'No stack trace available'}
              </pre>
            </details>
          )}
        </div>
      )
    }

    return this.props.children
  }
}

export default PageErrorBoundary
