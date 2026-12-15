import { ReactNode } from "react";

interface ErrorBoundrayProps {
  children: ReactNode;
  fallBack: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export type { ErrorBoundrayProps, ErrorBoundaryState };
