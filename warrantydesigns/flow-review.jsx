// Extracted data review flow — 3 variations

function ReviewV1() {
  return (
    <Phone rot="r1">
      <div style={{ padding: '14px 18px 4px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ color: 'var(--ink-soft)' }}><Ic.ChevLeft s={22} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-faint)' }}>STEP 3 OF 3</div>
          <div style={{ fontFamily: 'var(--f-display)', fontSize: 26, fontWeight: 700, lineHeight: 1 }}>check & confirm</div>
        </div>
      </div>

      <div className="phone-scroll" style={{ padding: '8px 18px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="sk-box green" style={{ padding: 10, display: 'flex', gap: 10, alignItems: 'center' }}>
          <Ic.Sparkle s={20} c="var(--green-deep)" />
          <div style={{ fontFamily: 'var(--f-note)', fontSize: 12, color: 'var(--green-deep)', lineHeight: 1.4, flex: 1 }}>
            we pulled <b>6 fields</b> from your card. tap any to edit.
          </div>
        </div>

        {/* Thumb preview */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div className="sk-photo" style={{ width: 60, height: 80, flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--f-hand)', fontSize: 14, fontWeight: 700 }}>card saved ✓</div>
            <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-soft)' }}>
              front + 1 page · high res
            </div>
            <div className="sk-chip" style={{ fontSize: 10, marginTop: 4 }}>retake</div>
          </div>
        </div>

        {/* Fields */}
        {[
          { l: 'Brand', v: 'Samsung', c: false },
          { l: 'Model number', v: 'RT28K3083S8', c: true },
          { l: 'Serial number', v: 'RN8M5A1234', c: true, conf: 'low' },
          { l: 'Date of purchase', v: '12 Jun 2024', c: true, ic: Ic.Calendar },
          { l: 'Warranty length', v: '2 years', c: true, ic: Ic.Clock },
          { l: 'Expires on', v: '12 Jun 2026', c: false, ic: Ic.Shield, computed: true },
          { l: 'Price', v: '₹ 32,990', c: true },
          { l: 'Dealer', v: 'Reliance Digital', c: true },
        ].map(f => (
          <div key={f.l} className="sk-box" style={{
            padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10,
            borderStyle: f.conf === 'low' ? 'dashed' : 'solid',
            borderColor: f.conf === 'low' ? 'var(--amber)' : 'var(--rule)',
          }}>
            {f.ic && <div style={{ color: 'var(--ink-soft)' }}><f.ic s={16} /></div>}
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--f-note)', fontSize: 10, color: 'var(--ink-faint)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                {f.l}{f.computed && ' · auto-calculated'}
              </div>
              <div style={{ fontFamily: 'var(--f-hand)', fontSize: 16, fontWeight: 700, color: 'var(--ink)' }}>
                {f.v}
                {f.conf === 'low' && <span className="sk-chip amber" style={{ fontSize: 9, marginLeft: 6, padding: '1px 6px' }}>check this</span>}
              </div>
            </div>
            <Ic.Edit s={16} c="var(--ink-faint)" />
          </div>
        ))}

        <button className="sk-btn primary" style={{ marginTop: 6 }}>
          <Ic.Check s={18} c="#fff" w={2.4} /> save warranty
        </button>
      </div>
    </Phone>
  );
}

function ReviewV2() {
  return (
    <Phone rot="r2">
      <div style={{ padding: '14px 18px 4px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ color: 'var(--ink-soft)' }}><Ic.ChevLeft s={22} /></div>
        <div style={{ flex: 1, fontFamily: 'var(--f-hand)', fontSize: 14 }}>edit details</div>
        <span className="sk-chip green" style={{ fontSize: 10 }}>auto-filled</span>
      </div>

      {/* Photo hero with overlay tags */}
      <div style={{ padding: '6px 18px 10px' }}>
        <div style={{
          position: 'relative', height: 200, borderRadius: 12, overflow: 'hidden',
          border: '1.5px solid var(--rule)', background: '#f5efd9',
          padding: 14, fontFamily: 'var(--f-ui)', fontSize: 9, color: '#4a4a4a',
        }}>
          <div style={{ fontFamily: 'var(--f-display)', fontSize: 20, color: 'var(--green-deep)', fontWeight: 700 }}>SAMSUNG</div>
          <div style={{ fontSize: 7, color: '#888', letterSpacing: 1 }}>WARRANTY</div>
          <div style={{ height: 1, background: '#ccc', margin: '4px 0' }} />
          <div>Model: RT28K3083S8</div>
          <div>Purchased: 12/06/2024</div>
          <div>Warranty: 2 years</div>

          {/* floating tag */}
          <div style={{
            position: 'absolute', top: 14, right: 14,
            padding: '3px 8px', borderRadius: 999,
            background: 'rgba(61,159,107,0.92)', color: '#fff',
            fontFamily: 'var(--f-hand)', fontSize: 10, fontWeight: 700,
          }}>full card saved</div>
          <div style={{
            position: 'absolute', bottom: 8, left: 8,
            padding: '3px 8px', borderRadius: 999,
            background: 'rgba(0,0,0,0.6)', color: '#fff',
            fontFamily: 'var(--f-note)', fontSize: 9, display: 'flex', alignItems: 'center', gap: 4,
          }}><Ic.Image s={11} c="#fff" /> 1 of 2</div>
        </div>
      </div>

      <div className="phone-scroll" style={{ padding: '0 18px 14px' }}>
        {/* inline edit rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {[
            { l: 'Purchased', v: '12 Jun 2024', hi: true },
            { l: 'Warranty', v: '2 years', hi: true },
            { l: 'Expires', v: '12 Jun 2026', computed: true },
            { l: 'Model #', v: 'RT28K3083S8' },
            { l: 'Serial #', v: 'RN8M5A1234' },
            { l: 'Dealer', v: 'Reliance Digital' },
            { l: 'Price', v: '₹ 32,990' },
            { l: 'Helpline', v: '1800-425-8899' },
          ].map((f, i) => (
            <div key={f.l} style={{
              padding: '10px 0', borderBottom: '1px dashed var(--rule-soft)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-faint)', width: 80, textTransform: 'uppercase' }}>{f.l}</div>
              <div style={{ flex: 1, fontFamily: 'var(--f-hand)', fontSize: 15, fontWeight: 700 }}>
                <span className={f.hi ? 'sk-underline' : ''} style={f.hi ? { background: 'var(--green-soft)', padding: '0 4px' } : {}}>
                  {f.v}
                </span>
                {f.computed && <span style={{ fontSize: 10, color: 'var(--ink-faint)', marginLeft: 6, fontWeight: 400 }}>auto</span>}
              </div>
              <Ic.Edit s={14} c="var(--ink-ghost)" />
            </div>
          ))}
        </div>

        <div className="sk-box dashed" style={{ padding: 10, marginTop: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
          <Ic.Plus s={18} c="var(--ink-soft)" />
          <span style={{ fontFamily: 'var(--f-hand)', fontSize: 13, color: 'var(--ink-soft)' }}>add a note</span>
        </div>

        <button className="sk-btn primary" style={{ marginTop: 14 }}>save & notify me before expiry</button>
      </div>
    </Phone>
  );
}

function ReviewV3() {
  // Side-by-side card + form highlight
  return (
    <Phone rot="r3">
      <div style={{ padding: '14px 18px 4px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ color: 'var(--ink-soft)' }}><Ic.ChevLeft s={22} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--f-hand)', fontSize: 13, color: 'var(--ink-soft)' }}>Samsung fridge</div>
          <div style={{ fontFamily: 'var(--f-display)', fontSize: 24, fontWeight: 700, lineHeight: 1 }}>review</div>
        </div>
        <span className="sk-chip" style={{ fontSize: 11 }}>skip</span>
      </div>

      <div className="phone-scroll" style={{ padding: '8px 18px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* The three MOST IMPORTANT fields — big and featured */}
        <div style={{ fontFamily: 'var(--f-hand)', fontSize: 13, color: 'var(--ink-faint)' }}>
          THE THREE THAT MATTER
        </div>

        {[
          { l: 'bought on', v: '12 Jun 2024', ic: Ic.Calendar, hint: '~2 yrs ago' },
          { l: 'valid for', v: '2 years', ic: Ic.Clock, hint: 'from invoice' },
          { l: 'expires', v: '12 Jun 2026', ic: Ic.Shield, hint: 'in 2 months', flag: 'soon' },
        ].map(f => (
          <div key={f.l} className="sk-box green" style={{
            padding: 12, display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{ color: 'var(--green-deep)' }}><f.ic s={22} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-soft)', textTransform: 'uppercase' }}>{f.l}</div>
              <div style={{ fontFamily: 'var(--f-display)', fontSize: 22, fontWeight: 700, lineHeight: 1, color: 'var(--ink)' }}>{f.v}</div>
              <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: f.flag === 'soon' ? 'var(--amber)' : 'var(--ink-faint)', marginTop: 2 }}>
                {f.hint}
              </div>
            </div>
            <Ic.Edit s={16} c="var(--ink-faint)" />
          </div>
        ))}

        <div style={{ fontFamily: 'var(--f-hand)', fontSize: 13, color: 'var(--ink-faint)', marginTop: 6 }}>
          ALSO CAPTURED
        </div>

        {/* Small chips for the rest */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {[
            ['model', 'RT28K3083S8'],
            ['serial', 'RN8M5A1234'],
            ['dealer', 'Reliance Digital'],
            ['₹', '32,990'],
            ['helpline', '1800-425-8899'],
          ].map(([l, v]) => (
            <div key={l} className="sk-box" style={{
              padding: '5px 9px', fontFamily: 'var(--f-note)', fontSize: 11,
              display: 'flex', gap: 4, alignItems: 'center',
            }}>
              <span style={{ color: 'var(--ink-faint)' }}>{l}</span>
              <b style={{ fontFamily: 'var(--f-hand)', fontSize: 13 }}>{v}</b>
            </div>
          ))}
          <div className="sk-chip ghost" style={{ fontSize: 11 }}>+ add</div>
        </div>

        <button className="sk-btn primary" style={{ marginTop: 10 }}>looks right — save it</button>
      </div>
    </Phone>
  );
}

window.Review = { V1: ReviewV1, V2: ReviewV2, V3: ReviewV3 };
