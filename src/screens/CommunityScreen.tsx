import React, { useState } from 'react';
import { Flag, Plus, ThumbsUp, X } from 'lucide-react';
import type { CommunityAlert } from '../data/mockData';

interface CommunityScreenProps {
  alerts: CommunityAlert[];
  openReportInitially?: boolean;
  onAddAlert: (alert: Omit<CommunityAlert, 'id' | 'timeAgo' | 'confirmations'>) => void;
  onConfirmAlert: (id: string) => void;
  onNotify: (msg: string) => void;
}

const FILTERS = ['All Alerts', 'Lighting', 'Harassment', 'Road', 'Safe Update'] as const;

export const CommunityScreen: React.FC<CommunityScreenProps> = ({
  alerts,
  openReportInitially = false,
  onAddAlert,
  onConfirmAlert,
  onNotify,
}) => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All Alerts');
  const [showModal, setShowModal] = useState(openReportInitially);

  // Report modal form
  const [location, setLocation] = useState('Indiranagar 100ft Rd');
  const [category, setCategory] = useState<CommunityAlert['category']>('Lighting');
  const [severity, setSeverity] = useState<CommunityAlert['severity']>('Medium');
  const [description, setDescription] = useState('');

  const visible =
    filter === 'All Alerts' ? alerts : alerts.filter((a) => a.category === filter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim()) return;
    const issueMap: Record<CommunityAlert['category'], string> = {
      Lighting: 'Poor Street Lighting',
      Harassment: 'Harassment / Suspicious Activity',
      Road: 'Unsafe Walkway / Hazard',
      'Safe Update': 'Well-Lit / Patrol Spotted',
    };
    onAddAlert({
      location: location.trim(),
      category,
      issue: issueMap[category],
      severity: category === 'Safe Update' ? 'Verified' : severity,
      description: description.trim() || 'Reported via Lumina Community Shield.',
    });
    setDescription('');
    setShowModal(false);
    onNotify('Community safety report posted!');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden', position: 'relative' }}>
      <header className="app-bar">
        <div>
          <div className="app-bar-title">Community Reports</div>
          <div className="app-bar-sub">Real-time crowdsourced Bengaluru alerts</div>
        </div>
      </header>

      <div className="screen-body" style={{ gap: 12 }}>
        {/* Filter Chips */}
        <div style={{ display: 'flex', gap: 7, overflowX: 'auto', paddingBottom: 2 }}>
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: '7px 12px',
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 700,
                  flexShrink: 0,
                  background: active ? 'var(--brand-primary)' : 'var(--bg-surface)',
                  color: active ? '#ffffff' : 'var(--text-secondary)',
                  border: active ? '1px solid transparent' : '1px solid var(--border-subtle)',
                }}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Alerts List */}
        {visible.map((alert) => {
          const isSafe = alert.category === 'Safe Update';
          const isDanger = alert.category === 'Harassment' || alert.severity === 'High';
          const bg = isSafe
            ? 'var(--status-safe-soft)'
            : isDanger
              ? 'var(--status-danger-soft)'
              : alert.category === 'Road'
                ? 'var(--brand-indigo-soft)'
                : 'var(--status-caution-soft)';
          const fg = isSafe
            ? 'var(--status-safe)'
            : isDanger
              ? 'var(--status-danger)'
              : alert.category === 'Road'
                ? 'var(--brand-indigo)'
                : 'var(--status-caution)';

          return (
            <div
              key={alert.id}
              className="card"
              style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: 14 }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 14,
                  background: bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Flag size={19} color={fg} />
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{alert.location}</div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: fg, marginTop: 2 }}>
                  {alert.issue}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 3 }}>
                  {alert.severity} · {alert.timeAgo}
                </div>
                {alert.description && (
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 5, lineHeight: 1.4 }}>
                    {alert.description}
                  </p>
                )}
                <button
                  onClick={() => onConfirmAlert(alert.id)}
                  style={{
                    marginTop: 8,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: 'var(--brand-primary)',
                    background: 'var(--brand-soft)',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  <ThumbsUp size={12} />
                  <span>Confirm ({alert.confirmations})</span>
                </button>
              </div>
            </div>
          );
        })}

        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} />
          <span>Report Unsafe Area</span>
        </button>
      </div>

      {/* Report Modal */}
      {showModal && (
        <div className="modal-overlay">
          <form className="modal-sheet" onSubmit={handleSubmit}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: 18, fontWeight: 800 }}>Report Unsafe Area</h3>
              <button type="button" className="icon-btn" onClick={() => setShowModal(false)}>
                <X size={20} />
              </button>
            </div>

            <div>
              <label className="field-label" htmlFor="rep-loc">
                Location
              </label>
              <input
                id="rep-loc"
                className="text-input"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. MG Road Metro Gate 2"
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <label className="field-label" htmlFor="rep-cat">
                  Category
                </label>
                <select
                  id="rep-cat"
                  className="text-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CommunityAlert['category'])}
                >
                  <option value="Lighting">Lighting</option>
                  <option value="Harassment">Harassment</option>
                  <option value="Road">Road Hazard</option>
                  <option value="Safe Update">Safe Update</option>
                </select>
              </div>
              <div>
                <label className="field-label" htmlFor="rep-sev">
                  Severity
                </label>
                <select
                  id="rep-sev"
                  className="text-input"
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value as CommunityAlert['severity'])}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            <div>
              <label className="field-label" htmlFor="rep-desc">
                Details (Optional)
              </label>
              <textarea
                id="rep-desc"
                className="text-input"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Help nearby commuters stay aware..."
              />
            </div>

            <button type="submit" className="btn-primary">
              Submit Safety Report
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
