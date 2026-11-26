import React from 'react';

export default function SpaceFallback() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black">
      {/* Subtle monochrome starfield CSS backdrop */}
      <div
        className="absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            'radial-gradient(1px 1px at 12% 18%, #ffffff, transparent), radial-gradient(1px 1px at 28% 42%, #d4d4d8, transparent), radial-gradient(1.5px 1.5px at 48% 12%, #e4e4e7, transparent), radial-gradient(1px 1px at 72% 28%, #ffffff, transparent), radial-gradient(1.2px 1.2px at 88% 19%, #d4d4d8, transparent), radial-gradient(1px 1px at 18% 72%, #e4e4e7, transparent), radial-gradient(1.2px 1.2px at 64% 64%, #ffffff, transparent), radial-gradient(1px 1px at 84% 78%, #d4d4d8, transparent)',
          backgroundSize: '100% 100%',
        }}
      />
    </div>
  );
}
