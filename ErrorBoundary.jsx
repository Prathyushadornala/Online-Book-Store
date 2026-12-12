import { Component } from 'react'
export default class ErrorBoundary extends Component {
  state = { err: null }
  static getDerivedStateFromError(err) { return { err } }
  render() {
    if (!this.state.err) return this.props.children
    return <div className="container empty py-5"><i className="bi bi-bug empty-ico" /><h2>Something went wrong</h2><p className="text-body-secondary">{String(this.state.err.message || this.state.err)}</p><button className="btn btn-brand" onClick={() => { this.setState({ err: null }); location.hash = '#/' }}>Back to home</button></div>
  }
}
