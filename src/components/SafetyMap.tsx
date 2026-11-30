import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import type { SafeHaven } from '../data/mockData';

interface SafetyMapProps {
  height?: number;
  selectedPath?: 'safe' | 'balanced' | 'shortcut';
  havens: SafeHaven[];
  zoneLabel?: string;
  navProgress?: number; // 0..1 when actively navigating
  deviated?: boolean;
  onSelectHaven?: (haven: SafeHaven) => void;
}

const ROUTE_PATHS: Record<'safe' | 'balanced' | 'shortcut', string> = {
  safe: 'M 44 152 C 102 146, 134 94, 196 86 C 244 80, 274 56, 316 42',
  balanced: 'M 44 152 C 118 148, 178 124, 232 96 C 272 76, 294 58, 316 42',
  shortcut: 'M 44 152 C 122 174, 214 156, 276 108 C 296 92, 308 64, 316 42',
};

function interpolatePoint(t: number, deviated: boolean): { x: number; y: number } {
  const clamped = Math.max(0, Math.min(1, t));
  const x = 44 + (316 - 44) * clamped;
  const y = 152 - (152 - 42) * clamped - Math.sin(clamped * Math.PI) * 18;
  return deviated ? { x: x + 16, y: y + 34 } : { x, y };
}

export const SafetyMap: React.FC<SafetyMapProps> = ({
  height = 196,
  selectedPath = 'safe',
  havens,
  zoneLabel = 'Bengaluru · High Safety Zone',
  navProgress,
  deviated = false,
  onSelectHaven,
}) => {
  const [activePin, setActivePin] = useState<SafeHaven | null>(null);
  const livePos = navProgress !== undefined ? interpolatePoint(navProgress, deviated) : null;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height,
        background: 'var(--bg-map)',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 360 190"
        preserveAspectRatio="xMidYMid slice"
        aria-label="Interactive Bengaluru Safety Map"
      >
        {/* Park & Green Safe Blocks */}
        <rect x="16" y="18" width="102" height="60" rx="14" fill="#10B981" fillOpacity="0.16" />
        <rect x="242" y="114" width="100" height="58" rx="14" fill="#10B981" fillOpacity="0.14" />

        {/* Stylized Street Grid */}
        <path
          d="M0 58 L360 48 M0 132 L360 140 M98 0 L118 190 M258 0 L240 190"
          stroke="#FFFFFF"
          strokeOpacity="0.88"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M0 95 L360 88 M182 0 L170 190"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="5"
        />

        {/* Secondary Alternate Route */}
        <path
          d={ROUTE_PATHS.balanced}
          fill="none"
          stroke="#F59E0B"
          strokeWidth={selectedPath === 'balanced' ? 5.5 : 3}
          strokeDasharray={selectedPath === 'balanced' ? undefined : '6 6'}
          strokeLinecap="round"
          opacity={selectedPath === 'balanced' ? 1 : 0.72}
        />

        {/* Shortcut Route if selected */}
        {selectedPath === 'shortcut' && (
          <path
            d={ROUTE_PATHS.shortcut}
            fill="none"
            stroke="#EF4444"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        )}

        {/* Primary Safe Route */}
        <path
          d={ROUTE_PATHS.safe}
          fill="none"
          stroke="#10B981"
          strokeWidth={selectedPath === 'safe' ? 6 : 3.5}
          strokeLinecap="round"
          opacity={selectedPath === 'safe' ? 1 : 0.55}
        />

        {/* Origin & Destination Pins */}
        <circle cx="44" cy="152" r="9" fill="#F43F7A" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="316" cy="42" r="9" fill="#10B981" stroke="#FFFFFF" strokeWidth="3" />

        {/* Clickable Safe Haven Markers */}
        {havens.slice(0, 3).map((haven) => (
          <g
            key={haven.id}
            style={{ cursor: 'pointer' }}
            onClick={() => {
              setActivePin(haven);
              onSelectHaven?.(haven);
            }}
          >
            <circle
              cx={haven.mapX}
              cy={haven.mapY}
              r="11"
              fill="#4F46E5"
              stroke="#FFFFFF"
              strokeWidth="2.8"
            />
            <text
              x={haven.mapX}
              y={haven.mapY + 3.5}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9"
              fontWeight="800"
            >
              {haven.category[0]}
            </text>
          </g>
        ))}

        {/* Live Navigation User Marker */}
        {livePos && (
          <g>
            <circle
              cx={livePos.x}
              cy={livePos.y}
              r="15"
              fill={deviated ? '#EF4444' : '#F43F7A'}
              fillOpacity="0.24"
            />
            <circle
              cx={livePos.x}
              cy={livePos.y}
              r="7.5"
              fill={deviated ? '#EF4444' : '#F43F7A'}
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
          </g>
        )}
      </svg>

      {/* Top Left Zone Pill */}
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: 12,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '5px 10px',
          borderRadius: 999,
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          fontSize: 11,
          fontWeight: 700,
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        }}
      >
        <ShieldCheck size={14} color={deviated ? '#EF4444' : '#10B981'} />
        <span>{deviated ? 'Off Planned Safe Corridor!' : zoneLabel}</span>
      </div>

      {/* Selected Pin Tooltip */}
      {activePin && (
        <button
          onClick={() => setActivePin(null)}
          style={{
            position: 'absolute',
            bottom: 10,
            left: 12,
            right: 12,
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 12,
            padding: '8px 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 12,
            textAlign: 'left',
            boxShadow: '0 6px 16px rgba(0,0,0,0.12)',
          }}
        >
          <div>
            <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{activePin.name}</div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
              {activePin.distanceKm} km · {activePin.status}
            </div>
          </div>
          <span className="pill pill-indigo">24/7 Safe</span>
        </button>
      )}
    </div>
  );
};
