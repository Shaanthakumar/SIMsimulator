import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ModelErrorBoundaryProps {
  children: React.ReactNode;
  fallbackTitle?: string;
  fallbackMessage?: string;
  posterImage?: string;
  onReset?: () => void;
}

interface ModelErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ModelErrorBoundary extends React.Component<
  ModelErrorBoundaryProps,
  ModelErrorBoundaryState
> {
  constructor(props: ModelErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ModelErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Unable to load the 3D scene.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('[Viewer3D] Model error boundary caught:', error);
  }

  handleRetry = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
    this.props.onReset?.();
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="viewer-fallback" role="alert">
          {this.props.posterImage && (
            <img
              src={this.props.posterImage}
              alt="Simulator fallback preview"
              className="viewer-fallback__poster"
            />
          )}
          <div className="viewer-fallback__content">
            <AlertTriangle size={28} aria-hidden="true" className="viewer-fallback__icon" />
            <h3 className="viewer-fallback__title">
              {this.props.fallbackTitle ?? '3D model unavailable'}
            </h3>
            <p className="viewer-fallback__message">
              {this.props.fallbackMessage ?? this.state.errorMessage}
            </p>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={this.handleRetry}
            >
              <RotateCcw size={15} aria-hidden="true" />
              Try again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
