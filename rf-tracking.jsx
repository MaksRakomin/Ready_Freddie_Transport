
// rf-tracking.jsx — Driver Tracking screen with Leaflet map

function TrackingScreen() {
  const mapRef = React.useRef(null);
  const leafletMap = React.useRef(null);
  const markersRef = React.useRef([]);
  const [selectedDriver, setSelectedDriver] = React.useState(null);
  const [mapReady, setMapReady] = React.useState(false);

  React.useEffect(() => {
    if (!mapRef.current || leafletMap.current) return;
    if (typeof L === 'undefined') return;

    // Init map centered on Trinidad
    const map = L.map(mapRef.current, { zoomControl: true, attributionControl: true }).setView([10.6918, -61.2225], 10);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    leafletMap.current = map;

    // Add driver markers
    MOCK_DRIVERS.forEach(driver => {
      const color = driver.status === 'on_trip' ? '#F2A93B' : driver.status === 'available' ? '#2E8B57' : '#9CA3AF';
      const icon = L.divIcon({
        html: `<div style="
          width:36px;height:36px;border-radius:50%;
          background:${color};border:3px solid white;
          box-shadow:0 2px 8px rgba(0,0,0,0.25);
          display:flex;align-items:center;justify-content:center;
          font-family:Manrope,sans-serif;font-size:11px;font-weight:700;color:white;
          cursor:pointer;
        ">${driver.initials}</div>`,
        className: '',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      const marker = L.marker([driver.lat, driver.lng], { icon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family:Manrope,sans-serif;min-width:180px;padding:4px">
            <div style="font-weight:700;font-size:14px;margin-bottom:4px">${driver.name}</div>
            <div style="font-size:12px;color:#6B6B6B">${driver.vehicle} · ${driver.plate}</div>
            <div style="font-size:12px;color:#6B6B6B;margin-top:2px">${driver.type}</div>
            <div style="margin-top:8px;display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:99px;background:${color}22;color:${color};font-size:11px;font-weight:700">
              <span style="width:6px;height:6px;border-radius:50%;background:${color};display:inline-block"></span>
              ${driver.status === 'on_trip' ? 'On Trip' : driver.status === 'available' ? 'Available' : 'Offline'}
            </div>
            ${driver.trip ? `<div style="font-size:11px;color:#6B6B6B;margin-top:6px">Trip: ${driver.trip}</div>` : ''}
            <div style="font-size:11px;color:#6B6B6B;margin-top:2px">⭐ ${driver.rating} · ${driver.trips} trips</div>
          </div>
        `, { maxWidth: 220 });

      markersRef.current.push(marker);
    });

    // Add route line for driver on trip (Freddie - R-1045: Woodbrook → Airport)
    const routeCoords = [
      [10.6390, -61.5120], // Woodbrook/Ariapita Ave
      [10.6450, -61.4850],
      [10.6200, -61.4200],
      [10.5954, -61.3375], // Piarco Airport
    ];
    L.polyline(routeCoords, { color: '#F2A93B', weight: 4, dashArray: '8,6', opacity: 0.8 }).addTo(map);

    // Pickup pin
    L.circleMarker([10.6390, -61.5120], { radius: 7, color: '#C8102E', fillColor: '#C8102E', fillOpacity: 1, weight: 2 })
      .addTo(map).bindTooltip('Pickup: Ariapita Ave', { direction: 'top' });

    // Dropoff pin
    L.circleMarker([10.5954, -61.3375], { radius: 7, color: '#3B82F6', fillColor: '#3B82F6', fillOpacity: 1, weight: 2 })
      .addTo(map).bindTooltip('Drop-off: Piarco Airport', { direction: 'top' });

    setMapReady(true);

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, []);

  const flyToDriver = (driver) => {
    setSelectedDriver(driver);
    if (leafletMap.current) {
      leafletMap.current.flyTo([driver.lat, driver.lng], 13, { duration: 1.2 });
      const markerIdx = MOCK_DRIVERS.findIndex(d => d.id === driver.id);
      if (markersRef.current[markerIdx]) {
        markersRef.current[markerIdx].openPopup();
      }
    }
  };

  const statusColor = s => s === 'on_trip' ? '#F2A93B' : s === 'available' ? '#2E8B57' : '#9CA3AF';
  const statusLabel = s => s === 'on_trip' ? 'On Trip' : s === 'available' ? 'Available' : 'Offline';

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* Left panel */}
      <div style={{ width: 300, flexShrink: 0, background: '#fff', borderRight: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        <div style={{ padding: '16px 18px', borderBottom: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: 15, fontWeight: 700 }}>Active Drivers</div>
          <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 2 }}>
            {MOCK_DRIVERS.filter(d => d.status !== 'offline').length} online · {MOCK_DRIVERS.filter(d => d.status === 'on_trip').length} on trip
          </div>
        </div>

        {/* Legend */}
        <div style={{ padding: '10px 18px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          {[['#F2A93B', 'On Trip'], ['#2E8B57', 'Available'], ['#9CA3AF', 'Offline']].map(([c, l]) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: COLORS.textSecondary }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />{l}
            </div>
          ))}
        </div>

        <div style={{ flex: 1, padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {MOCK_DRIVERS.map(driver => {
            const isSelected = selectedDriver?.id === driver.id;
            return (
              <div key={driver.id} onClick={() => flyToDriver(driver)}
                style={{
                  padding: '12px 12px', borderRadius: 10, cursor: 'pointer',
                  background: isSelected ? `${COLORS.primaryRed}08` : '#fff',
                  border: `1px solid ${isSelected ? COLORS.primaryRed : COLORS.border}`,
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { if (!isSelected) { e.currentTarget.style.background = COLORS.surfaceLight; e.currentTarget.style.borderColor = '#D1D5DB'; } }}
                onMouseLeave={e => { if (!isSelected) { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = COLORS.border; } }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: '50%', flexShrink: 0,
                    background: statusColor(driver.status),
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, fontWeight: 700, color: '#fff',
                    border: isSelected ? `2px solid ${COLORS.primaryRed}` : 'none',
                  }}>{driver.initials}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{driver.name}</div>
                    <div style={{ fontSize: 11, color: COLORS.textSecondary, marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{driver.vehicle} · {driver.plate}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 4 }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 7px', borderRadius: 99, fontSize: 10, fontWeight: 700, background: `${statusColor(driver.status)}20`, color: statusColor(driver.status) }}>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: statusColor(driver.status) }} />
                        {statusLabel(driver.status)}
                      </span>
                      {driver.trip && <span style={{ fontSize: 10, color: COLORS.textSecondary }}>{driver.trip}</span>}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 11, color: COLORS.textSecondary }}>⭐ {driver.rating}</div>
                    <div style={{ fontSize: 10, color: COLORS.textSecondary, marginTop: 1 }}>{driver.trips} trips</div>
                  </div>
                </div>
                {driver.status === 'on_trip' && (
                  <div style={{ marginTop: 8, padding: '6px 8px', background: '#FEF3C7', borderRadius: 6, fontSize: 11, borderLeft: '3px solid #F2A93B' }}>
                    <div style={{ fontWeight: 700, color: '#92400E' }}>R-1045 · D. Hernandez</div>
                    <div style={{ color: '#92400E', opacity: 0.8, marginTop: 1 }}>Woodbrook → Piarco Airport</div>
                    <div style={{ color: '#92400E', opacity: 0.8, marginTop: 1, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>
                      ETA: ~14 min
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Share tracking link */}
        {selectedDriver && selectedDriver.status === 'on_trip' && (
          <div style={{ padding: '12px 14px', borderTop: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Share Tracking Link</div>
            <div style={{ background: COLORS.surfaceLight, borderRadius: 8, padding: '8px 10px', fontSize: 11, color: COLORS.textSecondary, marginBottom: 8, fontFamily: 'monospace', wordBreak: 'break-all' }}>
              rf.app/track/R-1045/abc123
            </div>
            <RFButton variant="whatsapp" size="sm" style={{ width: '100%', justifyContent: 'center' }}
              icon={<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.562 4.117 1.539 5.849L.057 23.882l6.198-1.626A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.784 9.784 0 01-5.116-1.44l-.367-.218-3.798.996 1.012-3.701-.24-.38A9.786 9.786 0 012.182 12c0-5.413 4.405-9.818 9.818-9.818 5.413 0 9.818 4.405 9.818 9.818 0 5.413-4.405 9.818-9.818 9.818z"/></svg>}>
              Send to Client
            </RFButton>
          </div>
        )}
      </div>

      {/* Map area */}
      <div style={{ flex: 1, position: 'relative' }}>
        <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
        {/* Map overlay info */}
        <div style={{
          position: 'absolute', top: 14, right: 14, zIndex: 500,
          background: 'rgba(255,255,255,0.95)', borderRadius: 10, padding: '10px 14px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.12)', fontSize: 12, backdropFilter: 'blur(8px)',
          border: `1px solid ${COLORS.border}`,
        }}>
          <div style={{ fontWeight: 700, marginBottom: 6, color: COLORS.textPrimary }}>Live Tracking</div>
          <div style={{ color: COLORS.textSecondary, display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#2E8B57', animation: 'pulse 1.5s infinite' }} />
            Real-time GPS • 4 drivers
          </div>
          <div style={{ color: COLORS.textSecondary, marginTop: 4, fontSize: 11 }}>Trinidad & Tobago</div>
          <div style={{ marginTop: 6, padding: '4px 8px', background: '#FEF3C7', borderRadius: 6, fontSize: 11, fontWeight: 600, color: '#92400E' }}>
            1 trip in progress
          </div>
        </div>
        {typeof L === 'undefined' && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f4f8' }}>
            <div style={{ textAlign: 'center', color: COLORS.textSecondary }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>🗺️</div>
              <div style={{ fontWeight: 700 }}>Map loading…</div>
              <div style={{ fontSize: 12, marginTop: 4 }}>Requires internet connection (OpenStreetMap)</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { TrackingScreen });
