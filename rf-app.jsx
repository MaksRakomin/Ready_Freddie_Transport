
// rf-app.jsx — Main App shell, routing, Tweaks panel

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "density": "comfortable",
  "accentColor": "#C8102E"
}/*EDITMODE-END*/;

function App() {
  const [screen, setScreen] = React.useState('dashboard');
  const [tweaksVisible, setTweaksVisible] = React.useState(false);
  const [tweaks, setTweaks] = React.useState(TWEAK_DEFAULTS);

  // Tweaks edit-mode protocol
  React.useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === '__activate_edit_mode') setTweaksVisible(true);
      if (e.data?.type === '__deactivate_edit_mode') setTweaksVisible(false);
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  const setTweak = (key, value) => {
    const next = { ...tweaks, [key]: value };
    setTweaks(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [key]: value } }, '*');
  };

  const navigate = (s) => setScreen(s);

  const isCustomerView = screen === 'customer-booking' || screen === 'customer-quote';

  // Screens that use full admin layout
  const adminScreenMap = {
    dashboard:    () => <DashboardScreen onNavigate={navigate} />,
    quotes:       () => <QuotesScreen onNavigate={navigate} />,
    reservations: () => <ReservationsScreen />,
    tracking:     () => <TrackingScreen />,
    drivers:      () => <PlaceholderScreen title="Drivers" icon="users" />,
    vehicles:     () => <PlaceholderScreen title="Vehicles" icon="car" />,
    customers:    () => <PlaceholderScreen title="Customers" icon="user" />,
    finance:      () => <PlaceholderScreen title="Finance" icon="dollar" />,
    settings:     () => <PlaceholderScreen title="Settings" icon="settings" />,
  };

  const topBarTitles = {
    dashboard: { title: 'Dashboard', subtitle: 'Mon, April 27, 2026' },
    quotes: { title: 'Quotes', subtitle: 'Manage quote requests & pricing' },
    reservations: { title: 'Reservations', subtitle: 'Confirmed bookings & dispatch' },
    tracking: { title: 'Driver Tracking', subtitle: 'Live GPS — Trinidad & Tobago' },
    drivers: { title: 'Drivers', subtitle: 'Manage your driver roster' },
    vehicles: { title: 'Vehicles', subtitle: 'Fleet registry' },
    customers: { title: 'Customers', subtitle: 'CRM & booking history' },
    finance: { title: 'Finance', subtitle: 'Invoices, payments & reporting' },
    settings: { title: 'Settings', subtitle: 'Platform configuration' },
  };

  const density = tweaks.density === 'compact' ? 0.88 : 1;

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', fontFamily: 'Manrope, sans-serif', fontSize: 14 * density, background: COLORS.surfaceLight }}>

      {/* Sidebar — always visible */}
      <Sidebar currentScreen={screen} onNavigate={navigate} />

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* TopBar */}
        {!isCustomerView && adminScreenMap[screen] && (
          <TopBar
            title={topBarTitles[screen]?.title || 'Ready Freddie TMS'}
            subtitle={topBarTitles[screen]?.subtitle}
            actions={
              screen === 'quotes' ? (
                <RFButton size="sm" onClick={() => {}} icon={<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>}>
                  New Quote
                </RFButton>
              ) : screen === 'dashboard' ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#D1FAE5', padding: '5px 12px', borderRadius: 8, fontSize: 12, color: '#065F46', fontWeight: 700 }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#2E8B57' }} />
                  3 drivers online
                </div>
              ) : null
            }
          />
        )}

        {/* Screen content */}
        <div style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
          {isCustomerView ? (
            screen === 'customer-booking'
              ? <CustomerBookingScreenWrapped onBack={() => navigate('dashboard')} />
              : <CustomerQuoteAcceptScreenWrapped onBack={() => navigate('dashboard')} />
          ) : (
            (adminScreenMap[screen] || (() => <PlaceholderScreen title="Not found" icon="grid" />))()
          )}
        </div>
      </div>

      {/* Customer nav quick-links when on admin */}
      {!isCustomerView && screen === 'dashboard' && (
        <div style={{
          position: 'fixed', bottom: 24, right: 24, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 100,
        }}>
          <button onClick={() => navigate('customer-quote')} style={{
            background: COLORS.accentGold, color: '#fff', border: 'none', borderRadius: 12,
            padding: '10px 16px', fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 13,
            cursor: 'pointer', boxShadow: '0 4px 16px rgba(212,162,76,0.4)',
            display: 'flex', alignItems: 'center', gap: 7,
          }}>
            <span style={{ fontSize: 16 }}>📱</span> Preview: Quote Accept
          </button>
          <button onClick={() => navigate('customer-booking')} style={{
            background: COLORS.primaryRed, color: '#fff', border: 'none', borderRadius: 12,
            padding: '10px 16px', fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 13,
            cursor: 'pointer', boxShadow: '0 4px 16px rgba(200,16,46,0.35)',
            display: 'flex', alignItems: 'center', gap: 7,
          }}>
            <span style={{ fontSize: 16 }}>📱</span> Preview: Booking Form
          </button>
        </div>
      )}

      {/* Tweaks Panel */}
      {tweaksVisible && (
        <div style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 2000,
          background: '#fff', border: `1px solid ${COLORS.border}`, borderRadius: 16,
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)', width: 260, padding: 16,
          fontFamily: 'Manrope, sans-serif',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <span style={{ fontWeight: 800, fontSize: 14 }}>Tweaks</span>
            <button onClick={() => { setTweaksVisible(false); window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*'); }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.textSecondary, padding: 4 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>

          {/* Density */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>UI Density</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {['comfortable', 'compact'].map(d => (
                <button key={d} onClick={() => setTweak('density', d)} style={{
                  flex: 1, padding: '7px 0', borderRadius: 8, border: `1.5px solid ${tweaks.density === d ? COLORS.primaryRed : COLORS.border}`,
                  background: tweaks.density === d ? `${COLORS.primaryRed}10` : '#fff',
                  color: tweaks.density === d ? COLORS.primaryRed : COLORS.textSecondary,
                  fontFamily: 'Manrope, sans-serif', fontSize: 12, fontWeight: 700, cursor: 'pointer',
                  textTransform: 'capitalize',
                }}>{d}</button>
              ))}
            </div>
          </div>

          {/* Accent Color */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Accent Color</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[['#C8102E', 'Brand Red'], ['#D4A24C', 'Gold VIP'], ['#1A4B8C', 'Navy']].map(([c, l]) => (
                <button key={c} onClick={() => setTweak('accentColor', c)} title={l}
                  style={{ width: 36, height: 36, borderRadius: 10, background: c, border: tweaks.accentColor === c ? '3px solid #1A1A1A' : '3px solid transparent', cursor: 'pointer', transition: 'border 0.15s' }} />
              ))}
            </div>
          </div>

          {/* Quick nav */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Quick Navigate</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {['dashboard', 'quotes', 'reservations', 'tracking', 'customer-booking', 'customer-quote'].map(s => (
                <button key={s} onClick={() => { navigate(s); }} style={{
                  background: screen === s ? COLORS.surfaceLight : 'none', border: 'none', borderRadius: 6,
                  padding: '6px 10px', textAlign: 'left', cursor: 'pointer', fontFamily: 'Manrope, sans-serif',
                  fontSize: 13, fontWeight: screen === s ? 700 : 500, color: screen === s ? COLORS.textPrimary : COLORS.textSecondary,
                  textTransform: 'capitalize',
                }}>{s.replace('-', ' ')}</button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
