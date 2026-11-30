import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { generateRoutes, type RouteOption, type TransportMode } from '../data/mockData';

interface RouteOptionsScreenProps {
  origin: string;
  destination: string;
  mode: TransportMode;
  preferSafe: boolean;
  onModeChange: (m: TransportMode) => void;
  onPreferSafeChange: (v: boolean) => void;
  onSelectRoute: (route: RouteOption) => void;
  onBack: () => void;
}

const MODES: TransportMode[] = ['Walk', 'Cycle', '2-Wheel', 'Car', 'Transit'];

export const RouteOptionsScreen: React.FC<RouteOptionsScreenProps> = ({
  origin,
  destination,
  mode,
  preferSafe,
  onModeChange,
  onPreferSafeChange,
  onSelectRoute,
  onBack,
}) => {
  const rawRoutes = generateRoutes(mode, destination);
  const routes = [...rawRoutes].sort((a, b) =>
    preferSafe ? b.score - a.score : a.etaMins - b.etaMins
  );

  const shortOrigin = origin.split(',')[0] || 'MG Road';
  const shortDest = destination.split(',')[0] || 'Indiranagar';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <header className="app-bar">
        <button className="icon-btn" onClick={onBack} aria-label="Back to Home">
          <ChevronLeft size={22} />
        </button>
        <div>
          <div className="app-bar-title">Choose Your Route</div>
          <div className="app-bar-sub">
            {shortOrigin} → {shortDest}
          </div>
        </div>
      </header>

      <div className="screen-body">
        {/* Transport Mode Selector */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 7 }}>
          {MODES.map((m) => {
            const active = m === mode;
            return (
              <button
                key={m}
                onClick={() => onModeChange(m)}
                style={{
                  padding: '8px 4px',
                  borderRadius: 999,
                  fontSize: 11.5,
                  fontWeight: 700,
                  background: active ? 'var(--brand-primary)' : 'var(--bg-surface)',
                  color: active ? '#ffffff' : 'var(--text-secondary)',
                  border: active ? '1px solid transparent' : '1px solid var(--border-subtle)',
                }}
              >
                {m}
              </button>
            );
          })}
        </div>

        {/* Safest First vs Fastest First */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 4,
            padding: 4,
            borderRadius: 14,
            background: 'var(--brand-soft)',
          }}
        >
          <button
            onClick={() => onPreferSafeChange(true)}
            style={{
              padding: '9px 10px',
              borderRadius: 11,
              fontSize: 13,
              fontWeight: 700,
              background: preferSafe ? 'var(--bg-surface)' : 'transparent',
              color: preferSafe ? 'var(--brand-primary)' : 'var(--text-secondary)',
            }}
          >
            Safest First
          </button>
          <button
            onClick={() => onPreferSafeChange(false)}
            style={{
              padding: '9px 10px',
              borderRadius: 11,
              fontSize: 13,
              fontWeight: 700,
              background: !preferSafe ? 'var(--bg-surface)' : 'transparent',
              color: !preferSafe ? 'var(--brand-primary)' : 'var(--text-secondary)',
            }}
          >
            Fastest First
          </button>
        </div>

        {/* Route Cards */}
        {routes.map((route, idx) => {
          const pillClass =
            route.tone === 'safe'
              ? 'pill-safe'
              : route.tone === 'caution'
                ? 'pill-caution'
                : 'pill-danger';
          const tagColor =
            route.tone === 'safe'
              ? 'var(--status-safe)'
              : route.tone === 'caution'
                ? 'var(--status-caution)'
                : 'var(--status-danger)';
          const highlightBorder = idx === 0 ? tagColor : 'var(--border-subtle)';

          return (
            <button
              key={route.id}
              onClick={() => onSelectRoute(route)}
              className="card"
              style={{
                textAlign: 'left',
                borderColor: highlightBorder,
                borderWidth: idx === 0 ? 1.8 : 1,
                display: 'flex',
                flexDirection: 'column',
                gap: 9,
                width: '100%',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 10,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      color: tagColor,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {idx === 0 && !preferSafe ? 'FASTEST OPTION' : route.tag}
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2, color: 'var(--text-primary)' }}>
                    {route.title}
                  </div>
                </div>
                <span className={`pill ${pillClass}`}>{route.score} / 100</span>
              </div>

              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
                {route.etaMins} mins · {route.distanceKm} km · {mode}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {route.chips.map((ch) => (
                  <span
                    key={ch}
                    className={`pill ${pillClass}`}
                    style={{ borderRadius: 8, padding: '4px 8px' }}
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
