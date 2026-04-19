// Brand list flow — 3 variations. User taps an appliance → sees brand grid.

// V1: Logo grid with search, "add brand" as a dashed tile
function BrandsV1() {
  const brands = [
    { m: 'SA', n: 'Samsung', saved: 1 },
    { m: 'LG', n: 'LG', saved: 0 },
    { m: 'WH', n: 'Whirlpool' },
    { m: 'BO', n: 'Bosch' },
    { m: 'HA', n: 'Haier' },
    { m: 'GO', n: 'Godrej' },
    { m: 'PA', n: 'Panasonic' },
    { m: 'HI', n: 'Hitachi' },
  ];
  return (
    <Phone rot="r1">
      <div style={{ padding: '14px 18px 6px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ color: 'var(--ink-soft)' }}><Ic.ChevLeft s={22} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-faint)' }}>CATEGORY</div>
          <div style={{ fontFamily: 'var(--f-display)', fontSize: 26, fontWeight: 700, lineHeight: 1 }}>Fridge</div>
        </div>
        <div style={{ color: 'var(--green-deep)' }}><Ic.Fridge s={30} w={1.6} /></div>
      </div>

      <div style={{ padding: '10px 18px 8px' }}>
        <div className="sk-box" style={{ padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Ic.Search s={16} c="var(--ink-faint)" />
          <span style={{ fontFamily: 'var(--f-note)', fontSize: 13, color: 'var(--ink-faint)' }}>
            search brands…
          </span>
        </div>
      </div>

      <div className="phone-scroll" style={{ padding: '4px 18px 14px' }}>
        <div style={{ fontFamily: 'var(--f-hand)', fontSize: 13, color: 'var(--ink-faint)', margin: '4px 0 8px' }}>
          POPULAR
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          {brands.map(b => <BrandCell key={b.n} name={b.n} monogram={b.m} saved={b.saved} />)}
          <BrandCell dashed />
        </div>
      </div>
      <TabBar active="home" />
    </Phone>
  );
}

// V2: Search-forward with popular as chips + recently used
function BrandsV2() {
  const popular = ['Samsung', 'LG', 'Whirlpool', 'Bosch', 'Haier', 'Godrej', 'Panasonic'];
  return (
    <Phone rot="r2">
      <div style={{ padding: '14px 18px 4px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ color: 'var(--ink-soft)' }}><Ic.ChevLeft s={22} /></div>
        <div style={{ fontFamily: 'var(--f-hand)', fontSize: 14, color: 'var(--ink-soft)' }}>Fridge → pick a brand</div>
      </div>

      <div style={{ padding: '6px 18px 8px' }}>
        <div className="sk-box green" style={{
          padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10,
          borderStyle: 'solid',
        }}>
          <Ic.Search s={18} c="var(--green-deep)" />
          <span style={{ fontFamily: 'var(--f-hand)', fontSize: 15, color: 'var(--green-deep)' }}>
            type a brand name…
          </span>
          <div style={{ marginLeft: 'auto', width: 2, height: 18, background: 'var(--green-deep)' }} />
        </div>
      </div>

      <div className="phone-scroll" style={{ padding: '4px 18px 14px' }}>
        <div className="sk-label" style={{ margin: '6px 0' }}>RECENTLY USED</div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 14, overflow: 'hidden' }}>
          {['Samsung', 'LG', 'Bosch'].map(n => (
            <div key={n} className="sk-box" style={{
              padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 8,
              minWidth: 0, flexShrink: 0,
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: 6,
                background: 'var(--paper-warm)', border: '1px solid var(--rule)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--f-ui)', fontWeight: 800, fontSize: 11, color: 'var(--ink-soft)',
              }}>{n.slice(0, 2).toUpperCase()}</div>
              <span style={{ fontFamily: 'var(--f-hand)', fontSize: 13, fontWeight: 700 }}>{n}</span>
            </div>
          ))}
        </div>

        <div className="sk-label" style={{ margin: '6px 0' }}>POPULAR</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
          {popular.map(n => <span key={n} className="sk-chip" style={{ fontSize: 13 }}>{n}</span>)}
        </div>

        <div className="sk-box dashed" style={{
          padding: '14px', display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{ color: 'var(--green-deep)' }}><Ic.Plus s={22} w={2} /></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--f-hand)', fontSize: 14, fontWeight: 700 }}>Not here?</div>
            <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-soft)' }}>
              Add a custom brand — takes 5 sec.
            </div>
          </div>
          <Ic.ChevRight s={16} c="var(--ink-faint)" />
        </div>
      </div>
      <TabBar active="home" />
    </Phone>
  );
}

// V3: Typed search with suggestions dropdown (live state)
function BrandsV3() {
  const suggestions = [
    { n: 'Samsung', hint: 'Samsung Electronics', match: [0, 3] },
    { n: 'Sanyo', hint: 'Sanyo India', match: [0, 2] },
    { n: 'SanDisk', hint: '— appliance arm', match: [0, 3] },
  ];
  return (
    <Phone rot="r3">
      <div style={{ padding: '14px 18px 4px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ color: 'var(--ink-soft)' }}><Ic.ChevLeft s={22} /></div>
        <div style={{ flex: 1, fontFamily: 'var(--f-hand)', fontSize: 14, color: 'var(--ink-soft)' }}>
          pick a brand
        </div>
      </div>

      <div style={{ padding: '8px 18px 6px' }}>
        <div className="sk-box" style={{
          padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10,
          borderWidth: 2, borderColor: 'var(--green)',
        }}>
          <Ic.Search s={18} c="var(--green-deep)" />
          <span style={{ fontFamily: 'var(--f-ui)', fontSize: 15, fontWeight: 600, color: 'var(--ink)' }}>
            Sam
          </span>
          <span style={{ width: 2, height: 18, background: 'var(--green-deep)', animation: 'blink 1s infinite' }} />
          <span style={{ marginLeft: 'auto', fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-faint)' }}>
            3 matches
          </span>
        </div>
      </div>

      <div className="phone-scroll" style={{ padding: '4px 18px 14px' }}>
        {suggestions.map((s, i) => (
          <div key={s.n} className="sk-box" style={{
            padding: 12, display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6,
            background: i === 0 ? 'var(--green-paper)' : 'var(--paper)',
            borderColor: i === 0 ? 'var(--green)' : 'var(--ink)',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 6,
              background: 'var(--paper-warm)', border: '1px solid var(--rule)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--f-ui)', fontWeight: 800, fontSize: 13, color: 'var(--ink-soft)',
            }}>{s.n.slice(0, 2).toUpperCase()}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--f-hand)', fontSize: 15, fontWeight: 700 }}>
                <span style={{ background: 'var(--green-soft)' }}>{s.n.slice(s.match[0], s.match[1])}</span>
                <span>{s.n.slice(s.match[1])}</span>
              </div>
              <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-soft)' }}>
                {s.hint}
              </div>
            </div>
            {i === 0 && <Ic.ChevRight s={18} c="var(--green-deep)" />}
          </div>
        ))}

        <div className="sk-box dashed" style={{
          padding: 12, display: 'flex', alignItems: 'center', gap: 10, marginTop: 8,
        }}>
          <div style={{ color: 'var(--green-deep)' }}><Ic.Plus s={20} w={2} /></div>
          <div style={{ fontFamily: 'var(--f-hand)', fontSize: 14, fontWeight: 700, flex: 1 }}>
            use "Sam" as brand name
          </div>
          <span className="sk-chip green" style={{ fontSize: 11 }}>add new</span>
        </div>

        <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-faint)', textAlign: 'center', marginTop: 12 }}>
          we'll open the camera right after
        </div>
      </div>
      <TabBar active="home" />
    </Phone>
  );
}

window.Brands = { V1: BrandsV1, V2: BrandsV2, V3: BrandsV3 };
