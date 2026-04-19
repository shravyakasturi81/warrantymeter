// Landing / Appliance categories flow — 3 variations

// V1: Clean 2x grid with illustrated icons, counts as small chips
function LandingV1() {
  const items = [
    { I: Ic.Fridge, name: 'Fridge', count: 1 },
    { I: Ic.AC, name: 'Air conditioner', count: 2 },
    { I: Ic.Washer, name: 'Washing machine', count: 1 },
    { I: Ic.TV, name: 'TV', count: 3 },
    { I: Ic.Sofa, name: 'Sofa', count: 0 },
    { I: Ic.Mattress, name: 'Mattress', count: 1 },
    { I: Ic.Microwave, name: 'Microwave', count: 1 },
    { I: Ic.Dishwasher, name: 'Dishwasher', count: 0 },
  ];
  return (
    <Phone rot="r1">
      <div style={{ padding: '14px 18px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <AppMark size={20} />
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            border: '1.5px solid var(--rule)', background: 'var(--paper)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--ink-soft)',
          }}><Ic.Search s={16} /></div>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            border: '1.5px solid var(--rule)', background: 'var(--paper)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--ink-soft)',
          }}><Ic.User s={16} /></div>
        </div>
      </div>

      <PhoneTitle big="what'd you buy?" small="CATEGORIES" />

      <div className="phone-scroll" style={{ padding: '4px 18px 14px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {items.map((it, i) => (
            <ApplianceCard key={i} icon={it.I} name={it.name} count={it.count} />
          ))}
        </div>
      </div>
      <TabBar active="home" />
    </Phone>
  );
}

// V2: Bento / mixed-size with featured "recently added" hero
function LandingV2() {
  return (
    <Phone rot="r2">
      <div style={{ padding: '14px 18px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-faint)' }}>good morning</div>
          <div style={{ fontFamily: 'var(--f-display)', fontSize: 24, fontWeight: 700, lineHeight: 1 }}>ria ✦</div>
        </div>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'var(--green-soft)', border: '1.5px solid var(--green)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--green-deep)', fontFamily: 'var(--f-hand)', fontWeight: 700,
        }}>R</div>
      </div>

      <div style={{ padding: '8px 18px 6px', display: 'flex', gap: 6 }}>
        <span className="sk-chip green">All</span>
        <span className="sk-chip">Kitchen</span>
        <span className="sk-chip">Living</span>
        <span className="sk-chip">Bed</span>
      </div>

      <div className="phone-scroll" style={{ padding: '6px 18px 14px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          {/* Hero: Fridge — 2x2 */}
          <div style={{ gridColumn: 'span 2', gridRow: 'span 2' }}>
            <div className="sk-box green" style={{
              padding: 14, height: '100%', minHeight: 180,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ color: 'var(--green-deep)' }}><Ic.Fridge s={46} w={1.6} /></div>
                <span className="sk-chip green" style={{ fontSize: 10, padding: '2px 6px' }}>1 saved</span>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--f-hand)', fontSize: 20, fontWeight: 700, lineHeight: 1 }}>Fridge</div>
                <div style={{ fontFamily: 'var(--f-note)', fontSize: 10, color: 'var(--ink-soft)', marginTop: 4 }}>
                  Samsung • expires Jun '28
                </div>
              </div>
            </div>
          </div>

          <ApplianceCard icon={Ic.AC} name="AC" count={2} />
          <ApplianceCard icon={Ic.TV} name="TV" count={3} />

          <ApplianceCard icon={Ic.Washer} name="Washer" count={1} />
          <ApplianceCard icon={Ic.Microwave} name="M'wave" count={1} />
          <ApplianceCard icon={Ic.Sofa} name="Sofa" count={0} />

          <ApplianceCard icon={Ic.Mattress} name="Mattress" count={1} />
          <ApplianceCard icon={Ic.Dishwasher} name="Dishwash" count={0} />
          <div className="sk-box dashed" style={{
            padding: 10, height: 110,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 4,
            color: 'var(--ink-soft)',
          }}>
            <Ic.Plus s={20} w={2} />
            <div style={{ fontFamily: 'var(--f-hand)', fontSize: 12 }}>Add type</div>
          </div>
        </div>
      </div>
      <TabBar active="home" />
    </Phone>
  );
}

// V3: Photo-style cards in a scrolling list (each category as a big image card)
function LandingV3() {
  const items = [
    { I: Ic.Fridge, name: 'Refrigerators', count: 1, accent: true },
    { I: Ic.AC, name: 'Air conditioners', count: 2 },
    { I: Ic.Washer, name: 'Washing machines', count: 1 },
    { I: Ic.TV, name: 'Televisions', count: 3 },
    { I: Ic.Sofa, name: 'Sofas & seating', count: 0 },
    { I: Ic.Mattress, name: 'Mattresses', count: 1 },
  ];
  return (
    <Phone rot="r3">
      <div style={{ padding: '14px 18px 4px' }}>
        <AppMark size={20} />
      </div>

      <PhoneTitle big="my home" small="8 WARRANTIES • ALL ACTIVE" />

      <div style={{ padding: '0 18px 8px' }}>
        <div className="sk-box" style={{
          padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <Ic.Search s={16} c="var(--ink-faint)" />
          <span style={{ fontFamily: 'var(--f-note)', fontSize: 13, color: 'var(--ink-faint)' }}>
            search by brand, model…
          </span>
        </div>
      </div>

      <div className="phone-scroll" style={{ padding: '6px 18px 14px' }}>
        {items.map((it, i) => (
          <div key={i} className={`sk-box ${it.accent ? 'green' : ''}`} style={{
            padding: 14, display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8,
          }}>
            <div style={{
              width: 54, height: 54, borderRadius: 10,
              background: it.accent ? 'var(--paper)' : 'var(--paper-warm)',
              border: '1.2px solid var(--rule)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: it.accent ? 'var(--green-deep)' : 'var(--ink)',
              flexShrink: 0,
            }}>
              <it.I s={34} w={1.6} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--f-hand)', fontSize: 17, fontWeight: 700, lineHeight: 1 }}>
                {it.name}
              </div>
              <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-soft)', marginTop: 3 }}>
                {it.count === 0 ? 'nothing saved yet' : `${it.count} warrant${it.count > 1 ? 'ies' : 'y'} saved`}
              </div>
            </div>
            <div style={{ color: 'var(--ink-faint)' }}><Ic.ChevRight s={18} /></div>
          </div>
        ))}
      </div>
      <TabBar active="home" />
    </Phone>
  );
}

window.Landing = { V1: LandingV1, V2: LandingV2, V3: LandingV3 };
