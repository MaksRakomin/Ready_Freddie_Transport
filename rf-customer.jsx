
// rf-customer.jsx — Customer Booking Wizard + Quote Accept (mobile phone frame)

const TT_ADDRESSES = [
  'Piarco Int\'l Airport, Piarco',
  'Maraval Road, Port of Spain',
  'Western Main Road, St James',
  'Tragarete Road, Woodbrook',
  "Queen's Park Savannah, POS",
  'Saddle Road, Maraval',
  'Long Circular Road, St James',
  'Ariapita Avenue, Woodbrook',
  'Independence Square, Port of Spain',
  'Churchill Roosevelt Hwy, Arima',
  'Southern Main Road, Chaguanas',
  'Cipero Street, San Fernando',
  'Crown Point Airport, Tobago',
  'Hilton Trinidad, St Ann\'s',
  'bpTT Headquarters, Port of Spain',
  'Point Lisas Industrial Estate',
  'Wrightson Road, Port of Spain',
  'Eastern Main Road, Tunapuna',
  'Debe Trace, Debe',
  'Diego Martin Main Road',
];

const VEHICLE_CARDS = [
  { type: 'Sedan', capacity: 'Up to 4 passengers', icon: '🚗', note: 'Executive travel, airport runs' },
  { type: 'SUV', capacity: '4–6 passengers', icon: '🚙', note: 'Standard & large models' },
  { type: 'Mini-Bus', capacity: '8–15 passengers', icon: '🚐', note: 'Group outings & events' },
  { type: '25 Seater Bus', capacity: 'Up to 25 passengers', icon: '🚌', note: 'Weddings, corporate functions' },
  { type: 'Boat', capacity: '8 or 20 passengers', icon: '⛵', note: 'Private sea excursions' },
];

const TRIP_TYPE_CARDS = [
  { type: 'Airport Transfer', icon: '✈️', desc: 'Arrivals & departures with flight tracking' },
  { type: 'Point-to-Point', icon: '📍', desc: 'Direct ride to any destination in T&T' },
  { type: 'Hourly / Multi-stop', icon: '🔄', desc: 'Multiple stops or hourly booking' },
  { type: 'Event / Tour', icon: '🎉', desc: 'Weddings, parties, conferences & tours' },
];

// Phone frame wrapper
function PhoneFrame({ children, title, onBack }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#E8EDF2', padding: 32 }}>
      <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={onBack} style={{ background: 'none', border: `1px solid rgba(0,0,0,0.15)`, borderRadius: 8, padding: '6px 14px', cursor: 'pointer', fontFamily: 'Manrope, sans-serif', fontSize: 12, fontWeight: 600, color: '#555', display: 'flex', alignItems: 'center', gap: 6 }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          Back to Admin
        </button>
        <span style={{ fontSize: 12, color: '#888', fontFamily: 'Manrope, sans-serif' }}>📱 Mobile Customer View — {title}</span>
      </div>
      {/* Phone bezel */}
      <div style={{
        width: 390, background: '#111', borderRadius: 48,
        padding: '14px 10px', boxShadow: '0 32px 80px rgba(0,0,0,0.35), 0 0 0 2px #333',
        position: 'relative',
      }}>
        {/* Notch */}
        <div style={{ position: 'absolute', top: 14, left: '50%', transform: 'translateX(-50%)', width: 120, height: 28, background: '#111', borderRadius: 20, zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#333' }} />
          <div style={{ width: 60, height: 10, borderRadius: 10, background: '#222' }} />
        </div>
        {/* Screen */}
        <div style={{
          background: '#fff', borderRadius: 38, overflow: 'hidden',
          height: 780, position: 'relative', display: 'flex', flexDirection: 'column',
        }}>
          {/* Status bar */}
          <div style={{ height: 44, background: '#fff', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 24px 6px', flexShrink: 0, zIndex: 5 }}>
            <span style={{ fontSize: 12, fontWeight: 700 }}>9:41</span>
            <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
              <svg width="14" height="10" viewBox="0 0 24 16" fill="#1A1A1A"><rect x="0" y="4" width="4" height="12" rx="1"/><rect x="6" y="2" width="4" height="14" rx="1"/><rect x="12" y="0" width="4" height="16" rx="1"/><rect x="18" y="0" width="4" height="16" rx="1" opacity="0.3"/></svg>
              <svg width="14" height="10" viewBox="0 0 24 16" fill="#1A1A1A"><path d="M12 0C7.5 0 3.5 1.8 0.5 4.8L12 16 23.5 4.8C20.5 1.8 16.5 0 12 0z"/></svg>
              <div style={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <div style={{ width: 22, height: 11, border: '1.5px solid #1A1A1A', borderRadius: 3, padding: 1, display: 'flex', alignItems: 'center' }}>
                  <div style={{ width: '80%', height: '100%', background: '#2E8B57', borderRadius: 1 }} />
                </div>
              </div>
            </div>
          </div>
          {/* Content */}
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
            {children}
          </div>
        </div>
        {/* Home bar */}
        <div style={{ height: 6, background: '#222', borderRadius: 3, width: 100, margin: '10px auto 2px' }} />
      </div>
    </div>
  );
}

// ===================== BOOKING WIZARD =====================
function CustomerBookingScreen({ onBack }) {
  const [step, setStep] = React.useState(1);
  const totalSteps = 6;
  const [form, setForm] = React.useState({
    tripType: '',
    pickup: '', dropoff: '',
    date: '', time: '', pax: 1, luggage: 0,
    vehicle: '',
    name: '', phone: '', email: '', notes: '',
  });
  const [pickupSugg, setPickupSugg] = React.useState([]);
  const [dropoffSugg, setDropoffSugg] = React.useState([]);
  const [pickupPin, setPickupPin] = React.useState({ lat: 10.6918, lng: -61.2225 });
  const [dropoffPin, setDropoffPin] = React.useState(null);
  const [submitted, setSubmitted] = React.useState(false);
  const mapRef = React.useRef(null);
  const mapInstance = React.useRef(null);
  const pickupMarker = React.useRef(null);
  const dropoffMarker = React.useRef(null);

  const f = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const onPickupType = v => {
    f('pickup', v);
    setPickupSugg(v.length > 1 ? TT_ADDRESSES.filter(a => a.toLowerCase().includes(v.toLowerCase())).slice(0, 5) : []);
  };
  const onDropoffType = v => {
    f('dropoff', v);
    setDropoffSugg(v.length > 1 ? TT_ADDRESSES.filter(a => a.toLowerCase().includes(v.toLowerCase())).slice(0, 5) : []);
  };

  // Init Leaflet map on step 2
  React.useEffect(() => {
    if (step !== 2 || !mapRef.current || mapInstance.current) return;
    if (typeof L === 'undefined') return;

    const map = L.map(mapRef.current, { zoomControl: false, attributionControl: false }).setView([10.6918, -61.2225], 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    mapInstance.current = map;

    // Pickup marker (draggable red)
    const redIcon = L.divIcon({
      html: `<div style="width:28px;height:28px;border-radius:50% 50% 50% 0;background:#C8102E;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);transform:rotate(-45deg)"></div>`,
      className: '', iconSize: [28, 28], iconAnchor: [14, 28],
    });
    const pMarker = L.marker([10.6918, -61.2225], { draggable: true, icon: redIcon }).addTo(map);
    pMarker.bindTooltip('Drag to set pickup', { direction: 'top', permanent: false });
    pMarker.on('dragend', e => {
      const pos = e.target.getLatLng();
      setPickupPin({ lat: pos.lat, lng: pos.lng });
      f('pickup', `${pos.lat.toFixed(5)}, ${pos.lng.toFixed(5)} (pin)`);
    });
    pickupMarker.current = pMarker;

    // Click on map sets dropoff
    map.on('click', e => {
      const blueIcon = L.divIcon({
        html: `<div style="width:28px;height:28px;border-radius:50% 50% 50% 0;background:#3B82F6;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);transform:rotate(-45deg)"></div>`,
        className: '', iconSize: [28, 28], iconAnchor: [14, 28],
      });
      if (dropoffMarker.current) { map.removeLayer(dropoffMarker.current); }
      const dMarker = L.marker([e.latlng.lat, e.latlng.lng], { draggable: true, icon: blueIcon }).addTo(map);
      dMarker.on('dragend', ev => {
        const pos = ev.target.getLatLng();
        setDropoffPin({ lat: pos.lat, lng: pos.lng });
        f('dropoff', `${pos.lat.toFixed(5)}, ${pos.lng.toFixed(5)} (pin)`);
      });
      dropoffMarker.current = dMarker;
      setDropoffPin({ lat: e.latlng.lat, lng: e.latlng.lng });
      f('dropoff', `${e.latlng.lat.toFixed(5)}, ${e.latlng.lng.toFixed(5)} (pin)`);
    });

    return () => {
      if (mapInstance.current) { mapInstance.current.remove(); mapInstance.current = null; }
    };
  }, [step]);

  if (submitted) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 28, textAlign: 'center' }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#D1FAE5', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2E8B57" strokeWidth="2.5"><polyline points="20,6 9,17 4,12"/></svg>
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Request Submitted!</div>
        <div style={{ fontSize: 14, color: COLORS.textSecondary, marginBottom: 20, lineHeight: 1.5 }}>
          We've received your booking request.<br />
          We'll send your quote via WhatsApp shortly.
        </div>
        <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 12, padding: '12px 16px', width: '100%', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.562 4.117 1.539 5.849L.057 23.882l6.198-1.626A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.784 9.784 0 01-5.116-1.44l-.367-.218-3.798.996 1.012-3.701-.24-.38A9.786 9.786 0 012.182 12c0-5.413 4.405-9.818 9.818-9.818 5.413 0 9.818 4.405 9.818 9.818 0 5.413-4.405 9.818-9.818 9.818z"/></svg>
            <span style={{ fontWeight: 700, color: '#065F46', fontSize: 13 }}>Confirmation sent via WhatsApp</span>
          </div>
          <div style={{ fontSize: 12, color: '#065F46' }}>Reference: <strong>Q-2028</strong></div>
        </div>
        <button onClick={() => { setSubmitted(false); setStep(1); setForm({ tripType: '', pickup: '', dropoff: '', date: '', time: '', pax: 1, luggage: 0, vehicle: '', name: '', phone: '', email: '', notes: '' }); }}
          style={{ background: 'none', border: 'none', color: COLORS.primaryRed, fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'Manrope, sans-serif' }}>
          Book another trip →
        </button>
      </div>
    );
  }

  const inputStyle = { width: '100%', padding: '13px 14px', border: `1.5px solid ${COLORS.border}`, borderRadius: 12, fontSize: 15, fontFamily: 'Manrope, sans-serif', outline: 'none', boxSizing: 'border-box' };
  const labelStyle = { fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6, display: 'block' };

  return (
    <>
      {/* Header */}
      <div style={{ background: COLORS.bgDark, padding: '14px 20px 12px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div style={{ width: 28, height: 28, background: COLORS.primaryRed, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: '#fff' }}>RF</div>
          <div style={{ color: '#fff', fontSize: 14, fontWeight: 700 }}>Ready Freddie</div>
        </div>
        {/* Progress bar */}
        <div style={{ display: 'flex', gap: 3 }}>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i < step ? COLORS.primaryRed : 'rgba(255,255,255,0.2)', transition: 'background 0.3s' }} />
          ))}
        </div>
        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, marginTop: 6 }}>Step {step} of {totalSteps}</div>
      </div>

      {/* Step content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* STEP 1 — Trip Type */}
        {step === 1 && (
          <>
            <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.2 }}>What type of trip?</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {TRIP_TYPE_CARDS.map(c => (
                <div key={c.type} onClick={() => f('tripType', c.type)}
                  style={{
                    padding: '14px 16px', borderRadius: 14, cursor: 'pointer',
                    border: `2px solid ${form.tripType === c.type ? COLORS.primaryRed : COLORS.border}`,
                    background: form.tripType === c.type ? `${COLORS.primaryRed}08` : '#fff',
                    display: 'flex', alignItems: 'center', gap: 14, transition: 'all 0.15s',
                  }}>
                  <span style={{ fontSize: 28 }}>{c.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{c.type}</div>
                    <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 2 }}>{c.desc}</div>
                  </div>
                  {form.tripType === c.type && (
                    <div style={{ marginLeft: 'auto', width: 20, height: 20, borderRadius: '50%', background: COLORS.primaryRed, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20,6 9,17 4,12"/></svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {/* STEP 2 — Locations */}
        {step === 2 && (
          <>
            <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.2 }}>Where to?</div>
            <div style={{ background: '#EEF9F0', border: '1.5px solid #BBF7D0', borderRadius: 10, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: '#065F46', fontWeight: 600 }}>
              🇹🇹 Addresses restricted to Trinidad & Tobago only
            </div>

            {/* Pickup */}
            <div>
              <label style={labelStyle}>
                Pickup Location
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 10, height: 10, borderRadius: '50%', background: COLORS.primaryRed, zIndex: 1 }} />
                <input value={form.pickup} onChange={e => onPickupType(e.target.value)} placeholder="Search address or drop pin on map…"
                  style={{ ...inputStyle, paddingLeft: 30 }} />
                {pickupSugg.length > 0 && (
                  <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#fff', border: `1px solid ${COLORS.border}`, borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', zIndex: 200, marginTop: 4 }}>
                    {pickupSugg.map(a => (
                      <div key={a} onClick={() => { f('pickup', a); setPickupSugg([]); }}
                        style={{ padding: '11px 14px', fontSize: 13, cursor: 'pointer', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: 8 }}
                        onMouseEnter={e => e.currentTarget.style.background = COLORS.surfaceLight}
                        onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={COLORS.primaryRed} strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                        {a}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Dropoff */}
            <div>
              <label style={labelStyle}>Drop-off Location</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 10, height: 10, borderRadius: '50%', background: '#3B82F6', zIndex: 1 }} />
                <input value={form.dropoff} onChange={e => onDropoffType(e.target.value)} placeholder="Search address or tap map…"
                  style={{ ...inputStyle, paddingLeft: 30 }} />
                {dropoffSugg.length > 0 && (
                  <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#fff', border: `1px solid ${COLORS.border}`, borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', zIndex: 200, marginTop: 4 }}>
                    {dropoffSugg.map(a => (
                      <div key={a} onClick={() => { f('dropoff', a); setDropoffSugg([]); }}
                        style={{ padding: '11px 14px', fontSize: 13, cursor: 'pointer', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: 8 }}
                        onMouseEnter={e => e.currentTarget.style.background = COLORS.surfaceLight}
                        onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                        {a}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Map */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                Drop a Pin
                <span style={{ background: '#EEF9F0', color: '#065F46', fontSize: 10, padding: '2px 6px', borderRadius: 4, fontWeight: 600 }}>drag marker or tap</span>
              </div>
              <div ref={mapRef} style={{ height: 200, borderRadius: 12, overflow: 'hidden', border: `1px solid ${COLORS.border}` }} />
              {typeof L === 'undefined' && (
                <div style={{ height: 200, borderRadius: 12, background: '#E8F4E8', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${COLORS.border}`, flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: 24 }}>🗺️</span>
                  <span style={{ fontSize: 12, color: COLORS.textSecondary, fontWeight: 600 }}>Map (Leaflet / OpenStreetMap)</span>
                  <span style={{ fontSize: 11, color: COLORS.textSecondary }}>Drag pin · Tap to place drop-off · TT only</span>
                </div>
              )}
              {(form.pickup || form.dropoff) && (
                <div style={{ marginTop: 8, padding: '8px 12px', background: COLORS.surfaceLight, borderRadius: 8, fontSize: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {form.pickup && <div><span style={{ color: COLORS.primaryRed }}>● </span><strong>Pickup:</strong> {form.pickup}</div>}
                  {form.dropoff && <div><span style={{ color: '#3B82F6' }}>● </span><strong>Drop-off:</strong> {form.dropoff}</div>}
                </div>
              )}
            </div>
          </>
        )}

        {/* STEP 3 — Date, Pax, Luggage */}
        {step === 3 && (
          <>
            <div style={{ fontSize: 20, fontWeight: 800 }}>When & How Many?</div>
            <div>
              <label style={labelStyle}>Date</label>
              <input type="date" value={form.date} onChange={e => f('date', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Pickup Time</label>
              <input type="time" value={form.time} onChange={e => f('time', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Passengers</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <button onClick={() => f('pax', Math.max(1, form.pax - 1))} style={{ width: 44, height: 44, borderRadius: '50%', border: `1.5px solid ${COLORS.border}`, background: '#fff', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                <span style={{ fontSize: 22, fontWeight: 800, minWidth: 32, textAlign: 'center' }}>{form.pax}</span>
                <button onClick={() => f('pax', form.pax + 1)} style={{ width: 44, height: 44, borderRadius: '50%', border: `1.5px solid ${COLORS.border}`, background: '#fff', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
              </div>
            </div>
            <div>
              <label style={labelStyle}>Luggage bags</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <button onClick={() => f('luggage', Math.max(0, form.luggage - 1))} style={{ width: 44, height: 44, borderRadius: '50%', border: `1.5px solid ${COLORS.border}`, background: '#fff', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                <span style={{ fontSize: 22, fontWeight: 800, minWidth: 32, textAlign: 'center' }}>{form.luggage}</span>
                <button onClick={() => f('luggage', form.luggage + 1)} style={{ width: 44, height: 44, borderRadius: '50%', border: `1.5px solid ${COLORS.border}`, background: '#fff', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
              </div>
            </div>
          </>
        )}

        {/* STEP 4 — Vehicle */}
        {step === 4 && (
          <>
            <div style={{ fontSize: 20, fontWeight: 800 }}>Choose a Vehicle</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {VEHICLE_CARDS.map(v => {
                const disabled = form.pax > (v.type === 'Sedan' ? 4 : v.type === 'SUV' ? 6 : v.type === 'Mini-Bus' ? 15 : 100);
                return (
                  <div key={v.type} onClick={() => !disabled && f('vehicle', v.type)}
                    style={{
                      padding: '14px 16px', borderRadius: 14, cursor: disabled ? 'not-allowed' : 'pointer',
                      border: `2px solid ${form.vehicle === v.type ? COLORS.primaryRed : COLORS.border}`,
                      background: disabled ? COLORS.surfaceLight : form.vehicle === v.type ? `${COLORS.primaryRed}08` : '#fff',
                      display: 'flex', alignItems: 'center', gap: 14, transition: 'all 0.15s',
                      opacity: disabled ? 0.5 : 1,
                    }}>
                    <span style={{ fontSize: 28 }}>{v.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{v.type}</div>
                      <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 1 }}>{v.capacity}</div>
                      <div style={{ fontSize: 11, color: COLORS.textSecondary, marginTop: 1 }}>{v.note}</div>
                    </div>
                    {form.vehicle === v.type && (
                      <div style={{ width: 20, height: 20, borderRadius: '50%', background: COLORS.primaryRed, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20,6 9,17 4,12"/></svg>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* STEP 5 — Contact */}
        {step === 5 && (
          <>
            <div style={{ fontSize: 20, fontWeight: 800 }}>Your Details</div>
            <div>
              <label style={labelStyle}>Full Name</label>
              <input value={form.name} onChange={e => f('name', e.target.value)} placeholder="Marcus Williams" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>
                WhatsApp Number
                <span style={{ marginLeft: 6, background: '#D9F4E5', color: '#065F46', fontSize: 10, padding: '1px 5px', borderRadius: 4, fontWeight: 700 }}>Primary</span>
              </label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', display: 'flex', alignItems: 'center' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.562 4.117 1.539 5.849L.057 23.882l6.198-1.626A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.784 9.784 0 01-5.116-1.44l-.367-.218-3.798.996 1.012-3.701-.24-.38A9.786 9.786 0 012.182 12c0-5.413 4.405-9.818 9.818-9.818 5.413 0 9.818 4.405 9.818 9.818 0 5.413-4.405 9.818-9.818 9.818z"/></svg>
                </span>
                <input value={form.phone} onChange={e => f('phone', e.target.value)} placeholder="+1 868 …" style={{ ...inputStyle, paddingLeft: 36 }} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Email (optional)</label>
              <input type="email" value={form.email} onChange={e => f('email', e.target.value)} placeholder="you@example.com" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Notes for driver</label>
              <textarea value={form.notes} onChange={e => f('notes', e.target.value)} placeholder="Flight number, special needs, landmark…" rows={3}
                style={{ ...inputStyle, resize: 'none' }} />
            </div>
          </>
        )}

        {/* STEP 6 — Review */}
        {step === 6 && (
          <>
            <div style={{ fontSize: 20, fontWeight: 800 }}>Review & Submit</div>
            <div style={{ background: COLORS.surfaceLight, borderRadius: 14, overflow: 'hidden', border: `1px solid ${COLORS.border}` }}>
              {[
                ['Trip Type', form.tripType || '—'],
                ['Pickup', form.pickup || '—'],
                ['Drop-off', form.dropoff || '—'],
                ['Date & Time', form.date && form.time ? `${form.date} at ${form.time}` : '—'],
                ['Passengers', form.pax],
                ['Luggage', `${form.luggage} bags`],
                ['Vehicle', form.vehicle || '—'],
                ['Name', form.name || '—'],
                ['WhatsApp', form.phone || '—'],
              ].map(([k, v], i) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderBottom: i < 8 ? `1px solid ${COLORS.border}` : 'none', fontSize: 13 }}>
                  <span style={{ color: COLORS.textSecondary, fontWeight: 600 }}>{k}</span>
                  <span style={{ fontWeight: 700, textAlign: 'right', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ background: '#FEF3C7', borderRadius: 10, padding: '10px 14px', fontSize: 12, color: '#92400E', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 16 }}>💬</span>
              <span>Our team will review and send you a price quote via <strong>WhatsApp</strong> within a few minutes.</span>
            </div>
          </>
        )}
      </div>

      {/* Bottom navigation */}
      <div style={{ padding: '12px 18px', borderTop: `1px solid ${COLORS.border}`, display: 'flex', gap: 10, flexShrink: 0, background: '#fff' }}>
        {step > 1 && (
          <button onClick={() => setStep(s => s - 1)} style={{ flex: 1, padding: '14px', border: `1.5px solid ${COLORS.border}`, borderRadius: 14, background: '#fff', fontFamily: 'Manrope, sans-serif', fontSize: 15, fontWeight: 700, cursor: 'pointer', color: COLORS.textPrimary }}>
            ← Back
          </button>
        )}
        <button
          onClick={() => { if (step < totalSteps) setStep(s => s + 1); else setSubmitted(true); }}
          disabled={step === 1 && !form.tripType}
          style={{
            flex: 2, padding: '14px', border: 'none', borderRadius: 14,
            background: (step === 1 && !form.tripType) ? '#E5E5E7' : COLORS.primaryRed,
            color: (step === 1 && !form.tripType) ? COLORS.textSecondary : '#fff',
            fontFamily: 'Manrope, sans-serif', fontSize: 15, fontWeight: 800, cursor: 'pointer',
            transition: 'all 0.15s',
          }}>
          {step === totalSteps ? 'Submit Request' : 'Continue →'}
        </button>
      </div>
    </>
  );
}

// ===================== QUOTE ACCEPT =====================
function CustomerQuoteAcceptScreen({ onBack }) {
  const [payMethod, setPayMethod] = React.useState('');
  const [accepted, setAccepted] = React.useState(null);

  if (accepted === true) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 28, textAlign: 'center' }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#D1FAE5', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2E8B57" strokeWidth="2.5"><polyline points="20,6 9,17 4,12"/></svg>
        </div>
        <div style={{ fontSize: 20, fontWeight: 800 }}>Booking Confirmed!</div>
        <div style={{ fontSize: 13, color: COLORS.textSecondary, marginTop: 8, marginBottom: 20, lineHeight: 1.6 }}>
          Your booking is confirmed. Your driver details and tracking link will be sent via WhatsApp closer to your trip.
        </div>
        <div style={{ background: '#EEF9F0', border: '1px solid #BBF7D0', borderRadius: 12, padding: 14, width: '100%', textAlign: 'left' }}>
          <div style={{ fontWeight: 700, marginBottom: 6, color: '#065F46' }}>Reservation R-1048</div>
          <div style={{ fontSize: 12, color: '#065F46' }}>✈️ Airport Transfer · Apr 28, 14:30</div>
          <div style={{ fontSize: 12, color: '#065F46', marginTop: 2 }}>📍 Piarco Airport → Maraval Road</div>
          <div style={{ fontSize: 12, color: '#065F46', marginTop: 2 }}>💰 TTD $220 {payMethod === 'wipay' ? '(Card via WiPay)' : payMethod === 'bank' ? '(Bank Transfer)' : ''}</div>
        </div>
      </div>
    );
  }

  if (accepted === false) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 28, textAlign: 'center' }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>😔</div>
        <div style={{ fontSize: 18, fontWeight: 800 }}>Quote Declined</div>
        <div style={{ fontSize: 13, color: COLORS.textSecondary, marginTop: 8 }}>
          We've noted your decline. Feel free to reach out if you'd like a revised quote.
        </div>
        <button onClick={() => setAccepted(null)} style={{ marginTop: 20, background: 'none', border: 'none', color: COLORS.primaryRed, fontWeight: 700, fontSize: 14, cursor: 'pointer', fontFamily: 'Manrope, sans-serif' }}>
          ← View Quote Again
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <div style={{ background: COLORS.bgDark, padding: '16px 20px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <div style={{ width: 28, height: 28, background: COLORS.primaryRed, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: '#fff' }}>RF</div>
          <div style={{ color: '#fff', fontSize: 14, fontWeight: 700 }}>Ready Freddie</div>
        </div>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>Your Quote is Ready</div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '18px 18px 8px' }}>
        {/* Price card */}
        <div style={{ background: `linear-gradient(135deg, ${COLORS.primaryRed}, ${COLORS.primaryDark})`, borderRadius: 18, padding: '22px 20px', color: '#fff', marginBottom: 16, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
          <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.8, marginBottom: 6 }}>QUOTE Q-2027</div>
          <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1, letterSpacing: '-1px' }}>TTD $220</div>
          <div style={{ fontSize: 12, opacity: 0.7, marginTop: 6 }}>All-inclusive · No hidden fees</div>
          <div style={{ marginTop: 12, padding: '6px 10px', background: 'rgba(255,255,255,0.12)', borderRadius: 8, display: 'inline-block', fontSize: 11, fontWeight: 700 }}>
            ⏰ Expires in 23 hours
          </div>
        </div>

        {/* Trip details */}
        <div style={{ background: COLORS.surfaceLight, borderRadius: 14, padding: 14, marginBottom: 14, border: `1px solid ${COLORS.border}` }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Trip Details</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS.primaryRed, marginTop: 4, flexShrink: 0 }} />
              <div><div style={{ fontSize: 10, color: COLORS.textSecondary, fontWeight: 700 }}>PICKUP</div><div style={{ fontWeight: 600 }}>Piarco Int'l Airport</div></div>
            </div>
            <div style={{ width: 1, height: 12, background: COLORS.border, marginLeft: 3 }} />
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#3B82F6', marginTop: 4, flexShrink: 0 }} />
              <div><div style={{ fontSize: 10, color: COLORS.textSecondary, fontWeight: 700 }}>DROP-OFF</div><div style={{ fontWeight: 600 }}>Maraval Road, Port of Spain</div></div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12, paddingTop: 10, borderTop: `1px solid ${COLORS.border}` }}>
            {[['📅 Date', 'Apr 28, 2026'], ['🕐 Time', '14:30'], ['👥 Passengers', '2'], ['🚗 Vehicle', 'Sedan']].map(([k, v]) => (
              <div key={k} style={{ fontSize: 12 }}>
                <div style={{ color: COLORS.textSecondary }}>{k}</div>
                <div style={{ fontWeight: 700, marginTop: 2 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment method */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Payment Method</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {/* WiPay */}
            <div onClick={() => setPayMethod('wipay')} style={{
              padding: '12px 14px', borderRadius: 12, cursor: 'pointer',
              border: `2px solid ${payMethod === 'wipay' ? COLORS.primaryRed : COLORS.border}`,
              background: payMethod === 'wipay' ? `${COLORS.primaryRed}06` : '#fff',
              display: 'flex', alignItems: 'center', gap: 12, transition: 'all 0.15s',
            }}>
              <div style={{ width: 36, height: 36, background: '#1A4B8C', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ color: '#fff', fontSize: 10, fontWeight: 900, letterSpacing: '-0.5px' }}>Wi<span style={{ color: '#F2A93B' }}>Pay</span></span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>Credit / Debit Card</div>
                <div style={{ fontSize: 11, color: COLORS.textSecondary, marginTop: 1 }}>Powered by WiPay · Caribbean's local gateway</div>
              </div>
              {payMethod === 'wipay' && <div style={{ width: 18, height: 18, borderRadius: '50%', background: COLORS.primaryRed, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20,6 9,17 4,12"/></svg></div>}
            </div>

            {/* Bank transfer */}
            <div onClick={() => setPayMethod('bank')} style={{
              padding: '12px 14px', borderRadius: 12, cursor: 'pointer',
              border: `2px solid ${payMethod === 'bank' ? COLORS.primaryRed : COLORS.border}`,
              background: payMethod === 'bank' ? `${COLORS.primaryRed}06` : '#fff',
              display: 'flex', alignItems: 'center', gap: 12, transition: 'all 0.15s',
            }}>
              <div style={{ width: 36, height: 36, background: '#065F46', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>Bank Transfer</div>
                <div style={{ fontSize: 11, color: COLORS.textSecondary, marginTop: 1 }}>Local bank transfer · Confirmed manually</div>
              </div>
              {payMethod === 'bank' && <div style={{ width: 18, height: 18, borderRadius: '50%', background: COLORS.primaryRed, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20,6 9,17 4,12"/></svg></div>}
            </div>

            {/* Pay later */}
            <div onClick={() => setPayMethod('later')} style={{
              padding: '12px 14px', borderRadius: 12, cursor: 'pointer',
              border: `2px solid ${payMethod === 'later' ? COLORS.primaryRed : COLORS.border}`,
              background: payMethod === 'later' ? `${COLORS.primaryRed}06` : '#fff',
              display: 'flex', alignItems: 'center', gap: 12, transition: 'all 0.15s',
            }}>
              <div style={{ width: 36, height: 36, background: '#7C3AED', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>Pay Later (Post-trip)</div>
                <div style={{ fontSize: 11, color: COLORS.textSecondary, marginTop: 1 }}>For corporate & regular clients only</div>
              </div>
              {payMethod === 'later' && <div style={{ width: 18, height: 18, borderRadius: '50%', background: COLORS.primaryRed, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20,6 9,17 4,12"/></svg></div>}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '12px 18px 16px', borderTop: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0, background: '#fff' }}>
        <button onClick={() => setAccepted(true)} disabled={!payMethod}
          style={{ padding: '15px', border: 'none', borderRadius: 14, background: payMethod ? COLORS.primaryRed : '#E5E5E7', color: payMethod ? '#fff' : COLORS.textSecondary, fontFamily: 'Manrope, sans-serif', fontSize: 16, fontWeight: 800, cursor: payMethod ? 'pointer' : 'not-allowed', transition: 'all 0.15s' }}>
          ✓ Accept Quote · TTD $220
        </button>
        <button onClick={() => setAccepted(false)} style={{ padding: '13px', border: `1.5px solid ${COLORS.border}`, borderRadius: 14, background: '#fff', fontFamily: 'Manrope, sans-serif', fontSize: 14, fontWeight: 700, cursor: 'pointer', color: COLORS.textSecondary }}>
          Decline
        </button>
      </div>
    </>
  );
}

// Screen wrappers with phone frame
function CustomerBookingScreenWrapped({ onBack }) {
  return (
    <PhoneFrame onBack={onBack} title="Booking Wizard">
      <CustomerBookingScreen onBack={onBack} />
    </PhoneFrame>
  );
}

function CustomerQuoteAcceptScreenWrapped({ onBack }) {
  return (
    <PhoneFrame onBack={onBack} title="Quote Accept">
      <CustomerQuoteAcceptScreen onBack={onBack} />
    </PhoneFrame>
  );
}

Object.assign(window, {
  CustomerBookingScreenWrapped,
  CustomerQuoteAcceptScreenWrapped,
});
