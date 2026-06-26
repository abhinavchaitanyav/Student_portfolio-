import { Component } from 'react'

// Error boundaries must currently be class components — there is no
// hook equivalent for getDerivedStateFromError / componentDidCatch.
// This wraps the routed page content so a crash in one page shows a
// friendly fallback instead of a blank white screen.
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    // In a real app this is where you'd log to a monitoring service.
    console.error('ErrorBoundary caught an error:', error, info)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback fade-in">
          <h2>Something went wrong</h2>
          <p>
            This section hit an unexpected error
            {this.state.error?.message ? `: "${this.state.error.message}"` : '.'}
          </p>
          <button className="btn btn-primary" onClick={this.handleReset}>
            Try again
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
