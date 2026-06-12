import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

interface FeatureRouteProps {
  enabled: boolean;
  children: ReactNode;
}

export function FeatureRoute({ enabled, children }: FeatureRouteProps) {
  if (!enabled) {
    return <Navigate to="/" replace />;
  }

  return children;
}
