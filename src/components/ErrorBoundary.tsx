import React from 'react';
import { OWNER } from '../data/portfolioData';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('3D scene render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="webgl-fallback">
          <div className="loader-emblem">{OWNER.name}</div>
          <p style={{ maxWidth: 460, color: '#94a3b8', lineHeight: 1.6 }}>
            The interactive 3D railway view could not initialize WebGL on this device. You can still reach out directly below.
          </p>
          <a className="btn-primary-cinematic" href={`mailto:${OWNER.email}`}>
            Contact via Email
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}
