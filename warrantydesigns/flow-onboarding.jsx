// Onboarding flow — 3 variations

// V1: Single hero illustration with stacked sheets
function OnboardingV1() {
  return (
    <Phone rot="r1">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 24px', gap: 18 }}>
        <AppMark size={22} />

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 20 }}>
          {/* Stacked card illustration */}
          <div style={{ position: 'relative', height: 200, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div className="sk-box" style={{ position: 'absolute', width: 180, height: 120, transform: 'rotate(-8deg) translate(-30px, 10px)', background: 'var(--paper-warm)', padding: 10 }}>
              <div className="sk-line" style={{ width: '60%', marginBottom: 6 }} />
              <div className="sk-line sm" style={{ width: '80%', marginBottom: 4 }} />
              <div className="sk-line sm" style={{ width: '40%' }} />
            </div>
            <div className="sk-box green" style={{ position: 'absolute', width: 180, height: 120, transform: 'rotate(3deg) translate(20px, -10px)', padding: 10 }}>
              <div style={{ color: 'var(--green-deep)', marginBottom: 6 }}>
                <Ic.Shield s={22} />
              </div>
              <div className="sk-line dark" style={{ width: '70%', marginBottom: 4 }} />
              <div className="sk-line sm" style={{ width: '50%' }} />
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 38, fontWeight: 700, lineHeight: 1, color: 'var(--ink)' }}>
              never lose a<br/>warranty again.
            </div>
            <div style={{ fontFamily: 'var(--f-note)', fontSize: 14, color: 'var(--ink-soft)', marginTop: 10, lineHeight: 1.5 }}>
              Snap, save, and we'll remind you before it expires.
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button className="sk-btn primary">Get started</button>
          <button className="sk-btn ghost">I already have an account</button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
          <div style={{ width: 20, height: 4, background: 'var(--green)', borderRadius: 2 }} />
          <div style={{ width: 6, height: 4, background: 'var(--rule)', borderRadius: 2 }} />
          <div style={{ width: 6, height: 4, background: 'var(--rule)', borderRadius: 2 }} />
        </div>
      </div>
    </Phone>
  );
}

// V2: 3-step carousel with numbered steps
function OnboardingV2() {
  return (
    <Phone rot="r2">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 22px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <AppMark size={20} />
          <span style={{ fontFamily: 'var(--f-hand)', fontSize: 14, color: 'var(--ink-faint)' }}>skip</span>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 20 }}>
          <div style={{ fontFamily: 'var(--f-display)', fontSize: 28, color: 'var(--ink)', textAlign: 'center' }}>
            here's how it works
          </div>

          {[
            { n: 1, t: 'Pick the appliance', d: 'Fridge, AC, sofa… we got you.', I: Ic.Grid },
            { n: 2, t: 'Scan the warranty', d: 'Point your camera, we read it.', I: Ic.Camera },
            { n: 3, t: 'We track expiry', d: 'A gentle nudge before it runs out.', I: Ic.Bell },
          ].map(s => (
            <div key={s.n} className="sk-box" style={{
              padding: 12, display: 'flex', gap: 12, alignItems: 'center',
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                border: '2px solid var(--green)',
                background: 'var(--green-paper)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--f-display)', fontSize: 22, fontWeight: 700,
                color: 'var(--green-deep)',
                flexShrink: 0,
              }}>{s.n}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--f-hand)', fontSize: 15, fontWeight: 700 }}>{s.t}</div>
                <div style={{ fontFamily: 'var(--f-note)', fontSize: 12, color: 'var(--ink-soft)', marginTop: 2 }}>{s.d}</div>
              </div>
              <div style={{ color: 'var(--ink-faint)' }}><s.I s={22} /></div>
            </div>
          ))}
        </div>

        <button className="sk-btn primary">Let's start →</button>
      </div>
    </Phone>
  );
}

// V3: Permission-style direct ask + first scan CTA
function OnboardingV3() {
  return (
    <Phone rot="r3">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '22px 22px' }}>
        <AppMark size={20} />

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18 }}>
          <div style={{ fontFamily: 'var(--f-display)', fontSize: 42, color: 'var(--ink)', lineHeight: 0.95 }}>
            the pile of<br/>
            <span style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute', inset: '-4px -6px', background: 'var(--green-soft)',
                transform: 'rotate(-1deg)', zIndex: -1, borderRadius: 4,
              }} />
              warranty cards
            </span><br/>
            ends here.
          </div>

          <div className="sk-box dashed" style={{ padding: 14, display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ color: 'var(--green-deep)' }}><Ic.Camera s={26} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--f-hand)', fontSize: 14, fontWeight: 700 }}>Camera access</div>
              <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-soft)' }}>
                to scan your first card
              </div>
            </div>
            <span className="sk-chip green" style={{ fontSize: 11 }}>allow</span>
          </div>

          <div className="sk-box dashed" style={{ padding: 14, display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ color: 'var(--green-deep)' }}><Ic.Bell s={26} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--f-hand)', fontSize: 14, fontWeight: 700 }}>Notifications</div>
              <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-soft)' }}>
                reminders before expiry
              </div>
            </div>
            <span className="sk-chip" style={{ fontSize: 11 }}>skip</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button className="sk-btn primary">
            <Ic.Camera s={20} c="#fff" w={2} /> Scan my first card
          </button>
          <div style={{ textAlign: 'center', fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-faint)' }}>
            no account needed — saved on your device
          </div>
        </div>
      </div>
    </Phone>
  );
}

window.Onboarding = { V1: OnboardingV1, V2: OnboardingV2, V3: OnboardingV3 };
