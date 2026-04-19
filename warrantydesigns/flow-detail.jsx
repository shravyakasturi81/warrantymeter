// Warranty detail view — 3 variations

function DetailV1() {
  return (
    <Phone rot="r1">
      <div style={{ padding: '14px 18px 6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ color: 'var(--ink-soft)' }}><Ic.ChevLeft s={22} /></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Ic.Share s={18} c="var(--ink-soft)" />
          <Ic.Edit s={18} c="var(--ink-soft)" />
          <Ic.Trash s={18} c="var(--ink-soft)" />
        </div>
      </div>

      <div className="phone-scroll" style={{ padding: '4px 18px 14px' }}>
        {/* Hero */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <div style={{ color: 'var(--green-deep)' }}><Ic.Fridge s={54} w={1.6} /></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--f-hand)', fontSize: 13, color: 'var(--ink-faint)' }}>SAMSUNG</div>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 28, fontWeight: 700, lineHeight: 1 }}>253L fridge</div>
            <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-soft)', marginTop: 2 }}>
              RT28K3083S8
            </div>
          </div>
        </div>

        {/* Expiry hero */}
        <div className="sk-box green" style={{ padding: 14, marginBottom: 14, textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--green-deep)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
            warranty active
          </div>
          <div style={{ fontFamily: 'var(--f-display)', fontSize: 34, fontWeight: 700, lineHeight: 1, color: 'var(--ink)', margin: '2px 0 4px' }}>
            2 months left
          </div>
          <div style={{ fontFamily: 'var(--f-hand)', fontSize: 13, color: 'var(--ink-soft)' }}>
            expires on 12 Jun 2026
          </div>
          {/* progress bar */}
          <div style={{
            height: 8, background: 'var(--paper)', borderRadius: 4,
            border: '1px solid var(--green)', margin: '10px 0 2px', overflow: 'hidden', position: 'relative',
          }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '92%', background: 'var(--green)' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--f-note)', fontSize: 10, color: 'var(--ink-faint)', marginTop: 4 }}>
            <span>Jun '24</span>
            <span>today</span>
            <span>Jun '26</span>
          </div>
        </div>

        {/* Card photo */}
        <div className="sk-label" style={{ marginBottom: 6 }}>THE CARD</div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
          <div className="sk-photo" style={{ flex: 1, aspectRatio: '3/4' }} />
          <div className="sk-photo" style={{ flex: 1, aspectRatio: '3/4' }} />
          <div className="sk-box dashed" style={{
            flex: 1, aspectRatio: '3/4',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--ink-soft)',
          }}><Ic.Plus s={22} /></div>
        </div>

        {/* Details */}
        <div className="sk-label" style={{ marginBottom: 6 }}>DETAILS</div>
        <div className="sk-box" style={{ padding: '2px 12px' }}>
          {[
            ['bought', '12 Jun 2024'],
            ['serial', 'RN8M5A1234'],
            ['dealer', 'Reliance Digital, Mumbai'],
            ['price', '₹ 32,990'],
            ['helpline', '1800-425-8899'],
          ].map(([l, v], i, arr) => (
            <div key={l} style={{
              padding: '10px 0',
              borderBottom: i === arr.length - 1 ? 'none' : '1px dashed var(--rule-soft)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-faint)', textTransform: 'uppercase' }}>{l}</span>
              <span style={{ fontFamily: 'var(--f-hand)', fontSize: 14, fontWeight: 700 }}>{v}</span>
            </div>
          ))}
        </div>

        <button className="sk-btn" style={{ marginTop: 14 }}>
          <Ic.Phone s={18} /> call support
        </button>
      </div>
    </Phone>
  );
}

function DetailV2() {
  // Full-bleed card photo hero + overlay
  return (
    <Phone rot="r2">
      {/* Photo hero section */}
      <div style={{
        height: 260, position: 'relative', overflow: 'hidden',
        background: '#f5efd9',
        padding: 18, fontFamily: 'var(--f-ui)', fontSize: 9, color: '#3a3a3a',
      }}>
        <div style={{ fontFamily: 'var(--f-display)', fontSize: 26, fontWeight: 700, color: 'var(--green-deep)' }}>SAMSUNG</div>
        <div style={{ fontSize: 8, color: '#888', letterSpacing: 1.2 }}>WARRANTY CERTIFICATE</div>
        <div style={{ height: 1, background: '#ccc', margin: '6px 0 8px' }} />
        {['Model RT28K3083S8', 'Serial RN8M5A1234', 'Purchase date 12/06/2024', 'Warranty period 2 years'].map(l => (
          <div key={l} style={{ margin: '2px 0' }}>{l}</div>
        ))}

        {/* Controls */}
        <div style={{
          position: 'absolute', top: 12, left: 12, right: 12,
          display: 'flex', justifyContent: 'space-between',
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          }}><Ic.ChevLeft s={16} /></div>
          <div style={{
            padding: '4px 10px', borderRadius: 999,
            background: 'rgba(0,0,0,0.65)', color: '#fff',
            fontFamily: 'var(--f-hand)', fontSize: 11, fontWeight: 700,
            display: 'flex', alignItems: 'center', gap: 4,
          }}><Ic.Image s={11} c="#fff" /> 1 / 2</div>
        </div>

        {/* Fade */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 40,
          background: 'linear-gradient(to bottom, transparent, var(--paper))',
        }} />
      </div>

      <div className="phone-scroll" style={{ padding: '6px 18px 14px', marginTop: -10 }}>
        <div style={{ fontFamily: 'var(--f-hand)', fontSize: 14, color: 'var(--ink-faint)' }}>Samsung · Fridge</div>
        <div style={{ fontFamily: 'var(--f-display)', fontSize: 30, fontWeight: 700, lineHeight: 1, marginTop: 2 }}>
          253L double-door
        </div>

        {/* Quick facts row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, margin: '14px 0' }}>
          {[
            { l: 'bought', v: "Jun '24" },
            { l: 'covers', v: '2 yr' },
            { l: 'expiry', v: "Jun '26" },
          ].map(x => (
            <div key={x.l} className="sk-box" style={{ padding: 8, textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--f-note)', fontSize: 10, color: 'var(--ink-faint)', textTransform: 'uppercase' }}>{x.l}</div>
              <div style={{ fontFamily: 'var(--f-hand)', fontSize: 16, fontWeight: 700, lineHeight: 1, marginTop: 2 }}>{x.v}</div>
            </div>
          ))}
        </div>

        <div className="sk-box" style={{ padding: '10px 12px', display: 'flex', gap: 10, alignItems: 'center', background: '#faf0dc', borderColor: 'var(--amber)' }}>
          <Ic.Bell s={18} c="var(--amber)" />
          <div style={{ flex: 1, fontFamily: 'var(--f-note)', fontSize: 12, color: 'var(--ink-soft)' }}>
            remind me <b style={{ fontFamily: 'var(--f-hand)', fontWeight: 700 }}>1 month</b> before expiry
          </div>
          <div style={{
            width: 32, height: 18, borderRadius: 9,
            background: 'var(--green)', border: '1.5px solid var(--green-deep)',
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute', right: 1, top: 1,
              width: 14, height: 14, borderRadius: '50%', background: '#fff',
            }} />
          </div>
        </div>

        <div style={{ fontFamily: 'var(--f-hand)', fontSize: 13, color: 'var(--ink-faint)', margin: '14px 0 6px' }}>
          everything else
        </div>
        <div className="sk-box" style={{ padding: '2px 12px' }}>
          {[['serial', 'RN8M5A1234'], ['dealer', 'Reliance Digital'], ['price', '₹ 32,990'], ['helpline', '1800-425-8899']].map(([l, v], i, a) => (
            <div key={l} style={{
              padding: '9px 0',
              borderBottom: i === a.length - 1 ? 'none' : '1px dashed var(--rule-soft)',
              display: 'flex', justifyContent: 'space-between',
              fontFamily: 'var(--f-ui)', fontSize: 12,
            }}>
              <span style={{ color: 'var(--ink-faint)' }}>{l}</span>
              <b style={{ fontFamily: 'var(--f-hand)', fontSize: 14, fontWeight: 700 }}>{v}</b>
            </div>
          ))}
        </div>
      </div>
    </Phone>
  );
}

function DetailV3() {
  // Narrative / receipt style
  return (
    <Phone rot="r3">
      <div style={{ padding: '14px 18px 4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ color: 'var(--ink-soft)' }}><Ic.ChevLeft s={22} /></div>
        <span className="sk-chip green" style={{ fontSize: 10 }}>active</span>
      </div>

      <div className="phone-scroll" style={{ padding: '10px 22px 14px' }}>
        {/* Receipt-style paper */}
        <div style={{
          background: 'var(--paper)',
          border: '1.5px solid var(--rule)',
          borderRadius: 4,
          padding: '20px 18px',
          boxShadow: '0 2px 0 rgba(0,0,0,0.04)',
          position: 'relative',
        }}>
          {/* tear top */}
          <div style={{
            position: 'absolute', top: -1, left: 0, right: 0, height: 6,
            background: `repeating-linear-gradient(45deg, transparent 0 6px, var(--paper) 6px 12px)`,
          }} />

          <div style={{ textAlign: 'center', marginBottom: 12 }}>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 30, fontWeight: 700, color: 'var(--green-deep)', lineHeight: 1 }}>
              Samsung
            </div>
            <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-faint)', letterSpacing: 1, textTransform: 'uppercase' }}>
              253L fridge · RT28K3083S8
            </div>
          </div>

          <div style={{ borderTop: '1.5px dashed var(--rule)', margin: '10px -4px' }} />

          <div style={{ textAlign: 'center', margin: '10px 0' }}>
            <div style={{ fontFamily: 'var(--f-hand)', fontSize: 14, color: 'var(--ink-soft)' }}>valid for</div>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 44, fontWeight: 700, lineHeight: 1, color: 'var(--ink)' }}>
              2 years
            </div>
            <div style={{ fontFamily: 'var(--f-hand)', fontSize: 14, color: 'var(--ink-soft)' }}>
              from 12 Jun <b style={{ color: 'var(--ink)' }}>2024</b>
            </div>
            <div style={{ fontFamily: 'var(--f-hand)', fontSize: 14, color: 'var(--ink-soft)', marginTop: 4 }}>
              to 12 Jun <b style={{ color: 'var(--green-deep)' }}>2026</b>
            </div>
          </div>

          <div style={{ borderTop: '1.5px dashed var(--rule)', margin: '10px -4px' }} />

          {/* Details table */}
          <div style={{ fontFamily: 'var(--f-ui)', fontSize: 12 }}>
            {[
              ['serial no.', 'RN8M5A1234'],
              ['purchased at', 'Reliance Digital'],
              ['invoice amt.', '₹ 32,990'],
              ['helpline', '1800-425-8899'],
            ].map(([l, v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0' }}>
                <span style={{ color: 'var(--ink-faint)' }}>{l}</span>
                <b style={{ fontFamily: 'var(--f-hand)', fontSize: 13 }}>{v}</b>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1.5px dashed var(--rule)', margin: '12px -4px 10px' }} />

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--f-note)', fontSize: 10, color: 'var(--ink-faint)', letterSpacing: 0.5 }}>
              SAVED FROM PHOTO · 14 APR 2026
            </div>
            {/* "barcode" */}
            <div style={{
              marginTop: 8,
              height: 22,
              background: 'repeating-linear-gradient(90deg, var(--ink) 0 2px, transparent 2px 4px, var(--ink) 4px 5px, transparent 5px 8px)',
            }} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
          <button className="sk-btn" style={{ flex: 1, padding: '10px', fontSize: 13 }}>
            <Ic.Image s={16} /> card
          </button>
          <button className="sk-btn" style={{ flex: 1, padding: '10px', fontSize: 13 }}>
            <Ic.Phone s={16} /> call
          </button>
          <button className="sk-btn primary" style={{ flex: 1, padding: '10px', fontSize: 13 }}>
            <Ic.Share s={16} c="#fff" /> share
          </button>
        </div>
      </div>
    </Phone>
  );
}

window.Detail = { V1: DetailV1, V2: DetailV2, V3: DetailV3 };
