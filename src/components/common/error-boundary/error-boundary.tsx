"use client";

import { Component } from "react";
import { ErrorBoundaryState, ErrorBoundaryProps } from "./type";

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDrivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("Global ErrorBoundary:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallBack ?? (
          <div className="h-screen w-full flex items-center justify-center dark:text-dark-error-light text-light-error-light">
            Somthing Went Wrong!
          </div>
        )
      );
    }

    return this.props.children;
  }
}
