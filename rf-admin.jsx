
// rf-admin.jsx — Dashboard, Quotes, Reservations screens

// ===================== DASHBOARD =====================
function DashboardScreen({ onNavigate }) {
  const { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, CartesianGrid } = window.Recharts || {};

  const kpis = [
    { label: "Today's Trips", value: 8, sub: '3 in progress', icon: 'car', color: COLORS.primaryRed },
    { label: 'Pending Quotes', value: 2, sub: 'Awaiting pricing', icon: 'file', color: '#F2A93B' },
    { label: 'Active Drivers', value: 3, sub: '1 on trip', icon: 'users', color: '#3B82F6' },
    { label: "Revenue (TTD)", value: '$14,280', sub: 'This week', icon: 'dollar', color: '#2E8B57' },
  ];

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {kpis.map((k, i) => (
          <RFCard key={i} style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>{k.label}</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.textPrimary, lineHeight: 1 }}>{k.value}</div>
                <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 4 }}>{k.sub}</div>
              </div>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${k.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: k.color, flexShrink: 0 }}>
                <NavIcon type={k.icon} size={18} />
              </div>
            </div>
          </RFCard>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20 }}>
        {/* Chart */}
        <RFCard style={{ padding: 20 }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Trips This Week</div>
          <div style={{ fontSize: 12, color: COLORS.textSecondary, marginBottom: 20 }}>Daily completed trips</div>
          {AreaChart ? (
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={MOCK_CHART_DATA}>
                <defs>
                  <linearGradient id="tripGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.primaryRed} stopOpacity={0.18} />
                    <stop offset="95%" stopColor={COLORS.primaryRed} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fontFamily: 'Manrope', fill: COLORS.textSecondary }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fontFamily: 'Manrope', fill: COLORS.textSecondary }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontFamily: 'Manrope', fontSize: 13, borderRadius: 8, border: `1px solid ${COLORS.border}` }} />
                <Area type="monotone" dataKey="trips" stroke={COLORS.primaryRed} strokeWidth={2.5} fill="url(#tripGrad)" dot={{ fill: COLORS.primaryRed, r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ height: 180, background: COLORS.surfaceLight, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.textSecondary }}>Chart loading…</div>
          )}
        </RFCard>

        {/* Today's Schedule */}
        <RFCard style={{ padding: 20 }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Today's Schedule</div>
          <div style={{ fontSize: 12, color: COLORS.textSecondary, marginBottom: 16 }}>Apr 27, 2026</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { time: '07:30', client: 'bpTT', route: 'POS → Crown Point', driver: 'Priya R.', status: 'completed' },
              { time: '08:00', client: 'D. Hernandez', route: 'Woodbrook → Airport', driver: 'Freddie J.', status: 'in_progress' },
              { time: '14:30', client: 'Sarah Mohammed', route: 'Airport → Maraval', driver: '— Unassigned', status: 'unassigned' },
            ].map((t, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.textSecondary, width: 38, flexShrink: 0, paddingTop: 2 }}>{t.time}</div>
                <div style={{
                  flex: 1, padding: '10px 12px', borderRadius: 8,
                  background: t.status === 'unassigned' ? '#FEE2E2' : t.status === 'in_progress' ? '#FEF3C7' : COLORS.surfaceLight,
                  borderLeft: `3px solid ${t.status === 'unassigned' ? COLORS.primaryRed : t.status === 'in_progress' ? COLORS.statusInProgress : '#D1FAE5'}`,
                }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textPrimary }}>{t.client}</div>
                  <div style={{ fontSize: 11, color: COLORS.textSecondary, marginTop: 1 }}>{t.route}</div>
                  <div style={{ fontSize: 11, color: COLORS.textSecondary, marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <NavIcon type="users" size={10} />{t.driver}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RFCard>
      </div>

      {/* Recent Quotes */}
      <RFCard>
        <div style={{ padding: '16px 20px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 15, fontWeight: 700 }}>Recent Quotes</div>
          <RFButton variant="ghost" size="sm" onClick={() => onNavigate('quotes')} style={{ color: COLORS.primaryRed }}>View all →</RFButton>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: COLORS.surfaceLight }}>
                {['Quote #', 'Client', 'Type', 'Route', 'Date', 'Status', ''].map(h => (
                  <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_QUOTES.slice(0, 5).map((q, i) => (
                <tr key={q.id} style={{ borderTop: `1px solid ${COLORS.border}`, background: i % 2 === 0 ? '#fff' : COLORS.surfaceLight }}>
                  <td style={{ padding: '12px 16px', fontWeight: 700, color: COLORS.primaryRed }}>{q.id}</td>
                  <td style={{ padding: '12px 16px', fontWeight: 600 }}>{q.client}</td>
                  <td style={{ padding: '12px 16px', color: COLORS.textSecondary }}>{q.type}</td>
                  <td style={{ padding: '12px 16px', color: COLORS.textSecondary, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{q.pickup.split(',')[0]} → {q.dropoff.split(',')[0]}</td>
                  <td style={{ padding: '12px 16px', whiteSpace: 'nowrap', color: COLORS.textSecondary }}>{q.date}</td>
                  <td style={{ padding: '12px 16px' }}><StatusBadge status={q.status} /></td>
                  <td style={{ padding: '12px 16px' }}>
                    <button onClick={() => onNavigate('quotes')} style={{ background: 'none', border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: '4px 10px', fontSize: 12, cursor: 'pointer', color: COLORS.textSecondary, fontFamily: 'Manrope, sans-serif' }}>View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </RFCard>
    </div>
  );
}

// ===================== QUOTES =====================
function QuotesScreen({ onNavigate }) {
  const [search, setSearch] = React.useState('');
  const [filter, setFilter] = React.useState('all');
  const [selected, setSelected] = React.useState(null);
  const [pricingOpen, setPricingOpen] = React.useState(false);
  const [newQuoteOpen, setNewQuoteOpen] = React.useState(false);
  const [price, setPrice] = React.useState('');
  const [priceNotes, setPriceNotes] = React.useState('');
  const [quotes, setQuotes] = React.useState(MOCK_QUOTES);
  const [sentConfirm, setSentConfirm] = React.useState(false);

  const statuses = ['all', 'new', 'priced', 'accepted', 'declined'];
  const filtered = quotes.filter(q => {
    const matchFilter = filter === 'all' || q.status === filter;
    const matchSearch = !search || q.client.toLowerCase().includes(search.toLowerCase()) || q.id.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const openPricing = (q) => { setSelected(q); setPricingOpen(true); setPrice(q.price || ''); setSentConfirm(false); };

  const handleSendQuote = () => {
    if (!price) return;
    setQuotes(prev => prev.map(q => q.id === selected.id ? { ...q, status: 'priced', price: parseFloat(price) } : q));
    setSentConfirm(true);
  };

  return (
    <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
      <div style={{ flex: 1, overflow: 'auto', padding: 28 }}>
        {/* Filters */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: COLORS.textSecondary }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            </span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search quotes, clients…"
              style={{ width: '100%', padding: '9px 12px 9px 34px', border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 13, fontFamily: 'Manrope, sans-serif', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {statuses.map(s => (
              <button key={s} onClick={() => setFilter(s)} style={{
                padding: '7px 14px', borderRadius: 8, border: `1px solid ${filter === s ? COLORS.primaryRed : COLORS.border}`,
                background: filter === s ? `${COLORS.primaryRed}10` : '#fff', color: filter === s ? COLORS.primaryRed : COLORS.textSecondary,
                fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'Manrope, sans-serif', textTransform: 'capitalize',
              }}>{s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}</button>
            ))}
          </div>
          <RFButton onClick={() => setNewQuoteOpen(true)} icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>}>New Quote</RFButton>
        </div>

        <RFCard>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: COLORS.surfaceLight }}>
                  {['Quote #', 'Client', 'Type', 'Pickup', 'Drop-off', 'Date / Time', 'Pax', 'Vehicle', 'Price (TTD)', 'Status', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '11px 14px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((q, i) => (
                  <tr key={q.id} onClick={() => openPricing(q)}
                    style={{ borderTop: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', transition: 'background 0.1s' }}
                    onMouseEnter={e => e.currentTarget.style.background = COLORS.surfaceLight}
                    onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
                    <td style={{ padding: '12px 14px', fontWeight: 700, color: COLORS.primaryRed, whiteSpace: 'nowrap' }}>{q.id}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <div style={{ fontWeight: 600 }}>{q.client}</div>
                      <div style={{ fontSize: 11, color: COLORS.textSecondary, display: 'flex', alignItems: 'center', gap: 3, marginTop: 2 }}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.81 19.79 19.79 0 01.01 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/></svg>
                        <span style={{ color: '#25D366', fontWeight: 600 }}>WhatsApp</span>
                      </div>
                    </td>
                    <td style={{ padding: '12px 14px', color: COLORS.textSecondary, whiteSpace: 'nowrap' }}>{q.type}</td>
                    <td style={{ padding: '12px 14px', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: COLORS.textSecondary }}>{q.pickup}</td>
                    <td style={{ padding: '12px 14px', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: COLORS.textSecondary }}>{q.dropoff}</td>
                    <td style={{ padding: '12px 14px', whiteSpace: 'nowrap', color: COLORS.textSecondary }}>{q.date} {q.time}</td>
                    <td style={{ padding: '12px 14px', textAlign: 'center' }}>{q.pax}</td>
                    <td style={{ padding: '12px 14px', whiteSpace: 'nowrap', color: COLORS.textSecondary }}>{q.vehicle}</td>
                    <td style={{ padding: '12px 14px', fontWeight: 700 }}>{q.price ? `$${q.price}` : <span style={{ color: COLORS.textSecondary, fontStyle: 'italic', fontWeight: 400 }}>Not set</span>}</td>
                    <td style={{ padding: '12px 14px' }}><StatusBadge status={q.status} /></td>
                    <td style={{ padding: '12px 14px' }}>
                      <RFButton variant="secondary" size="sm" onClick={e => { e.stopPropagation(); openPricing(q); }}>
                        {q.status === 'new' ? 'Set Price' : 'View'}
                      </RFButton>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={11} style={{ padding: '40px 0', textAlign: 'center', color: COLORS.textSecondary }}>No quotes found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </RFCard>
      </div>

      {/* Pricing Panel */}
      {pricingOpen && selected && (
        <div style={{
          width: 420, flexShrink: 0, background: '#fff', borderLeft: `1px solid ${COLORS.border}`,
          height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column',
        }}>
          <div style={{ padding: '16px 20px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>Quote {selected.id}</div>
              <StatusBadge status={selected.status} />
            </div>
            <button onClick={() => setPricingOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.textSecondary, padding: 4 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>

          <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Client */}
            <div style={{ background: COLORS.surfaceLight, borderRadius: 10, padding: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Client</div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{selected.client}</div>
              <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 4, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <span>📞 {selected.phone}</span>
                <span>✉️ {selected.email}</span>
              </div>
            </div>

            {/* Trip Details */}
            <div style={{ background: COLORS.surfaceLight, borderRadius: 10, padding: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>Trip Details</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <span style={{ color: COLORS.primaryRed, flexShrink: 0, marginTop: 1 }}>●</span>
                  <div><div style={{ fontSize: 10, color: COLORS.textSecondary, fontWeight: 600 }}>PICKUP</div><div style={{ fontWeight: 600 }}>{selected.pickup}</div></div>
                </div>
                <div style={{ width: 1, height: 16, background: COLORS.border, marginLeft: 5 }} />
                <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <span style={{ color: '#3B82F6', flexShrink: 0, marginTop: 1 }}>●</span>
                  <div><div style={{ fontSize: 10, color: COLORS.textSecondary, fontWeight: 600 }}>DROP-OFF</div><div style={{ fontWeight: 600 }}>{selected.dropoff}</div></div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12, fontSize: 12 }}>
                {[
                  ['Date', `${selected.date} ${selected.time}`],
                  ['Type', selected.type],
                  ['Passengers', selected.pax],
                  ['Vehicle', selected.vehicle],
                  ...(selected.luggage ? [['Luggage', `${selected.luggage} bags`]] : []),
                ].map(([k, v]) => (
                  <div key={k}>
                    <div style={{ color: COLORS.textSecondary, fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{k}</div>
                    <div style={{ fontWeight: 600, marginTop: 2 }}>{v}</div>
                  </div>
                ))}
              </div>
              {selected.notes && (
                <div style={{ marginTop: 10, padding: '8px 10px', background: '#FEF3C7', borderRadius: 6, fontSize: 12, borderLeft: '3px solid #F2A93B' }}>
                  <strong>Note:</strong> {selected.notes}
                </div>
              )}
            </div>

            {/* Pricing */}
            {selected.status !== 'accepted' && selected.status !== 'declined' && (
              <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>Set Price</div>
                <RFInput label="Price (TTD $)" value={price} onChange={setPrice} type="number" placeholder="0.00" prefix="$" style={{ marginBottom: 10 }} />
                <RFInput label="Notes to client" value={priceNotes} onChange={setPriceNotes} placeholder="Includes toll fees, etc." />
              </div>
            )}
            {selected.status === 'accepted' && (
              <div style={{ background: '#D1FAE5', borderRadius: 10, padding: 14, display: 'flex', gap: 10, alignItems: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2E8B57" strokeWidth="2.5"><polyline points="20,6 9,17 4,12"/></svg>
                <div>
                  <div style={{ fontWeight: 700, color: '#065F46' }}>Quote Accepted</div>
                  <div style={{ fontSize: 12, color: '#065F46', opacity: 0.8 }}>Client accepted at TTD ${selected.price}</div>
                </div>
              </div>
            )}

            {sentConfirm && (
              <div style={{ background: '#D1FAE5', borderRadius: 10, padding: 14, display: 'flex', gap: 10, alignItems: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2E8B57" strokeWidth="2.5"><polyline points="20,6 9,17 4,12"/></svg>
                <div style={{ fontWeight: 700, color: '#065F46' }}>Sent via WhatsApp & Email!</div>
              </div>
            )}
          </div>

          {selected.status !== 'accepted' && selected.status !== 'declined' && !sentConfirm && (
            <div style={{ padding: '14px 20px', borderTop: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: 11, color: COLORS.textSecondary, marginBottom: 4 }}>Send quote to client via:</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <RFButton variant="whatsapp" style={{ flex: 1, justifyContent: 'center' }} onClick={handleSendQuote} disabled={!price}
                  icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.562 4.117 1.539 5.849L.057 23.882l6.198-1.626A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.784 9.784 0 01-5.116-1.44l-.367-.218-3.798.996 1.012-3.701-.24-.38A9.786 9.786 0 012.182 12c0-5.413 4.405-9.818 9.818-9.818 5.413 0 9.818 4.405 9.818 9.818 0 5.413-4.405 9.818-9.818 9.818z"/></svg>}>
                  WhatsApp
                </RFButton>
                <RFButton variant="secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={handleSendQuote} disabled={!price}
                  icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>}>
                  Email
                </RFButton>
              </div>
            </div>
          )}
        </div>
      )}

      {/* New Quote Modal */}
      <NewQuoteModal isOpen={newQuoteOpen} onClose={() => setNewQuoteOpen(false)} />
    </div>
  );
}

function NewQuoteModal({ isOpen, onClose }) {
  const [step, setStep] = React.useState(1);
  const [form, setForm] = React.useState({ client: '', phone: '', email: '', type: 'Airport Transfer', pickup: '', dropoff: '', date: '', time: '', pax: '1', vehicle: 'Sedan', notes: '' });
  const [pickupSugg, setPickupSugg] = React.useState([]);
  const [dropoffSugg, setDropoffSugg] = React.useState([]);
  const TT_ADDRESSES = ['Piarco Int\'l Airport, Piarco', 'Maraval Road, Port of Spain', 'Western Main Road, St James', 'Tragarete Road, Woodbrook', "Queen's Park Savannah, POS", 'Saddle Road, Maraval', 'Long Circular Road, St James', 'Ariapita Avenue, Woodbrook', 'Independence Square, Port of Spain', 'Churchill Roosevelt Hwy, Arima', 'Southern Main Road, Chaguanas', 'Cipero Street, San Fernando', 'Crown Point Airport, Tobago', 'Hilton Trinidad, St Ann\'s', 'bpTT Headquarters, Port of Spain', 'Point Lisas Industrial Estate'];
  const f = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const onPickupChange = v => { f('pickup', v); setPickupSugg(v.length > 1 ? TT_ADDRESSES.filter(a => a.toLowerCase().includes(v.toLowerCase())).slice(0, 5) : []); };
  const onDropoffChange = v => { f('dropoff', v); setDropoffSugg(v.length > 1 ? TT_ADDRESSES.filter(a => a.toLowerCase().includes(v.toLowerCase())).slice(0, 5) : []); };

  return (
    <RFModal isOpen={isOpen} onClose={onClose} title="New Quote Request" width={580}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <RFInput label="Client Name" value={form.client} onChange={v => f('client', v)} placeholder="Marcus Williams" />
          <RFInput label="WhatsApp / Phone" value={form.phone} onChange={v => f('phone', v)} placeholder="+1 868 …" />
        </div>
        <RFInput label="Email" value={form.email} onChange={v => f('email', v)} placeholder="client@example.com" />
        <RFSelect label="Trip Type" value={form.type} onChange={v => f('type', v)} options={TRIP_TYPES} />

        {/* Pickup with TT autocomplete */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
            Pickup Location
            <span style={{ background: '#D1FAE5', color: '#065F46', fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
              🇹🇹 Trinidad & Tobago only
            </span>
          </div>
          <div style={{ position: 'relative' }}>
            <input value={form.pickup} onChange={e => onPickupChange(e.target.value)} placeholder="Type an address…"
              style={{ width: '100%', padding: '10px 12px', border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 14, fontFamily: 'Manrope, sans-serif', outline: 'none' }} />
            {pickupSugg.length > 0 && (
              <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#fff', border: `1px solid ${COLORS.border}`, borderRadius: 8, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', zIndex: 100, marginTop: 4 }}>
                {pickupSugg.map(a => (
                  <div key={a} onClick={() => { f('pickup', a); setPickupSugg([]); }}
                    style={{ padding: '10px 14px', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, borderBottom: `1px solid ${COLORS.border}` }}
                    onMouseEnter={e => e.currentTarget.style.background = COLORS.surfaceLight}
                    onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={COLORS.primaryRed} strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {a}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Dropoff */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
            Drop-off Location
            <span style={{ background: '#D1FAE5', color: '#065F46', fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
              🇹🇹 Trinidad & Tobago only
            </span>
          </div>
          <div style={{ position: 'relative' }}>
            <input value={form.dropoff} onChange={e => onDropoffChange(e.target.value)} placeholder="Type an address…"
              style={{ width: '100%', padding: '10px 12px', border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 14, fontFamily: 'Manrope, sans-serif', outline: 'none' }} />
            {dropoffSugg.length > 0 && (
              <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#fff', border: `1px solid ${COLORS.border}`, borderRadius: 8, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', zIndex: 100, marginTop: 4 }}>
                {dropoffSugg.map(a => (
                  <div key={a} onClick={() => { f('dropoff', a); setDropoffSugg([]); }}
                    style={{ padding: '10px 14px', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, borderBottom: `1px solid ${COLORS.border}` }}
                    onMouseEnter={e => e.currentTarget.style.background = COLORS.surfaceLight}
                    onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {a}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 12 }}>
          <RFInput label="Date" value={form.date} onChange={v => f('date', v)} type="date" />
          <RFInput label="Time" value={form.time} onChange={v => f('time', v)} type="time" />
          <RFInput label="Passengers" value={form.pax} onChange={v => f('pax', v)} type="number" />
          <RFSelect label="Vehicle" value={form.vehicle} onChange={v => f('vehicle', v)} options={VEHICLE_TYPES} />
        </div>
        <RFInput label="Notes" value={form.notes} onChange={v => f('notes', v)} placeholder="Special instructions…" />
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 8, borderTop: `1px solid ${COLORS.border}` }}>
          <RFButton variant="secondary" onClick={onClose}>Cancel</RFButton>
          <RFButton onClick={onClose}>Create Quote</RFButton>
        </div>
      </div>
    </RFModal>
  );
}

// ===================== RESERVATIONS =====================
function ReservationsScreen() {
  const [tab, setTab] = React.useState('list');
  const [assignModal, setAssignModal] = React.useState(null);
  const [reservations, setReservations] = React.useState(MOCK_RESERVATIONS);
  const [assigned, setAssigned] = React.useState(null);

  const handleAssign = (driverId) => {
    const d = MOCK_DRIVERS.find(x => x.id === driverId);
    setReservations(prev => prev.map(r => r.id === assignModal.id ? {
      ...r, driver: d.name, driverId: d.id, vehicle: `${d.vehicle} (${d.plate})`, status: 'assigned'
    } : r));
    setAssigned(d);
  };

  const weekDays = ['Mon Apr 27', 'Tue Apr 28', 'Wed Apr 29', 'Thu Apr 30', 'Fri May 1', 'Sat May 2', 'Sun May 3'];
  const tripsByDay = {
    'Mon Apr 27': reservations.filter(r => r.date === '2026-04-27'),
    'Tue Apr 28': reservations.filter(r => r.date === '2026-04-28'),
    'Wed Apr 29': reservations.filter(r => r.date === '2026-04-29'),
    'Sat May 2':  reservations.filter(r => r.date === '2026-05-02'),
  };

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, background: COLORS.surfaceLight, padding: 4, borderRadius: 10, width: 'fit-content', border: `1px solid ${COLORS.border}` }}>
        {['list', 'calendar'].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '7px 20px', borderRadius: 7, border: 'none', cursor: 'pointer',
            background: tab === t ? '#fff' : 'transparent',
            fontFamily: 'Manrope, sans-serif', fontWeight: tab === t ? 700 : 500, fontSize: 13,
            color: tab === t ? COLORS.textPrimary : COLORS.textSecondary,
            boxShadow: tab === t ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
            textTransform: 'capitalize', transition: 'all 0.15s',
          }}>{t === 'list' ? '☰  List View' : '📅  Calendar'}</button>
        ))}
      </div>

      {tab === 'list' && (
        <RFCard>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: COLORS.surfaceLight }}>
                  {['Res #', 'Client', 'Type', 'Pickup → Drop-off', 'Date / Time', 'Pax', 'Driver', 'Vehicle', 'Price', 'Status', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '11px 14px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reservations.map((r, i) => (
                  <tr key={r.id} style={{ borderTop: `1px solid ${COLORS.border}`, background: i % 2 === 0 ? '#fff' : COLORS.surfaceLight }}>
                    <td style={{ padding: '12px 14px', fontWeight: 700, color: COLORS.primaryRed }}>{r.id}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <div style={{ fontWeight: 600 }}>{r.client}</div>
                      <div style={{ fontSize: 11, color: COLORS.textSecondary }}>{r.phone}</div>
                    </td>
                    <td style={{ padding: '12px 14px', color: COLORS.textSecondary, whiteSpace: 'nowrap' }}>{r.type}</td>
                    <td style={{ padding: '12px 14px', maxWidth: 200 }}>
                      <div style={{ fontSize: 12, color: COLORS.textSecondary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        <span style={{ color: COLORS.primaryRed }}>↑</span> {r.pickup}
                      </div>
                      <div style={{ fontSize: 12, color: COLORS.textSecondary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: 2 }}>
                        <span style={{ color: '#3B82F6' }}>↓</span> {r.dropoff}
                      </div>
                    </td>
                    <td style={{ padding: '12px 14px', whiteSpace: 'nowrap', color: COLORS.textSecondary }}>{r.date} {r.time}</td>
                    <td style={{ padding: '12px 14px', textAlign: 'center' }}>{r.pax}</td>
                    <td style={{ padding: '12px 14px' }}>
                      {r.driver ? <span style={{ fontWeight: 600, fontSize: 12 }}>{r.driver}</span> :
                        <span style={{ color: COLORS.primaryRed, fontWeight: 600, fontSize: 12 }}>Unassigned</span>}
                    </td>
                    <td style={{ padding: '12px 14px', color: COLORS.textSecondary, fontSize: 12, whiteSpace: 'nowrap' }}>{r.vehicle || '—'}</td>
                    <td style={{ padding: '12px 14px', fontWeight: 700 }}>TTD ${r.price}</td>
                    <td style={{ padding: '12px 14px' }}><StatusBadge status={r.status} /></td>
                    <td style={{ padding: '12px 14px' }}>
                      {(r.status === 'unassigned' || r.status === 'assigned') && (
                        <RFButton variant={r.status === 'unassigned' ? 'primary' : 'secondary'} size="sm" onClick={() => { setAssignModal(r); setAssigned(null); }}>
                          {r.status === 'unassigned' ? 'Assign Driver' : 'Reassign'}
                        </RFButton>
                      )}
                      {r.status !== 'unassigned' && r.status !== 'assigned' && (
                        <button style={{ background: 'none', border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: '4px 10px', fontSize: 12, cursor: 'pointer', color: COLORS.textSecondary, fontFamily: 'Manrope, sans-serif' }}>View</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RFCard>
      )}

      {tab === 'calendar' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
          {weekDays.map(day => (
            <div key={day}>
              <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, textAlign: 'center', marginBottom: 6, padding: '4px 0', background: day === 'Mon Apr 27' ? `${COLORS.primaryRed}15` : 'transparent', borderRadius: 6, color: day === 'Mon Apr 27' ? COLORS.primaryRed : COLORS.textSecondary }}>
                {day}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minHeight: 120 }}>
                {(tripsByDay[day] || []).map(r => (
                  <div key={r.id} style={{
                    padding: '8px 10px', borderRadius: 8, background: '#fff', border: `1px solid ${COLORS.border}`,
                    borderLeft: `3px solid ${r.status === 'unassigned' ? COLORS.primaryRed : r.status === 'in_progress' ? COLORS.statusInProgress : r.status === 'completed' ? COLORS.statusCompleted : '#3B82F6'}`,
                    fontSize: 11, cursor: 'pointer',
                  }}>
                    <div style={{ fontWeight: 700, color: COLORS.textPrimary }}>{r.time}</div>
                    <div style={{ fontWeight: 600, marginTop: 2 }}>{r.client}</div>
                    <div style={{ color: COLORS.textSecondary, marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.pickup.split(',')[0]}</div>
                    <div style={{ marginTop: 4 }}><StatusBadge status={r.status} /></div>
                  </div>
                ))}
                {!(tripsByDay[day] || []).length && (
                  <div style={{ height: 80, border: `2px dashed ${COLORS.border}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: 11, color: 'rgba(107,107,107,0.4)' }}>No trips</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Assign Driver Modal */}
      <RFModal isOpen={!!assignModal} onClose={() => setAssignModal(null)} title="Assign Driver" width={480}>
        {assignModal && !assigned && (
          <div>
            <div style={{ background: COLORS.surfaceLight, borderRadius: 8, padding: 12, marginBottom: 16, fontSize: 13 }}>
              <div style={{ fontWeight: 700 }}>{assignModal.id} — {assignModal.client}</div>
              <div style={{ color: COLORS.textSecondary, marginTop: 4 }}>{assignModal.pickup} → {assignModal.dropoff}</div>
              <div style={{ color: COLORS.textSecondary, marginTop: 2 }}>{assignModal.date} {assignModal.time} · {assignModal.pax} passengers · {assignModal.type}</div>
            </div>
            <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10 }}>Available Drivers</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {MOCK_DRIVERS.filter(d => d.status !== 'on_trip').map(d => (
                <div key={d.id} onClick={() => handleAssign(d.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', border: `1px solid ${COLORS.border}`, borderRadius: 10, cursor: 'pointer', transition: 'all 0.15s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = COLORS.surfaceLight; e.currentTarget.style.borderColor = COLORS.primaryRed; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = COLORS.border; }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: COLORS.primaryRed, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#fff', flexShrink: 0 }}>{d.initials}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{d.name}</div>
                    <div style={{ fontSize: 12, color: COLORS.textSecondary }}>{d.vehicle} · {d.plate} · {d.type}</div>
                    <div style={{ fontSize: 11, color: COLORS.textSecondary, marginTop: 2 }}>⭐ {d.rating} · {d.trips} trips</div>
                  </div>
                  <StatusBadge status={d.status} />
                </div>
              ))}
            </div>
          </div>
        )}
        {assigned && (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#D1FAE5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2E8B57" strokeWidth="2.5"><polyline points="20,6 9,17 4,12"/></svg>
            </div>
            <div style={{ fontSize: 17, fontWeight: 700, color: COLORS.textPrimary }}>Driver Assigned!</div>
            <div style={{ fontSize: 14, color: COLORS.textSecondary, marginTop: 6 }}>{assigned.name} has been assigned and notified via WhatsApp.</div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 20 }}>
              <RFButton variant="secondary" onClick={() => setAssignModal(null)}>Close</RFButton>
              <RFButton variant="whatsapp" onClick={() => setAssignModal(null)}
                icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.562 4.117 1.539 5.849L.057 23.882l6.198-1.626A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.784 9.784 0 01-5.116-1.44l-.367-.218-3.798.996 1.012-3.701-.24-.38A9.786 9.786 0 012.182 12c0-5.413 4.405-9.818 9.818-9.818 5.413 0 9.818 4.405 9.818 9.818 0 5.413-4.405 9.818-9.818 9.818z"/></svg>}>
                View in WhatsApp
              </RFButton>
            </div>
          </div>
        )}
      </RFModal>
    </div>
  );
}

// Placeholder screens
function PlaceholderScreen({ title, icon }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40, gap: 16, color: COLORS.textSecondary }}>
      <div style={{ width: 64, height: 64, background: COLORS.surfaceLight, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${COLORS.border}` }}>
        <NavIcon type={icon} size={28} />
      </div>
      <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.textPrimary }}>{title}</div>
      <div style={{ fontSize: 14, color: COLORS.textSecondary, maxWidth: 320, textAlign: 'center' }}>This module will be implemented in Phase 1 of the Ready Freddie TMS build.</div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', background: '#FEF3C7', padding: '8px 16px', borderRadius: 8, fontSize: 12, color: '#92400E', fontWeight: 600 }}>
        🚧 Coming in Phase 1 MVP
      </div>
    </div>
  );
}

Object.assign(window, { DashboardScreen, QuotesScreen, ReservationsScreen, PlaceholderScreen, NewQuoteModal });
