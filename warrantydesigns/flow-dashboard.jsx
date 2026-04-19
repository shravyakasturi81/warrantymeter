// Warranty dashboard / all-saved list — 3 variations

function DashboardV1() {
  // Grouped list by status
  return (
    <Phone rot="r1">
      <PhoneTitle big="all warranties" small="8 ITEMS" right={
        <div style={{ display: 'flex', gap: 6 }}>
          <div className="sk-pill ghost" style={{ fontSize: 12, padding: '4px 10px' }}>filter</div>
        </div>
      } />

      <div className="phone-scroll" style={{ padding: '0 18px 14px' }}>
        <div style={{ fontFamily: 'var(--f-hand)', fontSize: 13, color: 'var(--amber)', margin: '6px 0 6px' }}>
          ⚠ expiring soon · 1
        </div>
        <WarrantyRow brand="Samsung" name="Fridge · RT28K3083S8" bought="Jun '24" expiry="Jun '26 (2 mo)" status="soon" />

        <div style={{ fontFamily: 'var(--f-hand)', fontSize: 13, color: 'var(--green-deep)', margin: '10px 0 6px' }}>
          ✓ active · 6
        </div>
        <WarrantyRow brand="LG" name="Washing machine · F2J6HM" bought="Mar '25" expiry="Mar '27" status="active" />
        <WarrantyRow brand="Voltas" name="Split AC · SAC183VEZF" bought="Apr '24" expiry="Apr '29" status="active" />
        <WarrantyRow brand="Sony" name={'Bravia 55" · KD-55X80J'} bought="Dec '24" expiry="Dec '26" status="active" />
        <WarrantyRow brand="IKEA" name="Morabo 3-seater sofa" bought="Nov '24" expiry="Nov '34" status="active" />
        <WarrantyRow brand="Wakefit" name="Ortho mattress queen" bought="Aug '24" expiry="Aug '34" status="active" />
        <WarrantyRow brand="Bosch" name="Dishwasher · SMS66GI01I" bought="Feb '25" expiry="Feb '27" status="active" />

        <div style={{ fontFamily: 'var(--f-hand)', fontSize: 13, color: 'var(--red-soft)', margin: '10px 0 6px' }}>
          expired · 1
        </div>
        <WarrantyRow brand="IFB" name="Microwave · 20PM2S" bought="Jan '23" expiry="Jan '25" status="expired" />
      </div>
      <TabBar active="list" />
    </Phone>
  );
}

function DashboardV2() {
  // Timeline-style vertical with expiry progress bars
  return (
    <Phone rot="r2">
      <div style={{ padding: '14px 18px 4px' }}>
        <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-faint)' }}>YOUR PROTECTION</div>
        <div style={{ fontFamily: 'var(--f-display)', fontSize: 32, fontWeight: 700, lineHeight: 1 }}>8 warranties</div>
        <div style={{ fontFamily: 'var(--f-note)', fontSize: 13, color: 'var(--ink-soft)', marginTop: 4 }}>
          ₹2.4L of stuff covered · 1 expiring soon
        </div>
      </div>

      <div style={{ padding: '10px 18px 6px', display: 'flex', gap: 6 }}>
        <span className="sk-chip green">all</span>
        <span className="sk-chip">active</span>
        <span className="sk-chip amber">expiring</span>
        <span className="sk-chip">expired</span>
      </div>

      <div className="phone-scroll" style={{ padding: '4px 18px 14px' }}>
        {[
          { b: 'Samsung', n: 'Fridge', pct: 92, left: '2 mo left', soon: true },
          { b: 'LG', n: 'Washer', pct: 48, left: '1 yr 2 mo left' },
          { b: 'Voltas', n: 'Split AC', pct: 18, left: '4 yr left' },
          { b: 'Sony', n: '55" Bravia TV', pct: 60, left: '8 mo left' },
          { b: 'IKEA', n: 'Sofa', pct: 12, left: '9 yr left' },
          { b: 'Wakefit', n: 'Mattress', pct: 12, left: '9 yr left' },
        ].map(w => (
          <div key={w.n} className="sk-box" style={{
            padding: 11, marginBottom: 8, display: 'flex', flexDirection: 'column', gap: 6,
            borderColor: w.soon ? 'var(--amber)' : 'var(--rule)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 34, height: 34, borderRadius: 7, background: 'var(--paper-warm)',
                border: '1px solid var(--rule)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--f-ui)', fontWeight: 800, fontSize: 12, color: 'var(--ink-soft)',
              }}>{w.b.slice(0, 2).toUpperCase()}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--f-hand)', fontSize: 15, fontWeight: 700, lineHeight: 1 }}>{w.b} {w.n}</div>
                <div style={{ fontFamily: 'var(--f-note)', fontSize: 10, color: w.soon ? 'var(--amber)' : 'var(--ink-faint)', marginTop: 3 }}>
                  {w.left}
                </div>
              </div>
              {w.soon && <span className="sk-chip amber" style={{ fontSize: 9, padding: '1px 6px' }}>!</span>}
            </div>
            {/* progress */}
            <div style={{ height: 6, background: 'var(--paper-warm)', borderRadius: 3, overflow: 'hidden', position: 'relative' }}>
              <div style={{
                position: 'absolute', left: 0, top: 0, bottom: 0,
                width: `${w.pct}%`,
                background: w.soon ? 'var(--amber)' : 'var(--green)',
                borderRadius: 3,
              }} />
            </div>
          </div>
        ))}
      </div>
      <TabBar active="list" />
    </Phone>
  );
}

function DashboardV3() {
  // Calendar-ish timeline — groups by expiry quarter
  const items = [
    { q: 'Apr — Jun 2026', count: 1, items: [{ b: 'Samsung', n: 'Fridge', d: 'Jun 12', soon: true }] },
    { q: 'Jul — Dec 2026', count: 1, items: [{ b: 'Sony', n: '55" Bravia TV', d: 'Dec 2' }] },
    { q: 'in 2027', count: 2, items: [{ b: 'LG', n: 'Washing machine', d: 'Mar 18' }, { b: 'Bosch', n: 'Dishwasher', d: 'Feb 4' }] },
    { q: '2028+', count: 4, items: [{ b: 'Voltas', n: 'Split AC', d: "Apr '29" }, { b: 'IKEA', n: 'Sofa', d: "Nov '34" }] },
  ];
  return (
    <Phone rot="r3">
      <PhoneTitle big="coming up" small="EXPIRY TIMELINE" />

      <div className="phone-scroll" style={{ padding: '0 18px 14px' }}>
        {items.map((g, gi) => (
          <div key={gi} style={{ marginBottom: 16 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              fontFamily: 'var(--f-hand)', fontSize: 15, fontWeight: 700, marginBottom: 8,
              color: gi === 0 ? 'var(--amber)' : 'var(--ink)',
            }}>
              <div style={{
                width: 10, height: 10, borderRadius: '50%',
                background: gi === 0 ? 'var(--amber)' : 'var(--green)',
              }} />
              {g.q}
              <span style={{ fontFamily: 'var(--f-note)', fontSize: 10, color: 'var(--ink-faint)', fontWeight: 400 }}>
                {g.count} item{g.count > 1 ? 's' : ''}
              </span>
            </div>
            <div style={{ marginLeft: 5, paddingLeft: 18, borderLeft: '1.5px dashed var(--rule)' }}>
              {g.items.map((w, wi) => (
                <div key={wi} className="sk-box" style={{
                  padding: 10, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 10,
                  borderStyle: w.soon ? 'solid' : 'solid',
                  borderColor: w.soon ? 'var(--amber)' : 'var(--rule)',
                  background: w.soon ? '#faf0dc' : 'var(--paper)',
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 6, background: 'var(--paper-warm)',
                    border: '1px solid var(--rule)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--f-ui)', fontWeight: 800, fontSize: 11, color: 'var(--ink-soft)',
                  }}>{w.b.slice(0, 2).toUpperCase()}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--f-hand)', fontSize: 14, fontWeight: 700, lineHeight: 1 }}>{w.b} {w.n}</div>
                    <div style={{ fontFamily: 'var(--f-note)', fontSize: 10, color: 'var(--ink-faint)', marginTop: 2 }}>
                      expires {w.d}
                    </div>
                  </div>
                  <Ic.ChevRight s={14} c="var(--ink-ghost)" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <TabBar active="alerts" />
    </Phone>
  );
}

window.Dashboard = { V1: DashboardV1, V2: DashboardV2, V3: DashboardV3 };
