import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  /** 自定义 fallback，默认使用内置样式 */
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * Error Boundary — 捕获子组件渲染错误
 *
 * React 类组件独有的错误捕获能力 (getDerivedStateFromError + componentDidCatch)。
 * 放置在路由外层可防止单个页面崩溃导致整个应用白屏。
 *
 * 使用:
 *   <ErrorBoundary>
 *     <AppRoutes />
 *   </ErrorBoundary>
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="max-w-2xl mx-auto mt-24 text-center" role="alert">
          <h1 className="text-4xl font-bold text-red-500">Something went wrong</h1>
          <p className="mt-4 text-gray-600">
            An unexpected error occurred. Please try refreshing the page.
          </p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Try Again
          </button>
          {this.state.error && (
            <details className="mt-6 text-left max-w-lg mx-auto">
              <summary className="text-sm text-gray-400 cursor-pointer">Error details</summary>
              <pre className="mt-2 p-3 bg-gray-100 rounded text-xs overflow-auto">
                {this.state.error.message}
              </pre>
            </details>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}
