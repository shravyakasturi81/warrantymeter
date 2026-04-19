// Scan / Camera flow — 3 variations

// V1: Full-camera view with document frame overlay + shutter
function ScanV1() {
  return (
    <Phone rot="r1">
      <div style={{
        flex: 1, background: '#1a1a1a',
        position: 'relative', display: 'flex', flexDirection: 'column',
        color: '#fff',
      }}>
        {/* Fake camera scene — warranty card */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, #2a2a2a 0%, #0c0c0c 100%)',
        }}>
          <div style={{
            position: 'absolute', top: '28%', left: '50%',
            transform: 'translate(-50%, 0) rotate(-2deg)',
            width: 230, height: 300, background: '#f5efd9',
            borderRadius: 4,
            boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
            padding: 14,
            fontFamily: 'var(--f-ui)', fontSize: 8, color: '#3a3a3a',
          }}>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 18, fontWeight: 700, color: '#3d9f6b' }}>
              SAMSUNG
            </div>
            <div style={{ fontSize: 7, letterSpacing: 1, color: '#888' }}>WARRANTY CERTIFICATE</div>
            <div style={{ height: 1, background: '#ddd', margin: '6px 0 8px' }} />
            {['Model: RT28K3083S8', 'Serial: RN8M5A1234', 'Date of purchase: 12/06/2024', 'Warranty: 2 years + 8 yr compressor', 'Dealer: Reliance Digital'].map((l, i) => (
              <div key={i} style={{ margin: '3px 0', display: 'flex', gap: 4 }}>
                <span style={{ width: 60, color: '#999' }}>{l.split(':')[0]}</span>
                <span style={{ fontWeight: 700 }}>{l.split(':')[1]}</span>
              </div>
            ))}
            <div style={{ marginTop: 12, height: 24, border: '1px dashed #bbb' }} />
            <div style={{ fontSize: 6, color: '#aaa', marginTop: 4 }}>dealer stamp & signature</div>
          </div>
        </div>

        {/* Corner brackets for scan frame */}
        {[
          { t: 18, l: 18, r: { borderTop: 3, borderLeft: 3 } },
          { t: 18, r: 18, r2: { borderTop: 3, borderRight: 3 } },
          { b: 140, l: 18, r: { borderBottom: 3, borderLeft: 3 } },
          { b: 140, r: 18, r2: { borderBottom: 3, borderRight: 3 } },
        ].map((p, i) => {
          const s = { position: 'absolute', width: 34, height: 34, borderColor: '#3d9f6b', borderStyle: 'solid', borderWidth: 0, ...(p.r || p.r2) };
          if (p.t != null) s.top = p.t;
          if (p.b != null) s.bottom = p.b;
          if (p.l != null) s.left = p.l;
          if (p.r != null && typeof p.r !== 'object') s.right = p.r;
          if (p.r2 != null) s.right = 18;
          return <div key={i} style={s} />;
        })}

        {/* Top bar */}
        <div style={{
          position: 'absolute', top: 12, left: 0, right: 0, padding: '0 16px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}><Ic.ChevLeft s={18} c="#fff" /></div>
          <div style={{
            padding: '5px 12px', borderRadius: 999,
            background: 'rgba(61,159,107,0.9)', fontFamily: 'var(--f-hand)',
            fontSize: 13, fontWeight: 700, color: '#fff',
            display: 'flex', gap: 6, alignItems: 'center',
          }}>
            <Ic.Sparkle s={14} c="#fff" /> card detected
          </div>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}><Ic.Flash s={16} c="#fff" /></div>
        </div>

        {/* Hint */}
        <div style={{
          position: 'absolute', bottom: 170, left: 18, right: 18, textAlign: 'center',
          fontFamily: 'var(--f-hand)', fontSize: 14, color: '#fff', opacity: 0.85,
        }}>
          hold steady — we'll snap it for you
        </div>

        {/* Bottom controls */}
        <div style={{
          position: 'absolute', bottom: 60, left: 0, right: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 30px',
        }}>
          <div style={{ textAlign: 'center', fontFamily: 'var(--f-hand)', fontSize: 12, color: '#ccc' }}>
            <div style={{
              width: 44, height: 44, borderRadius: 8,
              border: '1.5px solid rgba(255,255,255,0.4)', background: 'rgba(0,0,0,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 4,
            }}><Ic.Image s={20} c="#fff" /></div>
            gallery
          </div>
          <div style={{
            width: 74, height: 74, borderRadius: '50%',
            border: '4px solid #fff', background: 'transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ width: 58, height: 58, borderRadius: '50%', background: '#fff' }} />
          </div>
          <div style={{ textAlign: 'center', fontFamily: 'var(--f-hand)', fontSize: 12, color: '#ccc' }}>
            <div style={{
              width: 44, height: 44, borderRadius: 8,
              border: '1.5px solid rgba(255,255,255,0.4)', background: 'rgba(0,0,0,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 4,
            }}><Ic.Upload s={20} c="#fff" /></div>
            pdf
          </div>
        </div>
      </div>
    </Phone>
  );
}

// V2: Two-shot guided flow — step indicator + tips
function ScanV2() {
  return (
    <Phone rot="r2">
      <div style={{ padding: '14px 18px 8px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ color: 'var(--ink-soft)' }}><Ic.ChevLeft s={22} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-faint)' }}>SAMSUNG — FRIDGE</div>
          <div style={{ fontFamily: 'var(--f-display)', fontSize: 22, fontWeight: 700, lineHeight: 1 }}>scan the card</div>
        </div>
      </div>

      {/* Step dots */}
      <div style={{ padding: '4px 18px 10px', display: 'flex', gap: 6, alignItems: 'center' }}>
        <span className="sk-chip green" style={{ fontSize: 11 }}>1 · front</span>
        <div style={{ flex: 1, height: 1, borderTop: '1.5px dashed var(--ink-ghost)' }} />
        <span className="sk-chip" style={{ fontSize: 11 }}>2 · bill</span>
      </div>

      {/* Viewfinder */}
      <div style={{ flex: 1, padding: '0 18px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="sk-box dashed" style={{
          flex: 1, borderWidth: 2, borderColor: 'var(--green)', background: '#f5f1e3',
          position: 'relative', overflow: 'hidden', minHeight: 280,
        }}>
          {/* card preview */}
          <div style={{
            position: 'absolute', top: 20, left: 20, right: 20, bottom: 40,
            background: '#fffef5', borderRadius: 4,
            padding: 12, fontFamily: 'var(--f-ui)', fontSize: 8, color: '#4a4a4a',
            boxShadow: '0 6px 16px rgba(0,0,0,0.12)',
            transform: 'rotate(-1.5deg)',
          }}>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 18, fontWeight: 700, color: 'var(--green-deep)' }}>SAMSUNG</div>
            <div style={{ fontSize: 7, color: '#888', letterSpacing: 1 }}>WARRANTY CARD</div>
            <div style={{ height: 1, background: '#ddd', margin: '5px 0' }} />
            {['Model — RT28K3083S8', 'Serial — RN8M5A1234', 'Purchased — 12/06/2024', 'Valid for — 2 years'].map((l, i) => (
              <div key={i} style={{ margin: '2px 0' }}>{l}</div>
            ))}
          </div>

          {/* scan line */}
          <div style={{
            position: 'absolute', top: '45%', left: 14, right: 14,
            height: 2, background: 'var(--green)',
            boxShadow: '0 0 8px var(--green)',
          }} />

          <div style={{
            position: 'absolute', bottom: 10, left: 10, right: 10,
            fontFamily: 'var(--f-hand)', fontSize: 12, color: 'var(--green-deep)',
            textAlign: 'center',
          }}>
            ✓ reading text…
          </div>
        </div>

        <div className="sk-box soft" style={{ padding: 10, background: 'var(--paper-warm)' }}>
          <div style={{ fontFamily: 'var(--f-hand)', fontSize: 12, fontWeight: 700, marginBottom: 2 }}>
            📎 tip
          </div>
          <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-soft)' }}>
            include the dealer stamp & date — they prove warranty validity.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="sk-btn ghost" style={{ flex: 1, padding: '10px 14px', fontSize: 14 }}>
            skip
          </button>
          <button className="sk-btn primary" style={{ flex: 2, padding: '10px 14px', fontSize: 16 }}>
            <Ic.Camera s={18} c="#fff" w={2} /> capture
          </button>
        </div>
      </div>
    </Phone>
  );
}

// V3: Post-capture processing state with live extraction highlights
function ScanV3() {
  return (
    <Phone rot="r3">
      <div style={{ padding: '14px 18px 8px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ color: 'var(--ink-soft)' }}><Ic.ChevLeft s={22} /></div>
        <div style={{ flex: 1, fontFamily: 'var(--f-hand)', fontSize: 15, fontWeight: 700 }}>
          reading your card…
        </div>
        <div style={{ color: 'var(--green-deep)' }}><Ic.Sparkle s={20} /></div>
      </div>

      <div style={{ flex: 1, padding: '4px 18px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* Captured image with highlight boxes */}
        <div className="sk-box" style={{
          position: 'relative', padding: 0, overflow: 'hidden',
          aspectRatio: '3/4', borderColor: 'var(--green)', borderWidth: 2,
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: '#f5efd9',
            padding: 16, fontFamily: 'var(--f-ui)', fontSize: 9, color: '#3a3a3a',
          }}>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 22, fontWeight: 700, color: 'var(--green-deep)' }}>SAMSUNG</div>
            <div style={{ fontSize: 8, color: '#888', letterSpacing: 1.2, marginBottom: 6 }}>WARRANTY CERTIFICATE</div>
            <div style={{ height: 1, background: '#ccc', marginBottom: 8 }} />

            <div style={{ position: 'relative', display: 'inline-block', margin: '2px 0' }}>
              <span>Model: </span>
              <span style={{ background: 'rgba(61,159,107,0.25)', padding: '0 3px', fontWeight: 700 }}>RT28K3083S8</span>
            </div>
            <br />
            <div style={{ position: 'relative', display: 'inline-block', margin: '2px 0' }}>
              <span>Serial: </span>
              <span style={{ background: 'rgba(61,159,107,0.25)', padding: '0 3px', fontWeight: 700 }}>RN8M5A1234</span>
            </div>
            <br />
            <div style={{ position: 'relative', display: 'inline-block', margin: '2px 0' }}>
              <span>Date of purchase: </span>
              <span style={{ background: 'rgba(61,159,107,0.25)', padding: '0 3px', fontWeight: 700 }}>12/06/2024</span>
            </div>
            <br />
            <div style={{ position: 'relative', display: 'inline-block', margin: '2px 0' }}>
              <span>Warranty period: </span>
              <span style={{ background: 'rgba(61,159,107,0.25)', padding: '0 3px', fontWeight: 700 }}>2 years</span>
            </div>
            <br />
            <div style={{ margin: '4px 0' }}>Dealer: Reliance Digital, Mumbai</div>
            <div style={{ margin: '4px 0' }}>Helpline: 1800-425-8899</div>
          </div>
          <div style={{
            position: 'absolute', top: 10, right: 10,
            padding: '4px 8px', borderRadius: 999,
            background: 'var(--green-deep)', color: '#fff',
            fontFamily: 'var(--f-hand)', fontSize: 11, fontWeight: 700,
          }}>4 fields found</div>
        </div>

        <div style={{ fontFamily: 'var(--f-hand)', fontSize: 13, color: 'var(--ink-soft)', textAlign: 'center' }}>
          extracting details — takes ~2 sec
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {[
            { l: 'Model number', v: 'RT28K3083S8', done: true },
            { l: 'Date of purchase', v: '12 Jun 2024', done: true },
            { l: 'Warranty length', v: '2 years', done: true },
            { l: 'Dealer', v: '…reading', done: false },
          ].map(f => (
            <div key={f.l} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 2px' }}>
              {f.done ? (
                <div style={{
                  width: 18, height: 18, borderRadius: '50%', background: 'var(--green)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}><Ic.Check s={13} c="#fff" w={2.5} /></div>
              ) : (
                <div style={{
                  width: 18, height: 18, borderRadius: '50%',
                  border: '2px dashed var(--ink-ghost)',
                }} />
              )}
              <span style={{ fontFamily: 'var(--f-note)', fontSize: 12, color: 'var(--ink-soft)', width: 110 }}>{f.l}</span>
              <span style={{
                fontFamily: 'var(--f-hand)', fontSize: 13, fontWeight: 700,
                color: f.done ? 'var(--ink)' : 'var(--ink-faint)',
              }}>{f.v}</span>
            </div>
          ))}
        </div>
      </div>
    </Phone>
  );
}

window.Scan = { V1: ScanV1, V2: ScanV2, V3: ScanV3 };
