
// rf-shared.jsx — Colors, mock data, shared UI components, Sidebar, TopBar

const COLORS = {
  primaryRed: '#C8102E',
  primaryDark: '#8E0B20',
  bgDark: '#1A1A1A',
  surfaceDark: '#2B2B2B',
  bgLight: '#FFFFFF',
  surfaceLight: '#F7F7F8',
  border: '#E5E5E7',
  textPrimary: '#1A1A1A',
  textSecondary: '#6B6B6B',
  accentGold: '#D4A24C',
  statusNew: '#C8102E',
  statusInProgress: '#F2A93B',
  statusCompleted: '#2E8B57',
  statusCancelled: '#9CA3AF',
  statusPriced: '#3B82F6',
  statusAccepted: '#2E8B57',
  statusDeclined: '#9CA3AF',
  statusAssigned: '#3B82F6',
  statusUnassigned: '#C8102E',
  statusConfirmed: '#7C3AED',
};

const MOCK_QUOTES = [
  { id: 'Q-2027', client: 'Marcus Williams', phone: '+1 868 771-4432', email: 'marcus@gmail.com',
    type: 'Airport Transfer', pickup: 'Piarco Int\'l Airport, Piarco', dropoff: 'Maraval Road, Port of Spain',
    date: '2026-04-28', time: '14:30', pax: 2, luggage: 2, vehicle: 'Sedan', status: 'new', price: null, notes: 'Flight BA2471 arriving 14:10' },
  { id: 'Q-2026', client: 'Caribbean Events Co.', phone: '+1 868 624-8810', email: 'events@caribbean.tt',
    type: 'Event Logistics', pickup: 'Hilton Trinidad, St Ann\'s', dropoff: 'Queen\'s Park Savannah, POS',
    date: '2026-05-02', time: '18:00', pax: 24, luggage: 0, vehicle: '25 Seater Bus', status: 'priced', price: 850, notes: 'Corporate gala — multiple pickup points' },
  { id: 'Q-2025', client: 'Shell T&T Ltd', phone: '+1 868 636-2000', email: 'coordinator@shell.tt',
    type: 'Corporate', pickup: 'Point Lisas Industrial Estate', dropoff: 'Piarco Int\'l Airport, Piarco',
    date: '2026-04-29', time: '06:00', pax: 4, luggage: 4, vehicle: 'SUV', status: 'accepted', price: 320, notes: 'Early morning — driver must be on site by 05:45' },
  { id: 'Q-2024', client: 'Anika Rampersad', phone: '+1 868 480-2211', email: 'anika.r@hotmail.com',
    type: 'Point-to-Point', pickup: 'Chaguanas Main Road', dropoff: 'Independence Square, Port of Spain',
    date: '2026-04-27', time: '09:00', pax: 1, luggage: 1, vehicle: 'Sedan', status: 'declined', price: 180, notes: '' },
  { id: 'Q-2023', client: 'bpTT', phone: '+1 868 623-2862', email: 'travel@bptt.com',
    type: 'Corporate', pickup: 'bpTT Headquarters, Port of Spain', dropoff: 'Crown Point Airport, Tobago',
    date: '2026-04-30', time: '07:30', pax: 6, luggage: 6, vehicle: 'SUV', status: 'new', price: null, notes: 'Executive team — SUV preferred, very punctual' },
  { id: 'Q-2022', client: 'Natasha Ali', phone: '+1 868 762-9034', email: 'natasha@gmail.com',
    type: 'Airport Transfer', pickup: 'Western Main Road, St James', dropoff: 'Piarco Int\'l Airport, Piarco',
    date: '2026-04-28', time: '05:45', pax: 3, luggage: 3, vehicle: 'SUV', status: 'priced', price: 260, notes: 'Early departure — very important' },
];

const MOCK_RESERVATIONS = [
  { id: 'R-1048', client: 'Shell T&T Ltd', phone: '+1 868 636-2000',
    driver: 'Devon Charles', driverId: 2, vehicle: 'Toyota Fortuner (PBK 5542)',
    pickup: 'Point Lisas Industrial Estate', dropoff: 'Piarco Int\'l Airport',
    date: '2026-04-29', time: '06:00', pax: 4, status: 'confirmed_by_driver', price: 320, type: 'Corporate' },
  { id: 'R-1047', client: 'Sarah Mohammed', phone: '+1 868 480-5541',
    driver: null, driverId: null, vehicle: null,
    pickup: 'Piarco Int\'l Airport', dropoff: 'Saddle Road, Maraval',
    date: '2026-04-28', time: '14:30', pax: 2, status: 'unassigned', price: 220, type: 'Airport Transfer' },
  { id: 'R-1046', client: 'Caribbean Events Co.', phone: '+1 868 624-8810',
    driver: 'Kwesi Lawrence', driverId: 3, vehicle: '25-Seater (PAD 7731)',
    pickup: 'Hilton Trinidad, St Ann\'s', dropoff: "Queen's Park Savannah",
    date: '2026-05-02', time: '18:00', pax: 24, status: 'assigned', price: 850, type: 'Event Logistics' },
  { id: 'R-1045', client: 'David Hernandez', phone: '+1 868 680-2210',
    driver: 'Freddie Joseph', driverId: 1, vehicle: 'Honda Pilot (PBG 3341)',
    pickup: "Ariapita Avenue, Woodbrook", dropoff: "Piarco Int'l Airport",
    date: '2026-04-27', time: '08:00', pax: 3, status: 'in_progress', price: 280, type: 'Airport Transfer' },
  { id: 'R-1044', client: 'bpTT', phone: '+1 868 623-2862',
    driver: 'Priya Ramsaran', driverId: 4, vehicle: 'Toyota Corolla (PAA 1199)',
    pickup: 'bpTT HQ, Port of Spain', dropoff: 'Crown Point Airport, Tobago',
    date: '2026-04-27', time: '07:30', pax: 6, status: 'completed', price: 780, type: 'Corporate' },
];

const MOCK_DRIVERS = [
  { id: 1, name: 'Freddie Joseph', initials: 'FJ', phone: '+1 868 497-6115', vehicle: 'Honda Pilot', plate: 'PBG 3341',
    type: 'SUV', status: 'on_trip', lat: 10.6418, lng: -61.4690, trips: 142, rating: 4.9, trip: 'R-1045' },
  { id: 2, name: 'Devon Charles', initials: 'DC', phone: '+1 868 712-4821', vehicle: 'Toyota Fortuner', plate: 'PBK 5542',
    type: 'SUV', status: 'available', lat: 10.5954, lng: -61.3375, trips: 98, rating: 4.8, trip: null },
  { id: 3, name: 'Kwesi Lawrence', initials: 'KL', phone: '+1 868 683-2210', vehicle: 'Nissan NV350 Bus', plate: 'PAD 7731',
    type: '25 Seater Bus', status: 'available', lat: 10.6280, lng: -61.5100, trips: 67, rating: 4.7, trip: null },
  { id: 4, name: 'Priya Ramsaran', initials: 'PR', phone: '+1 868 764-9901', vehicle: 'Toyota Corolla', plate: 'PAA 1199',
    type: 'Sedan', status: 'offline', lat: 10.2784, lng: -61.4685, trips: 55, rating: 4.9, trip: null },
];

const MOCK_CHART_DATA = [
  { day: 'Mon', trips: 6 }, { day: 'Tue', trips: 8 }, { day: 'Wed', trips: 5 },
  { day: 'Thu', trips: 11 }, { day: 'Fri', trips: 9 }, { day: 'Sat', trips: 14 }, { day: 'Sun', trips: 7 },
];

const TRIP_TYPES = ['Airport Transfer', 'Point-to-Point', 'Hourly / Multi-stop', 'Event / Tour', 'Corporate'];
const VEHICLE_TYPES = ['Sedan', 'SUV', 'Mini-Bus', '15 Seater Bus', '25 Seater Bus', 'Boat'];

// --- Status badge ---
function StatusBadge({ status }) {
  const config = {
    new:                { label: 'New',             bg: '#FEE2E2', color: '#C8102E', dot: '#C8102E' },
    priced:             { label: 'Priced',           bg: '#DBEAFE', color: '#1D4ED8', dot: '#3B82F6' },
    accepted:           { label: 'Accepted',         bg: '#D1FAE5', color: '#065F46', dot: '#2E8B57' },
    declined:           { label: 'Declined',         bg: '#F3F4F6', color: '#6B7280', dot: '#9CA3AF' },
    expired:            { label: 'Expired',          bg: '#F3F4F6', color: '#6B7280', dot: '#9CA3AF' },
    unassigned:         { label: 'Unassigned',       bg: '#FEE2E2', color: '#C8102E', dot: '#C8102E' },
    assigned:           { label: 'Assigned',         bg: '#DBEAFE', color: '#1D4ED8', dot: '#3B82F6' },
    confirmed_by_driver:{ label: 'Confirmed',        bg: '#EDE9FE', color: '#5B21B6', dot: '#7C3AED' },
    in_progress:        { label: 'In Progress',      bg: '#FEF3C7', color: '#92400E', dot: '#F2A93B' },
    completed:          { label: 'Completed',        bg: '#D1FAE5', color: '#065F46', dot: '#2E8B57' },
    cancelled:          { label: 'Cancelled',        bg: '#F3F4F6', color: '#6B7280', dot: '#9CA3AF' },
    on_trip:            { label: 'On Trip',          bg: '#FEF3C7', color: '#92400E', dot: '#F2A93B' },
    available:          { label: 'Available',        bg: '#D1FAE5', color: '#065F46', dot: '#2E8B57' },
    offline:            { label: 'Offline',          bg: '#F3F4F6', color: '#6B7280', dot: '#9CA3AF' },
  };
  const c = config[status] || config.new;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 10px', borderRadius: 99, fontSize: 12, fontWeight: 600,
      background: c.bg, color: c.color,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.dot, flexShrink: 0 }} />
      {c.label}
    </span>
  );
}

// --- Button ---
function RFButton({ children, variant = 'primary', size = 'md', onClick, disabled, style, icon }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    fontFamily: 'Manrope, sans-serif', fontWeight: 600, cursor: disabled ? 'not-allowed' : 'pointer',
    border: 'none', borderRadius: 8, transition: 'all 0.15s',
    opacity: disabled ? 0.5 : 1,
    fontSize: size === 'sm' ? 13 : 14,
    padding: size === 'sm' ? '6px 14px' : '10px 20px',
  };
  const variants = {
    primary: { background: COLORS.primaryRed, color: '#fff' },
    secondary: { background: COLORS.bgLight, color: COLORS.textPrimary, border: `1px solid ${COLORS.border}` },
    ghost: { background: 'transparent', color: COLORS.textSecondary },
    danger: { background: '#FEE2E2', color: '#C8102E' },
    whatsapp: { background: '#25D366', color: '#fff' },
  };
  const [hovered, setHovered] = React.useState(false);
  const hoverStyle = hovered && !disabled ? (variant === 'primary' ? { background: COLORS.primaryDark } : { background: '#F3F4F6' }) : {};
  return (
    <button onClick={onClick} disabled={disabled} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ ...base, ...variants[variant], ...hoverStyle, ...style }}>
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      {children}
    </button>
  );
}

// --- Card ---
function RFCard({ children, style, onClick, hoverable }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={() => hoverable && setHovered(true)}
      onMouseLeave={() => hoverable && setHovered(false)}
      style={{
        background: COLORS.bgLight, borderRadius: 12, border: `1px solid ${COLORS.border}`,
        boxShadow: hovered ? '0 4px 16px rgba(0,0,0,0.08)' : '0 1px 4px rgba(0,0,0,0.04)',
        transition: 'box-shadow 0.2s',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}>
      {children}
    </div>
  );
}

// --- Modal ---
function RFModal({ isOpen, onClose, title, children, width = 560 }) {
  if (!isOpen) return null;
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 1000,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: '#fff', borderRadius: 16, width: '100%', maxWidth: width,
        maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 24px', borderBottom: `1px solid ${COLORS.border}`,
        }}>
          <span style={{ fontSize: 17, fontWeight: 700, color: COLORS.textPrimary }}>{title}</span>
          <button onClick={onClose} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: 6,
            color: COLORS.textSecondary, display: 'flex', alignItems: 'center',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div style={{ padding: 24 }}>{children}</div>
      </div>
    </div>
  );
}

// --- Input ---
function RFInput({ label, value, onChange, placeholder, type = 'text', prefix, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      {label && <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</label>}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {prefix && <span style={{ position: 'absolute', left: 12, color: COLORS.textSecondary, fontSize: 14 }}>{prefix}</span>}
        <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          style={{
            width: '100%', padding: prefix ? '10px 12px 10px 32px' : '10px 12px',
            border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 14,
            fontFamily: 'Manrope, sans-serif', color: COLORS.textPrimary,
            outline: 'none', background: '#fff',
          }} />
      </div>
    </div>
  );
}

// --- Select ---
function RFSelect({ label, value, onChange, options, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      {label && <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</label>}
      <select value={value} onChange={e => onChange(e.target.value)} style={{
        width: '100%', padding: '10px 12px', border: `1px solid ${COLORS.border}`,
        borderRadius: 8, fontSize: 14, fontFamily: 'Manrope, sans-serif',
        color: COLORS.textPrimary, background: '#fff', cursor: 'pointer', outline: 'none',
      }}>
        {options.map(o => <option key={o.value || o} value={o.value || o}>{o.label || o}</option>)}
      </select>
    </div>
  );
}

// --- Sidebar ---
const NAV_ITEMS = [
  { id: 'dashboard',     label: 'Dashboard',     icon: 'grid' },
  { id: 'quotes',        label: 'Quotes',         icon: 'file', badge: 2 },
  { id: 'reservations',  label: 'Reservations',   icon: 'calendar' },
  { id: 'tracking',      label: 'Driver Tracking', icon: 'map' },
  { id: 'drivers',       label: 'Drivers',         icon: 'users' },
  { id: 'vehicles',      label: 'Vehicles',        icon: 'car' },
  { id: 'customers',     label: 'Customers',       icon: 'user' },
  { id: 'finance',       label: 'Finance',         icon: 'dollar' },
];
const NAV_BOTTOM = [
  { id: 'customer-booking', label: 'Customer View', icon: 'phone', accent: true },
  { id: 'settings',         label: 'Settings',      icon: 'settings' },
];

function NavIcon({ type, size = 18 }) {
  const s = { width: size, height: size, stroke: 'currentColor', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const icons = {
    grid: <svg viewBox="0 0 24 24" {...s}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    file: <svg viewBox="0 0 24 24" {...s}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
    calendar: <svg viewBox="0 0 24 24" {...s}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    map: <svg viewBox="0 0 24 24" {...s}><polygon points="1,6 1,22 8,18 16,22 23,18 23,2 16,6 8,2"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>,
    users: <svg viewBox="0 0 24 24" {...s}><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
    car: <svg viewBox="0 0 24 24" {...s}><path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v9a2 2 0 01-2 2h-3"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>,
    user: <svg viewBox="0 0 24 24" {...s}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    dollar: <svg viewBox="0 0 24 24" {...s}><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
    phone: <svg viewBox="0 0 24 24" {...s}><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
    settings: <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
    logout: <svg viewBox="0 0 24 24" {...s}><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16,17 21,12 16,7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  };
  return icons[type] || null;
}

function Sidebar({ currentScreen, onNavigate }) {
  return (
    <div style={{
      width: 240, flexShrink: 0, background: COLORS.bgDark, height: '100vh',
      display: 'flex', flexDirection: 'column', position: 'sticky', top: 0,
      overflowY: 'auto',
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, background: COLORS.primaryRed, borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 800, color: '#fff', fontSize: 14, letterSpacing: '-0.5px',
          }}>RF</div>
          <div>
            <div style={{ color: '#fff', fontSize: 14, fontWeight: 700, lineHeight: 1.2 }}>Ready Freddie</div>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, fontWeight: 500 }}>Transport TMS</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 12px 8px' }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 8px 8px' }}>Operations</div>
        {NAV_ITEMS.map(item => {
          const active = currentScreen === item.id || (item.id === 'quotes' && currentScreen === 'quote-detail');
          return (
            <button key={item.id} onClick={() => onNavigate(item.id)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                padding: '9px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
                background: active ? `${COLORS.primaryRed}22` : 'transparent',
                color: active ? COLORS.primaryRed : 'rgba(255,255,255,0.6)',
                fontFamily: 'Manrope, sans-serif', fontSize: 13.5, fontWeight: active ? 600 : 500,
                marginBottom: 2, transition: 'all 0.15s', textAlign: 'left',
                borderLeft: active ? `3px solid ${COLORS.primaryRed}` : '3px solid transparent',
              }}>
              <NavIcon type={item.icon} size={16} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span style={{
                  background: COLORS.primaryRed, color: '#fff', fontSize: 10, fontWeight: 700,
                  padding: '1px 6px', borderRadius: 99, minWidth: 18, textAlign: 'center',
                }}>{item.badge}</span>
              )}
            </button>
          );
        })}

        <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', margin: '12px 0' }} />
        <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 8px 8px' }}>Customer</div>
        {NAV_BOTTOM.filter(i => i.id !== 'settings').map(item => {
          const active = currentScreen === item.id || currentScreen === 'customer-quote';
          return (
            <button key={item.id} onClick={() => onNavigate(item.id)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                padding: '9px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
                background: active ? 'rgba(212,162,76,0.15)' : 'transparent',
                color: active ? COLORS.accentGold : 'rgba(255,255,255,0.6)',
                fontFamily: 'Manrope, sans-serif', fontSize: 13.5, fontWeight: active ? 600 : 500,
                marginBottom: 2, transition: 'all 0.15s', textAlign: 'left',
                borderLeft: active ? `3px solid ${COLORS.accentGold}` : '3px solid transparent',
              }}>
              <NavIcon type={item.icon} size={16} />
              <span style={{ flex: 1 }}>{item.label}</span>
              <span style={{ fontSize: 10, background: 'rgba(212,162,76,0.2)', color: COLORS.accentGold, padding: '1px 6px', borderRadius: 4, fontWeight: 600 }}>DEMO</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{ padding: '12px 12px 16px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <button onClick={() => onNavigate('settings')}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: 10,
            padding: '9px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
            background: 'transparent', color: 'rgba(255,255,255,0.5)',
            fontFamily: 'Manrope, sans-serif', fontSize: 13.5, fontWeight: 500, textAlign: 'left',
          }}>
          <NavIcon type="settings" size={16} />Settings
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', marginTop: 4 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: COLORS.primaryRed, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0 }}>KJ</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ color: '#fff', fontSize: 12.5, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Keifer Joseph</div>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>Admin</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- TopBar ---
function TopBar({ title, subtitle, actions }) {
  const [notifOpen, setNotifOpen] = React.useState(false);
  return (
    <div style={{
      height: 64, background: '#fff', borderBottom: `1px solid ${COLORS.border}`,
      display: 'flex', alignItems: 'center', padding: '0 28px', gap: 16, flexShrink: 0,
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.textPrimary }}>{title}</div>
        {subtitle && <div style={{ fontSize: 12, color: COLORS.textSecondary }}>{subtitle}</div>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {actions}
        <button onClick={() => setNotifOpen(!notifOpen)} style={{
          position: 'relative', background: 'none', border: `1px solid ${COLORS.border}`,
          borderRadius: 8, padding: 8, cursor: 'pointer', color: COLORS.textSecondary, display: 'flex',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
          <span style={{ position: 'absolute', top: 6, right: 6, width: 7, height: 7, background: COLORS.primaryRed, borderRadius: '50%', border: '2px solid #fff' }} />
        </button>
      </div>
    </div>
  );
}

// Export all
Object.assign(window, {
  COLORS, MOCK_QUOTES, MOCK_RESERVATIONS, MOCK_DRIVERS, MOCK_CHART_DATA,
  TRIP_TYPES, VEHICLE_TYPES,
  StatusBadge, RFButton, RFCard, RFModal, RFInput, RFSelect,
  Sidebar, TopBar, NavIcon,
});
