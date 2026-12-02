/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

const DesignSystemVisual: React.FC = () => {
  return (
    <div className="relative h-full w-full bg-[#191a3d] flex items-center justify-center p-6 md:p-10 overflow-hidden select-none">
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(168,251,211,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,251,211,0.18) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Ambient corner glow */}
      <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#4fb7b3]/25 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-[#637ab9]/30 blur-2xl pointer-events-none" />

      {/* Editorial Design Specimen Card */}
      <div className="relative z-10 w-full max-w-sm border border-white/15 bg-[#232454]/90 p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
          <span className="text-xs font-mono tracking-widest text-[#a8fbd3]">
            SISTEMA VISUAL · UI
          </span>
          <span className="text-xs font-mono text-white/60 tabular-nums">
            GRID 12 COL
          </span>
        </div>

        {/* Typographic Specimen */}
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <div className="font-heading text-5xl md:text-6xl font-bold leading-none text-white tracking-tight">
              Aa
            </div>
            <p className="text-xs text-white/70 mt-2">
              Syncopate + Space Grotesk
            </p>
          </div>
          <svg
            viewBox="0 0 80 80"
            className="w-16 h-16 shrink-0"
            aria-hidden="true"
          >
            <circle cx="40" cy="40" r="32" fill="none" stroke="#4fb7b3" strokeWidth="1.5" strokeDasharray="4 4" />
            <rect x="22" y="22" width="36" height="36" fill="none" stroke="#a8fbd3" strokeWidth="1.5" />
            <circle cx="40" cy="40" r="8" fill="#a8fbd3" />
          </svg>
        </div>

        {/* Palette Swatches */}
        <div className="grid grid-cols-4 gap-2 mb-5">
          {[
            { hex: '#31326f', label: 'Índigo' },
            { hex: '#637ab9', label: 'Azul' },
            { hex: '#4fb7b3', label: 'Teal' },
            { hex: '#a8fbd3', label: 'Menta' },
          ].map((swatch) => (
            <div key={swatch.hex} className="space-y-1.5">
              <div
                className="h-9 w-full border border-white/15"
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="text-[10px] font-mono text-white/70 truncate">
                {swatch.label}
              </div>
            </div>
          ))}
        </div>

        {/* Component Tokens Preview */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs text-white/75">
          <span>Componentes Modulares</span>
          <span className="font-mono text-[#a8fbd3]">React · CSS</span>
        </div>
      </div>
    </div>
  );
};

export default DesignSystemVisual;
