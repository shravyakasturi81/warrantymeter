// Shared phone shell + primitives used across all flows.

function Phone({ children, rot = 'r1', note }) {
  return (
    <div className={`phone-wrap ${rot}`}>
      <div className="phone-screen">
        <div className="phone-status">
          <span>9:41</span>
          <span>•••</span>
        </div>
        <div className="phone-body">
          {children}
        </div>
        <div className="phone-home" />
      </div>
      {note && <div className="v-note" style={{ marginTop: 14 }}>{note}</div>}
    </div>
  );
}

// A section title label inside the phone
function PhoneTitle({ big, small, right }) {
  return (
    <div style={{ padding: '14px 20px 8px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10 }}>
      <div>
        {small && <div className="sk-label">{small}</div>}
        <div style={{ fontFamily: 'var(--f-display)', fontSize: 32, fontWeight: 700, lineHeight: 1, color: 'var(--ink)' }}>{big}</div>
      </div>
      {right}
    </div>
  );
}

// App logo — a wordmark in script
function AppMark({ size = 22 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{
        width: size, height: size, borderRadius: 6,
        background: 'var(--green)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transform: 'rotate(-4deg)',
        color: '#fff',
      }}>
        <Ic.Shield s={size * 0.7} w={2.2} />
      </div>
      <span style={{
        fontFamily: 'var(--f-display)', fontWeight: 700,
        fontSize: size * 0.95, color: 'var(--ink)',
        letterSpacing: -0.3,
      }}>warranty</span>
    </div>
  );
}

// Standard tab bar at the phone's bottom.
function TabBar({ active = 'home' }) {
  const items = [
    { key: 'home', label: 'Home', icon: Ic.Home },
    { key: 'list', label: 'All', icon: Ic.Grid },
    { key: 'scan', label: '', icon: null },
    { key: 'alerts', label: 'Alerts', icon: Ic.Bell },
    { key: 'me', label: 'Me', icon: Ic.User },
  ];
  return (
    <div className="sk-tabbar">
      {items.map(it => {
        if (it.key === 'scan') {
          return (
            <div key="scan" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'var(--green)',
                border: '2px solid var(--green-deep)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', marginTop: -18,
                boxShadow: '0 4px 12px rgba(61,159,107,0.4)',
              }}>
                <Ic.Camera s={24} c="#fff" w={2.2} />
              </div>
            </div>
          );
        }
        const I = it.icon;
        const on = it.key === active;
        return (
          <div key={it.key} className={`t ${on ? 'active' : ''}`}>
            <I c={on ? 'var(--green-deep)' : 'var(--ink-faint)'} s={22} />
            <span>{it.label}</span>
          </div>
        );
      })}
    </div>
  );
}

// A simple row showing an appliance card with icon + label + count
function ApplianceCard({ icon: I, name, count, accent, large, tall }) {
  const h = tall ? 168 : large ? 140 : 110;
  return (
    <div className={`sk-box ${accent ? 'green' : ''}`} style={{
      padding: 14, height: h,
      display: 'flex', flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ color: accent ? 'var(--green-deep)' : 'var(--ink)' }}>
          <I s={large ? 42 : 34} w={1.7} />
        </div>
        {count > 0 && (
          <span className={`sk-chip ${accent ? 'green' : ''}`} style={{ fontSize: 11, padding: '2px 7px' }}>
            {count}
          </span>
        )}
      </div>
      <div style={{
        fontFamily: 'var(--f-hand)',
        fontSize: large ? 17 : 15,
        fontWeight: 700,
        color: 'var(--ink)',
        lineHeight: 1.1,
      }}>{name}</div>
    </div>
  );
}

// Brand row cell
function BrandCell({ name, monogram, saved, dashed }) {
  return (
    <div className={`sk-box ${dashed ? 'dashed' : ''}`} style={{
      padding: 12, height: 96,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 6, textAlign: 'center',
      background: dashed ? 'transparent' : 'var(--paper)',
    }}>
      {dashed ? (
        <>
          <div style={{ color: 'var(--ink-soft)' }}><Ic.Plus s={22} w={2} /></div>
          <div style={{ fontFamily: 'var(--f-hand)', fontSize: 13, color: 'var(--ink-soft)' }}>
            Add brand
          </div>
        </>
      ) : (
        <>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: 'var(--paper-warm)',
            border: '1.2px solid var(--rule)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--f-ui)', fontWeight: 800, fontSize: 15,
            color: 'var(--ink-soft)',
          }}>{monogram}</div>
          <div style={{ fontFamily: 'var(--f-hand)', fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>{name}</div>
          {saved != null && (
            <div style={{ fontFamily: 'var(--f-note)', fontSize: 10, color: 'var(--ink-faint)' }}>
              {saved} saved
            </div>
          )}
        </>
      )}
    </div>
  );
}

// A "warranty item" list row
function WarrantyRow({ brand, name, bought, expiry, status, compact }) {
  const statusMap = {
    active: { chip: 'green', label: 'Active' },
    soon:   { chip: 'amber', label: 'Expiring' },
    expired:{ chip: 'red',   label: 'Expired' },
  };
  const s = statusMap[status] || statusMap.active;
  return (
    <div className="sk-box" style={{
      padding: 12, display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8,
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 8,
        background: 'var(--paper-warm)', border: '1.2px solid var(--rule)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--f-ui)', fontWeight: 800, fontSize: 14,
        color: 'var(--ink-soft)',
      }}>{brand.slice(0, 2).toUpperCase()}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--f-hand)', fontSize: 15, fontWeight: 700, lineHeight: 1.1, color: 'var(--ink)' }}>
          {name}
        </div>
        <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-faint)', marginTop: 3 }}>
          {brand} • bought {bought}
        </div>
        {!compact && (
          <div style={{ fontFamily: 'var(--f-note)', fontSize: 11, color: 'var(--ink-soft)', marginTop: 2 }}>
            expires {expiry}
          </div>
        )}
      </div>
      <span className={`sk-chip ${s.chip}`} style={{ fontSize: 10 }}>{s.label}</span>
    </div>
  );
}

Object.assign(window, { Phone, PhoneTitle, AppMark, TabBar, ApplianceCard, BrandCell, WarrantyRow });
