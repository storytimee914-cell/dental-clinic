import * as React from "react";
import { cn } from "../../lib/utils";

interface WebGLErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface WebGLErrorBoundaryState {
  hasError: boolean;
}

export class WebGLErrorBoundary extends React.Component<
  WebGLErrorBoundaryProps,
  WebGLErrorBoundaryState
> {
  declare props: WebGLErrorBoundaryProps;
  
  state: WebGLErrorBoundaryState = {
    hasError: false,
  };

  constructor(props: WebGLErrorBoundaryProps) {
    super(props);
  }

  static getDerivedStateFromError(_: Error): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.warn("WebGL Error Boundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <WebGLFallback className="absolute inset-0" />
        )
      );
    }
    return this.props.children;
  }
}

export function WebGLFallback({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "bg-gradient-to-br from-teal-900/10 via-slate-900/20 to-sky-900/10 dark:from-teal-950/40 dark:via-slate-950/60 dark:to-sky-950/40 opacity-90",
        className
      )}
    />
  );
}
