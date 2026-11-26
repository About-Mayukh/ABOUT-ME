import React, { Suspense, lazy } from 'react';
import SpaceFallback from './SpaceFallback';

const LazySpaceScene = lazy(() => import('./SpaceScene'));

class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function SpaceBackdrop({
  enableFull3D,
  enableLite3D,
  scrollProgressRef,
  mouseRef,
}) {
  if (!enableFull3D && !enableLite3D) {
    return <SpaceFallback />;
  }

  const isLite = Boolean(enableLite3D);
  const starCount = isLite ? 420 : 1700;

  return (
    <WebGLErrorBoundary fallback={<SpaceFallback />}>
      <Suspense fallback={<SpaceFallback />}>
        <LazySpaceScene
          scrollProgressRef={scrollProgressRef}
          mouseRef={mouseRef}
          starCount={starCount}
          isLite={isLite}
        />
      </Suspense>
    </WebGLErrorBoundary>
  );
}
