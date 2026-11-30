import React, { useEffect, useState } from 'react';
import { Moon, Sun, ShieldCheck, ExternalLink } from 'lucide-react';
import { StatusBar } from './components/StatusBar';
import { BottomNav, type NavTab } from './components/BottomNav';
import { AuthScreen } from './screens/AuthScreen';
import { HomeScreen } from './screens/HomeScreen';
import { RouteOptionsScreen } from './screens/RouteOptionsScreen';
import { RouteDetailsScreen } from './screens/RouteDetailsScreen';
import { SOSScreen } from './screens/SOSScreen';
import { CommunityScreen } from './screens/CommunityScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import {
  INITIAL_ALERTS,
  INITIAL_CONTACTS,
  INITIAL_JOURNEYS,
  INITIAL_SAFE_HAVENS,
  INITIAL_SAVED_PLACES,
  type CommunityAlert,
  type EmergencyContact,
  type JourneyItem,
  type RouteOption,
  type SavedPlaces,
  type TransportMode,
} from './data/mockData';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(() =>
    loadStored('lumina_user', null)
  );
  const [darkMode, setDarkMode] = useState<boolean>(() => loadStored('lumina_dark', false));
  const [preferSafe, setPreferSafe] = useState<boolean>(() => loadStored('lumina_safe_pref', true));
  const [motionGuard, setMotionGuard] = useState<boolean>(() =>
    loadStored('lumina_motion_guard', true)
  );

  const [tab, setTab] = useState<NavTab>('home');
  const [origin, setOrigin] = useState('MG Road Metro, Bengaluru');
  const [destination, setDestination] = useState('Indiranagar 100ft Road, Bengaluru');
  const [mode, setMode] = useState<TransportMode>('Walk');
  const [selectedRoute, setSelectedRoute] = useState<RouteOption | null>(null);
  const [sosFocusHavens, setSosFocusHavens] = useState(false);
  const [openReportModal, setOpenReportModal] = useState(false);

  const [alerts, setAlerts] = useState<CommunityAlert[]>(() =>
    loadStored('lumina_alerts', INITIAL_ALERTS)
  );
  const [contacts, setContacts] = useState<EmergencyContact[]>(() =>
    loadStored('lumina_contacts', INITIAL_CONTACTS)
  );
  const [savedPlaces, setSavedPlaces] = useState<SavedPlaces>(() =>
    loadStored('lumina_places', INITIAL_SAVED_PLACES)
  );
  const [journeys, setJourneys] = useState<JourneyItem[]>(() =>
    loadStored('lumina_journeys', INITIAL_JOURNEYS)
  );
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('lumina_dark', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('lumina_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('lumina_safe_pref', JSON.stringify(preferSafe));
  }, [preferSafe]);

  useEffect(() => {
    localStorage.setItem('lumina_motion_guard', JSON.stringify(motionGuard));
  }, [motionGuard]);

  useEffect(() => {
    localStorage.setItem('lumina_alerts', JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem('lumina_contacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('lumina_places', JSON.stringify(savedPlaces));
  }, [savedPlaces]);

  useEffect(() => {
    localStorage.setItem('lumina_journeys', JSON.stringify(journeys));
  }, [journeys]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 2800);
  };

  const handlePlanRoute = (orig: string, dest: string) => {
    setOrigin(orig);
    setDestination(dest);
    setSelectedRoute(null);
    setTab('routes');
  };

  const handleQuickAction = (action: 'sos' | 'havens' | 'report' | 'community') => {
    setSelectedRoute(null);
    if (action === 'sos') {
      setSosFocusHavens(false);
      setTab('sos');
    } else if (action === 'havens') {
      setSosFocusHavens(true);
      setTab('sos');
    } else if (action === 'report') {
      setOpenReportModal(true);
      setTab('community');
    } else {
      setOpenReportModal(false);
      setTab('community');
    }
  };

  return (
    <div className="app-stage">
      {/* Desktop preview bar */}
      <div className="stage-toolbar">
        <div className="stage-brand">
          <ShieldCheck size={18} color="var(--brand-primary)" />
          <span>Lumina UI Prototype</span>
        </div>
        <div className="stage-actions">
          <a
            href="https://www.figma.com/design/WF6QjByDVKR1qBBvHgoyKp"
            target="_blank"
            rel="noreferrer"
            className="stage-chip"
          >
            <span>Figma</span>
            <ExternalLink size={12} />
          </a>
          <button
            className="stage-chip"
            onClick={() => setDarkMode((d) => !d)}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={13} /> : <Moon size={13} />}
            <span>{darkMode ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Device Frame */}
      <main className="phone-frame">
        <StatusBar transparent={!user || tab === 'home'} />

        {toast && <div className="toast">{toast}</div>}

        {!user ? (
          <AuthScreen
            onLogin={(u) => {
              setUser(u);
              setTab('home');
              notify(`Welcome back, ${u.name.split(' ')[0]}!`);
            }}
          />
        ) : (
          <>
            {selectedRoute ? (
              <RouteDetailsScreen
                route={selectedRoute}
                havens={INITIAL_SAFE_HAVENS}
                onBack={() => setSelectedRoute(null)}
                onOpenHavens={() => {
                  setSelectedRoute(null);
                  setSosFocusHavens(true);
                  setTab('sos');
                }}
                onTriggerSOS={() => {
                  setSelectedRoute(null);
                  setSosFocusHavens(false);
                  setTab('sos');
                }}
                onCompleteJourney={(r) => {
                  setJourneys((prev) => [
                    {
                      id: `j-${Date.now()}`,
                      origin: origin.split(',')[0],
                      destination: destination.split(',')[0],
                      mode,
                      score: r.score,
                      date: 'Just now',
                    },
                    ...prev,
                  ]);
                }}
                onNotify={notify}
              />
            ) : tab === 'home' ? (
              <HomeScreen
                userName={user.name}
                origin={origin}
                destination={destination}
                savedPlaces={savedPlaces}
                havens={INITIAL_SAFE_HAVENS}
                onOriginChange={setOrigin}
                onDestinationChange={setDestination}
                onPlanRoute={handlePlanRoute}
                onQuickAction={handleQuickAction}
              />
            ) : tab === 'routes' ? (
              <RouteOptionsScreen
                origin={origin}
                destination={destination}
                mode={mode}
                preferSafe={preferSafe}
                onModeChange={setMode}
                onPreferSafeChange={setPreferSafe}
                onSelectRoute={setSelectedRoute}
                onBack={() => setTab('home')}
              />
            ) : tab === 'sos' ? (
              <SOSScreen
                contacts={contacts}
                havens={INITIAL_SAFE_HAVENS}
                motionGuardEnabled={motionGuard}
                initialFocusHavens={sosFocusHavens}
                onNotify={notify}
              />
            ) : tab === 'community' ? (
              <CommunityScreen
                key={openReportModal ? 'report-open' : 'report-closed'}
                alerts={alerts}
                openReportInitially={openReportModal}
                onAddAlert={(a) => {
                  setOpenReportModal(false);
                  setAlerts((prev) => [
                    {
                      ...a,
                      id: `al-${Date.now()}`,
                      timeAgo: 'Just now',
                      confirmations: 1,
                    },
                    ...prev,
                  ]);
                }}
                onConfirmAlert={(id) => {
                  setAlerts((prev) =>
                    prev.map((a) =>
                      a.id === id ? { ...a, confirmations: a.confirmations + 1 } : a
                    )
                  );
                  notify('Thank you for verifying this community alert.');
                }}
                onNotify={notify}
              />
            ) : (
              <ProfileScreen
                user={user}
                contacts={contacts}
                savedPlaces={savedPlaces}
                journeys={journeys}
                darkMode={darkMode}
                preferSafe={preferSafe}
                motionGuardEnabled={motionGuard}
                onAddContact={(c) =>
                  setContacts((prev) => [...prev, { ...c, id: `c-${Date.now()}` }])
                }
                onDeleteContact={(id) =>
                  setContacts((prev) => prev.filter((c) => c.id !== id))
                }
                onSavePlaces={setSavedPlaces}
                onToggleDarkMode={() => setDarkMode((d) => !d)}
                onTogglePreferSafe={() => setPreferSafe((s) => !s)}
                onToggleMotionGuard={() => setMotionGuard((m) => !m)}
                onLogout={() => {
                  setUser(null);
                  setSelectedRoute(null);
                  notify('Signed out.');
                }}
                onNotify={notify}
              />
            )}

            {!selectedRoute && (
              <BottomNav
                active={tab}
                onChange={(next) => {
                  setSelectedRoute(null);
                  setOpenReportModal(false);
                  setSosFocusHavens(false);
                  setTab(next);
                }}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
