import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  History,
  Moon,
  Shield,
  Activity,
  LogOut,
  Plus,
  Trash2,
} from 'lucide-react';
import type { EmergencyContact, JourneyItem, SavedPlaces } from '../data/mockData';

interface ProfileScreenProps {
  user: { name: string; email: string };
  contacts: EmergencyContact[];
  savedPlaces: SavedPlaces;
  journeys: JourneyItem[];
  darkMode: boolean;
  preferSafe: boolean;
  motionGuardEnabled: boolean;
  onAddContact: (c: Omit<EmergencyContact, 'id'>) => void;
  onDeleteContact: (id: string) => void;
  onSavePlaces: (p: SavedPlaces) => void;
  onToggleDarkMode: () => void;
  onTogglePreferSafe: () => void;
  onToggleMotionGuard: () => void;
  onLogout: () => void;
  onNotify: (msg: string) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  contacts,
  savedPlaces,
  journeys,
  darkMode,
  preferSafe,
  motionGuardEnabled,
  onAddContact,
  onDeleteContact,
  onSavePlaces,
  onToggleDarkMode,
  onTogglePreferSafe,
  onToggleMotionGuard,
  onLogout,
  onNotify,
}) => {
  const [section, setSection] = useState<'main' | 'contacts' | 'places' | 'history'>('main');
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [draftPlaces, setDraftPlaces] = useState<SavedPlaces>(savedPlaces);

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <header className="app-bar" style={{ justifyContent: 'space-between' }}>
        <div>
          <div className="app-bar-title">
            {section === 'main'
              ? 'Profile & Safety'
              : section === 'contacts'
                ? 'Emergency Contacts'
                : section === 'places'
                  ? 'Saved Places'
                  : 'Journey History'}
          </div>
          <div className="app-bar-sub">{user.email}</div>
        </div>
        {section !== 'main' && (
          <button
            onClick={() => setSection('main')}
            className="pill pill-indigo"
            style={{ padding: '6px 12px' }}
          >
            Done
          </button>
        )}
      </header>

      <div className="screen-body" style={{ gap: 13 }}>
        {section === 'main' && (
          <>
            {/* User Header */}
            <div
              className="card"
              style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px' }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 999,
                  background: 'var(--brand-soft)',
                  color: 'var(--brand-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 20,
                  fontWeight: 800,
                }}
              >
                {initials}
              </div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 800 }}>{user.name}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  Stay Safe Always · Lumina Shield Active
                </div>
              </div>
            </div>

            {/* Menu Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {[
                {
                  id: 'contacts' as const,
                  title: 'Emergency Contacts',
                  sub: `${contacts.length} trusted contacts configured`,
                  Icon: Phone,
                },
                {
                  id: 'places' as const,
                  title: 'Saved Places',
                  sub: 'Home, Work & Campus quick routes',
                  Icon: MapPin,
                },
                {
                  id: 'history' as const,
                  title: 'Journey History',
                  sub: `${journeys.length} recent safe trips logged`,
                  Icon: History,
                },
              ].map(({ id, title, sub, Icon }) => (
                <button
                  key={id}
                  className="card"
                  onClick={() => setSection(id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'left',
                    padding: '13px 15px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 12,
                        background: 'var(--brand-soft)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={18} color="var(--brand-primary)" />
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>
                        {title}
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>{sub}</div>
                    </div>
                  </div>
                  <span style={{ color: 'var(--text-secondary)', fontWeight: 700 }}>→</span>
                </button>
              ))}
            </div>

            {/* Preferences Switches */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                {
                  label: 'Prefer Safe Routes',
                  sub: 'Rank lighting & crowd safety ahead of speed',
                  checked: preferSafe,
                  onToggle: onTogglePreferSafe,
                  Icon: Shield,
                },
                {
                  label: 'Motion Disturbance Guard',
                  sub: 'Auto-prompt SOS on sudden physical shock',
                  checked: motionGuardEnabled,
                  onToggle: onToggleMotionGuard,
                  Icon: Activity,
                },
                {
                  label: 'Dark Mode',
                  sub: 'Low-glare theme for night navigation',
                  checked: darkMode,
                  onToggle: onToggleDarkMode,
                  Icon: Moon,
                },
              ].map(({ label, sub, checked, onToggle, Icon }) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Icon size={18} color="var(--brand-primary)" />
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 700 }}>{label}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{sub}</div>
                    </div>
                  </div>
                  <button
                    role="switch"
                    aria-checked={checked}
                    onClick={onToggle}
                    style={{
                      width: 46,
                      height: 26,
                      borderRadius: 999,
                      padding: 3,
                      background: checked ? 'var(--brand-primary)' : 'var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: checked ? 'flex-end' : 'flex-start',
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 999,
                        background: '#ffffff',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                      }}
                    />
                  </button>
                </div>
              ))}
            </div>

            <button className="btn-danger" onClick={onLogout}>
              <LogOut size={17} />
              <span>Sign Out</span>
            </button>
          </>
        )}

        {section === 'contacts' && (
          <>
            {contacts.map((c) => (
              <div
                key={c.id}
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    {c.relation} · {c.phone}
                  </div>
                </div>
                <button
                  className="icon-btn"
                  onClick={() => onDeleteContact(c.id)}
                  aria-label={`Remove ${c.name}`}
                >
                  <Trash2 size={17} color="var(--status-danger)" />
                </button>
              </div>
            ))}

            <form
              className="card"
              style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              onSubmit={(e) => {
                e.preventDefault();
                if (!newName.trim() || !newPhone.trim()) return;
                onAddContact({
                  name: newName.trim(),
                  phone: newPhone.trim(),
                  relation: 'Trusted Contact',
                });
                setNewName('');
                setNewPhone('');
                onNotify('Emergency contact added!');
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700 }}>Add Trusted Contact</div>
              <input
                className="text-input"
                placeholder="Contact Name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <input
                className="text-input"
                placeholder="Phone Number (e.g. +91 98...)"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
              />
              <button type="submit" className="btn-primary">
                <Plus size={17} />
                <span>Save Contact</span>
              </button>
            </form>
          </>
        )}

        {section === 'places' && (
          <form
            className="card"
            style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            onSubmit={(e) => {
              e.preventDefault();
              onSavePlaces(draftPlaces);
              onNotify('Saved quick places updated!');
              setSection('main');
            }}
          >
            {(['home', 'work', 'campus'] as const).map((key) => (
              <div key={key}>
                <label className="field-label" style={{ textTransform: 'capitalize' }}>
                  {key} Address
                </label>
                <input
                  className="text-input"
                  value={draftPlaces[key]}
                  onChange={(e) => setDraftPlaces({ ...draftPlaces, [key]: e.target.value })}
                />
              </div>
            ))}
            <button type="submit" className="btn-primary">
              Save Quick Locations
            </button>
          </form>
        )}

        {section === 'history' && (
          <>
            {journeys.map((j) => (
              <div key={j.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700 }}>
                    {j.origin} → {j.destination}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 3 }}>
                    {j.mode} · {j.date}
                  </div>
                </div>
                <span className="pill pill-safe">{j.score}/100</span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};
