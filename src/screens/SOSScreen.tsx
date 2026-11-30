import React, { useEffect, useState } from 'react';
import { ShieldCheck, Phone, Share2, CheckCircle2, Navigation } from 'lucide-react';
import type { EmergencyContact, SafeHaven } from '../data/mockData';

interface SOSScreenProps {
  contacts: EmergencyContact[];
  havens: SafeHaven[];
  motionGuardEnabled: boolean;
  initialFocusHavens?: boolean;
  onNotify: (msg: string) => void;
}

const HAVEN_FILTERS = ['All', 'Police', 'Hospital', 'Pharmacy', 'Metro'] as const;

export const SOSScreen: React.FC<SOSScreenProps> = ({
  contacts,
  havens,
  motionGuardEnabled,
  initialFocusHavens = false,
  onNotify,
}) => {
  const [countdown, setCountdown] = useState<number | null>(null);
  const [dispatched, setDispatched] = useState(false);
  const [filter, setFilter] = useState<(typeof HAVEN_FILTERS)[number]>('All');

  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      setCountdown(null);
      setDispatched(true);
      onNotify(`SOS alert sent to ${contacts.length} emergency contact(s)!`);
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => (c !== null ? c - 1 : null)), 1000);
    return () => clearTimeout(timer);
  }, [countdown, contacts.length, onNotify]);

  const primaryContact = contacts[0] || { name: 'Emergency 112', phone: '112' };

  const filteredHavens =
    filter === 'All' ? havens : havens.filter((h) => h.category === filter);

  const handleShareGPS = async () => {
    const shareText =
      'Lumina Live Safety Share: I am currently near MG Road Metro, Bengaluru (12.9756, 77.6066). Track me safely.';
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
      }
      onNotify('Live GPS safety link copied & ready to share!');
    } catch {
      onNotify('Live GPS coordinates prepared for sharing.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <header className="app-bar">
        <div>
          <div className="app-bar-title">
            {initialFocusHavens ? 'Verified Safe Havens & SOS' : 'Emergency SOS'}
          </div>
          <div className="app-bar-sub">Instant GPS alert to trusted contacts</div>
        </div>
      </header>

      <div className="screen-body" style={{ alignItems: 'center', gap: 13 }}>
        {/* Motion Guard Pill */}
        <span className={`pill ${motionGuardEnabled ? 'pill-safe' : 'pill-caution'}`}>
          <ShieldCheck size={14} />
          <span>Motion Disturbance Guard · {motionGuardEnabled ? 'ACTIVE' : 'PAUSED'}</span>
        </span>

        {/* Pulsing SOS Orb */}
        {!dispatched ? (
          <div className="sos-ring">
            <button
              className={`sos-core ${countdown !== null ? 'counting' : ''}`}
              onClick={() => {
                if (countdown !== null) {
                  setCountdown(null);
                  onNotify('SOS countdown cancelled.');
                } else {
                  setCountdown(3);
                }
              }}
              aria-label={countdown !== null ? 'Cancel SOS countdown' : 'Trigger Emergency SOS'}
            >
              <span style={{ fontSize: 40, fontWeight: 800, lineHeight: 1 }}>
                {countdown !== null ? countdown : 'SOS'}
              </span>
              <span style={{ fontSize: 11.5, fontWeight: 600, opacity: 0.94 }}>
                {countdown !== null ? 'Tap to Cancel' : 'Tap · 3s Dispatch'}
              </span>
            </button>
          </div>
        ) : (
          <div
            className="card"
            style={{
              width: '100%',
              background: 'var(--status-safe-soft)',
              borderColor: 'var(--status-safe)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <CheckCircle2 size={36} color="var(--status-safe)" />
            <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--status-safe)' }}>
              SOS Dispatched Successfully
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Live coordinates (12.9756° N, 77.6066° E) sent to{' '}
              <strong>{contacts.map((c) => c.name).join(', ')}</strong>.
            </p>
            <button
              className="btn-soft"
              style={{ height: 40, marginTop: 2 }}
              onClick={() => setDispatched(false)}
            >
              I'm Safe — Reset Alert
            </button>
          </div>
        )}

        <p
          style={{
            fontSize: 12.5,
            color: 'var(--text-secondary)',
            textAlign: 'center',
            lineHeight: 1.5,
            maxWidth: 320,
          }}
        >
          Instantly sends your live GPS coordinates to{' '}
          {contacts.slice(0, 2).map((c) => c.name).join(', ') || 'your emergency contacts'} &amp;
          Local Police Helpline (112).
        </p>

        {/* Action Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, width: '100%' }}>
          <a
            href={`tel:${primaryContact.phone.replace(/\s+/g, '')}`}
            onClick={(e) => {
              e.preventDefault();
              onNotify(`Calling ${primaryContact.name} (${primaryContact.phone})...`);
            }}
            className="btn-danger"
            style={{ textDecoration: 'none' }}
          >
            <Phone size={17} />
            <span>Call {primaryContact.name.split(' ')[0]}</span>
          </a>
          <button className="btn-primary" onClick={handleShareGPS}>
            <Share2 size={17} />
            <span>Share Live GPS</span>
          </button>
        </div>

        {/* Nearest Verified 24/7 Safe Havens */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 9, marginTop: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 14, fontWeight: 700 }}>Nearest Verified 24/7 Safe Havens</span>
          </div>

          <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2 }}>
            {HAVEN_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  style={{
                    padding: '6px 11px',
                    borderRadius: 999,
                    fontSize: 11.5,
                    fontWeight: 700,
                    flexShrink: 0,
                    background: active ? 'var(--brand-primary)' : 'var(--bg-surface)',
                    color: active ? '#ffffff' : 'var(--text-secondary)',
                    border: active ? '1px solid transparent' : '1px solid var(--border-subtle)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {filteredHavens.map((h) => {
            const pillClass =
              h.category === 'Police'
                ? 'pill-indigo'
                : h.category === 'Hospital'
                  ? 'pill-danger'
                  : h.category === 'Pharmacy'
                    ? 'pill-safe'
                    : 'pill-caution';
            return (
              <div
                key={h.id}
                className="card"
                style={{
                  padding: '11px 13px',
                  borderRadius: 15,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700 }}>{h.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                    {h.distanceKm} km · {h.status}
                  </div>
                </div>
                <button
                  className={`pill ${pillClass}`}
                  style={{ padding: '7px 11px', borderRadius: 10, flexShrink: 0 }}
                  onClick={() => onNotify(`Opening safe walking directions to ${h.name}...`)}
                >
                  <Navigation size={12} />
                  <span>Go</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
