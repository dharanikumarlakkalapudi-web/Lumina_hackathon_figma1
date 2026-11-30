import React, { useState } from 'react';
import {
  MapPin,
  Search,
  Home as HomeIcon,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  AlertTriangle,
  Flag,
  Users,
} from 'lucide-react';
import { SafetyMap } from '../components/SafetyMap';
import { BENGALURU_PLACES, type SafeHaven, type SavedPlaces } from '../data/mockData';

interface HomeScreenProps {
  userName: string;
  origin: string;
  destination: string;
  savedPlaces: SavedPlaces;
  havens: SafeHaven[];
  onOriginChange: (v: string) => void;
  onDestinationChange: (v: string) => void;
  onPlanRoute: (origin: string, destination: string) => void;
  onQuickAction: (action: 'sos' | 'havens' | 'report' | 'community') => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  userName,
  origin,
  destination,
  savedPlaces,
  havens,
  onOriginChange,
  onDestinationChange,
  onPlanRoute,
  onQuickAction,
}) => {
  const [showDestList, setShowDestList] = useState(false);

  const suggestions = BENGALURU_PLACES.filter((p) =>
    p.toLowerCase().includes(destination.trim().toLowerCase())
  ).slice(0, 4);

  const firstName = userName.split(' ')[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <SafetyMap height={188} selectedPath="safe" havens={havens} />

      <div className="screen-body" style={{ paddingTop: 14, gap: 13 }}>
        {/* Greeting + GPS Live badge */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }}>
              Hi, {firstName}
            </h2>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              Where would you like to go safely?
            </p>
          </div>
          <span className="pill pill-safe">
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: 999,
                background: 'var(--status-safe)',
                display: 'inline-block',
              }}
            />
            GPS Live
          </span>
        </div>

        {/* Route Search Card */}
        <div className="card" style={{ padding: '10px 14px', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <MapPin size={17} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
            <input
              value={origin}
              onChange={(e) => onOriginChange(e.target.value)}
              placeholder="Current location"
              aria-label="Origin location"
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--text-primary)',
                fontSize: 13,
                fontWeight: 500,
                width: '100%',
                outline: 'none',
              }}
            />
          </div>

          <div
            style={{
              height: 1,
              background: 'var(--border-subtle)',
              margin: '9px 0',
            }}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Search size={17} color="var(--text-secondary)" style={{ flexShrink: 0 }} />
            <input
              value={destination}
              onFocus={() => setShowDestList(true)}
              onBlur={() => setTimeout(() => setShowDestList(false), 160)}
              onChange={(e) => {
                onDestinationChange(e.target.value);
                setShowDestList(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && destination.trim()) {
                  onPlanRoute(origin || 'MG Road Metro, Bengaluru', destination.trim());
                }
              }}
              placeholder="Search destination (e.g. Indiranagar 100ft Rd)"
              aria-label="Destination"
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--text-primary)',
                fontSize: 13,
                fontWeight: 600,
                width: '100%',
                outline: 'none',
              }}
            />
          </div>

          {showDestList && suggestions.length > 0 && (
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: '100%',
                marginTop: 6,
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 16,
                boxShadow: '0 12px 28px rgba(0,0,0,0.14)',
                zIndex: 25,
                overflow: 'hidden',
              }}
            >
              {suggestions.map((place) => (
                <button
                  key={place}
                  type="button"
                  onMouseDown={() => {
                    onDestinationChange(place);
                    setShowDestList(false);
                  }}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    textAlign: 'left',
                    fontSize: 13,
                    color: 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  <MapPin size={14} color="var(--brand-primary)" />
                  <span>{place}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Saved Places Pills */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {[
            { label: 'Home', addr: savedPlaces.home, Icon: HomeIcon },
            { label: 'Work', addr: savedPlaces.work, Icon: Briefcase },
            { label: 'Campus', addr: savedPlaces.campus, Icon: GraduationCap },
          ].map(({ label, addr, Icon }) => (
            <button
              key={label}
              onClick={() => {
                onDestinationChange(addr);
                onPlanRoute(origin || 'MG Road Metro, Bengaluru', addr);
              }}
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 14,
                padding: '9px 10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              <Icon size={15} color="var(--brand-primary)" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Primary CTA */}
        <button
          className="btn-primary"
          onClick={() =>
            onPlanRoute(
              origin.trim() || 'MG Road Metro, Bengaluru',
              destination.trim() || 'Indiranagar 100ft Road, Bengaluru'
            )
          }
        >
          Plan Safe Route
        </button>

        {/* AI Safety Banner */}
        <div
          style={{
            background: 'var(--brand-soft)',
            borderRadius: 16,
            padding: '11px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <ShieldCheck size={28} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>Safety-First AI Routing</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 2 }}>
              Scored on street lighting, crowd density & 24/7 havens
            </div>
          </div>
        </div>

        {/* 4 Quick Action Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 9 }}>
          {[
            {
              id: 'sos' as const,
              label: 'SOS',
              bg: 'var(--status-danger-soft)',
              fg: 'var(--status-danger)',
              Icon: AlertTriangle,
            },
            {
              id: 'havens' as const,
              label: 'Safe Haven',
              bg: 'var(--brand-indigo-soft)',
              fg: 'var(--brand-indigo)',
              Icon: ShieldCheck,
            },
            {
              id: 'report' as const,
              label: 'Report',
              bg: 'var(--status-caution-soft)',
              fg: 'var(--status-caution)',
              Icon: Flag,
            },
            {
              id: 'community' as const,
              label: 'Community',
              bg: 'var(--status-safe-soft)',
              fg: 'var(--status-safe)',
              Icon: Users,
            },
          ].map(({ id, label, bg, fg, Icon }) => (
            <button
              key={id}
              onClick={() => onQuickAction(id)}
              style={{
                background: bg,
                borderRadius: 16,
                padding: '12px 4px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                color: 'var(--text-primary)',
              }}
            >
              <Icon size={21} color={fg} />
              <span style={{ fontSize: 11, fontWeight: 700 }}>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
