import React, { useEffect, useState } from 'react';
import { ChevronLeft, CheckCircle2, ShieldCheck, Navigation, AlertTriangle } from 'lucide-react';
import { SafetyMap } from '../components/SafetyMap';
import type { RouteOption, SafeHaven } from '../data/mockData';

interface RouteDetailsScreenProps {
  route: RouteOption;
  havens: SafeHaven[];
  onBack: () => void;
  onOpenHavens: () => void;
  onTriggerSOS: () => void;
  onCompleteJourney: (route: RouteOption) => void;
  onNotify: (msg: string) => void;
}

export const RouteDetailsScreen: React.FC<RouteDetailsScreenProps> = ({
  route,
  havens,
  onBack,
  onOpenHavens,
  onTriggerSOS,
  onCompleteJourney,
  onNotify,
}) => {
  const [navigating, setNavigating] = useState(false);
  const [progress, setProgress] = useState(0.15);
  const [deviated, setDeviated] = useState(false);
  const [showDeviationModal, setShowDeviationModal] = useState(false);

  useEffect(() => {
    if (!navigating || deviated) return;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 0.96) {
          clearInterval(timer);
          setNavigating(false);
          onCompleteJourney(route);
          onNotify('Arrived safely! Journey logged to history.');
          return 1;
        }
        return prev + 0.08;
      });
    }, 900);
    return () => clearInterval(timer);
  }, [navigating, deviated, onCompleteJourney, onNotify, route]);

  const toneColor =
    route.tone === 'safe'
      ? 'var(--status-safe)'
      : route.tone === 'caution'
        ? 'var(--status-caution)'
        : 'var(--status-danger)';
  const toneSoft =
    route.tone === 'safe'
      ? 'var(--status-safe-soft)'
      : route.tone === 'caution'
        ? 'var(--status-caution-soft)'
        : 'var(--status-danger-soft)';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden', position: 'relative' }}>
      <header className="app-bar">
        <button className="icon-btn" onClick={onBack} aria-label="Back to Route Options">
          <ChevronLeft size={22} />
        </button>
        <div>
          <div className="app-bar-title">Safer Route Details</div>
          <div className="app-bar-sub">
            {route.title} · {route.etaMins} mins
          </div>
        </div>
      </header>

      <div className="screen-body">
        <div style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
          <SafetyMap
            height={180}
            selectedPath={route.pathId}
            havens={havens}
            navProgress={navigating ? progress : undefined}
            deviated={deviated}
          />
        </div>

        {navigating && (
          <div
            className="card"
            style={{
              background: deviated ? 'var(--status-danger-soft)' : 'var(--status-safe-soft)',
              borderColor: deviated ? 'var(--status-danger)' : 'var(--status-safe)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              padding: '10px 14px',
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: deviated ? 'var(--status-danger)' : 'var(--status-safe)' }}>
                {deviated ? 'Significant Route Deviation!' : 'Safe Navigation Active'}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                {Math.round(progress * 100)}% completed · Live GPS Guard ON
              </div>
            </div>
            <button
              onClick={() => {
                setDeviated(true);
                setShowDeviationModal(true);
              }}
              className="pill pill-danger"
              style={{ padding: '6px 10px' }}
            >
              Simulate Deviation
            </button>
          </div>
        )}

        {/* Score Summary Card */}
        <div
          className="card"
          style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 16px' }}
        >
          <div
            style={{
              width: 74,
              height: 74,
              borderRadius: 999,
              background: toneSoft,
              border: `3px solid ${toneColor}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 27,
              fontWeight: 800,
              color: toneColor,
              flexShrink: 0,
            }}
          >
            {route.score}
          </div>

          <div>
            <span className={`pill ${route.tone === 'safe' ? 'pill-safe' : route.tone === 'caution' ? 'pill-caution' : 'pill-danger'}`}>
              {route.score >= 80 ? 'Very Safe' : route.score >= 65 ? 'Moderate' : 'Caution'} · {route.confidence}% Confidence
            </span>
            <div style={{ fontSize: 16, fontWeight: 700, marginTop: 5 }}>{route.title}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
              {route.distanceKm} km · {route.etaMins} mins · 2 Safe Havens on route
            </div>
          </div>
        </div>

        {/* Safety Breakdown */}
        <div style={{ fontSize: 15, fontWeight: 700 }}>Why this route is safer</div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {route.factors.map((f) => {
            const col =
              f.tone === 'safe'
                ? 'var(--status-safe)'
                : f.tone === 'indigo'
                  ? 'var(--brand-indigo)'
                  : 'var(--status-caution)';
            return (
              <div
                key={f.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  fontSize: 12.5,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle2 size={16} color={col} style={{ flexShrink: 0 }} />
                  <span style={{ fontWeight: 500 }}>{f.label}</span>
                </div>
                <span style={{ fontWeight: 700, color: col, flexShrink: 0 }}>{f.metric}</span>
              </div>
            );
          })}
        </div>

        {/* CTAs */}
        <button
          className="btn-primary"
          onClick={() => {
            if (navigating) {
              setNavigating(false);
              setDeviated(false);
              onNotify('Navigation paused.');
            } else {
              setProgress(0.15);
              setDeviated(false);
              setNavigating(true);
              onNotify('Safe Navigation started — monitoring your route.');
            }
          }}
        >
          <Navigation size={18} />
          <span>{navigating ? 'Stop Safe Navigation' : 'Start Safe Navigation'}</span>
        </button>

        <button className="btn-soft" onClick={onOpenHavens}>
          <ShieldCheck size={18} />
          <span>View Safe Havens on Route</span>
        </button>
      </div>

      {/* Deviation Alert Modal */}
      {showDeviationModal && (
        <div className="modal-overlay">
          <div className="modal-sheet">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--status-danger)' }}>
              <AlertTriangle size={24} />
              <h3 style={{ fontSize: 18, fontWeight: 800 }}>You're off your planned route</h3>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Lumina detected a deviation away from the well-lit corridor. Did you take a wrong turn or need help?
            </p>
            <button
              className="btn-primary"
              style={{ background: 'var(--status-safe)' }}
              onClick={() => {
                setDeviated(false);
                setShowDeviationModal(false);
                onNotify("Marked safe — resuming route monitoring.");
              }}
            >
              Continue (I'm Safe)
            </button>
            <button
              className="btn-soft"
              onClick={() => {
                setDeviated(false);
                setShowDeviationModal(false);
                setProgress(0.2);
                onNotify('Rerouted back to the safest well-lit corridor!');
              }}
            >
              Reroute to Safest Path
            </button>
            <button
              className="btn-danger"
              onClick={() => {
                setShowDeviationModal(false);
                onTriggerSOS();
              }}
            >
              Trigger Emergency SOS
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
