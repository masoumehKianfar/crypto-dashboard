import { ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallBack: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export type { ErrorBoundaryProps, ErrorBoundaryState };
