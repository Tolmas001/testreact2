// ── Inline SVG Icons ──────────────────────────────────────────────────────────
export const IconCart = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
);
export const IconKey = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
    </svg>
);
export const IconUser = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
);
export const IconBuilding = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
);
export const IconWarehouse = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
        <path d="M2 7l10-5 10 5"/>
    </svg>
);
export const IconWallet = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
        <circle cx="18" cy="14" r="1"/>
    </svg>
);
export const IconTag = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
        <line x1="7" y1="7" x2="7.01" y2="7"/>
    </svg>
);
export const IconBox = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
);
export const IconMessage = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
);
export const IconCheck = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
);
export const IconSearch = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
);
export const IconLogout = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
        <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
);

// ── Spinner ──────────────────────────────────────────────────────────────────
export const Spinner = () => (
    <div style={{ display: "flex", justifyContent: "center", padding: "32px 0" }}>
        <div style={{
            width: 32, height: 32, border: "3px solid #e2e8f0",
            borderTopColor: "#6366f1", borderRadius: "50%",
            animation: "spin 0.7s linear infinite"
        }} />
    </div>
);

// ── Badge ────────────────────────────────────────────────────────────────────
export const Badge = ({ children, color = "#6366f1" }) => (
    <span style={{
        background: color + "20", color, fontSize: 11, fontWeight: 600,
        padding: "3px 10px", borderRadius: 20, whiteSpace: "nowrap",
        border: `1px solid ${color}30`
    }}>{children}</span>
);

// ── Input ────────────────────────────────────────────────────────────────────
export const Input = ({ label, ...props }) => (
    <div style={{ marginBottom: 14 }}>
        {label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#64748b", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</label>}
        <input 
            id={props.id}
            style={{
            width: "100%", padding: "12px 14px", border: "1.5px solid #e2e8f0",
            borderRadius: 12, fontSize: 15, outline: "none", background: "#fff",
            transition: "border-color 0.2s, box-shadow 0.2s", boxSizing: "border-box",
            fontFamily: "inherit", color: "#1e293b"
        }}
            onFocus={e => { e.target.style.borderColor = "#6366f1"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.12)"; }}
            onBlur={e => { e.target.style.borderColor = "#e2e8f0"; e.target.style.boxShadow = "none"; }}
            {...props}
        />
    </div>
);

// ── Select ───────────────────────────────────────────────────────────────────
export const Select = ({ label, options = [], value, onChange, placeholder }) => (
    <div style={{ marginBottom: 14 }}>
        {label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#64748b", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</label>}
        <select
            id={props.id}
            value={value ?? ""}
            onChange={e => onChange(e.target.value || null)}
            style={{
                width: "100%", padding: "12px 14px", border: "1.5px solid #e2e8f0",
                borderRadius: 12, fontSize: 15, outline: "none", background: "#fff",
                appearance: "none",
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center",
                cursor: "pointer", boxSizing: "border-box", fontFamily: "inherit",
                color: value ? "#1e293b" : "#94a3b8",
                transition: "border-color 0.2s, box-shadow 0.2s"
            }}
            onFocus={e => { e.target.style.borderColor = "#6366f1"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.12)"; }}
            onBlur={e => { e.target.style.borderColor = "#e2e8f0"; e.target.style.boxShadow = "none"; }}
        >
            <option value="">{placeholder || "Выберите..."}</option>
            {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
    </div>
);

// ── Button ───────────────────────────────────────────────────────────────────
export const Btn = ({ children, onClick, variant = "primary", disabled, style: sx = {} }) => {
    const base = {
        padding: "14px 20px", borderRadius: 14, border: "none", fontWeight: 700,
        fontSize: 15, cursor: disabled ? "not-allowed" : "pointer", width: "100%",
        transition: "all 0.15s", fontFamily: "inherit", opacity: disabled ? 0.6 : 1,
        letterSpacing: "0.01em", ...sx
    };
    const styles = {
        primary:   { background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", boxShadow: "0 4px 14px rgba(99,102,241,0.35)" },
        secondary: { background: "linear-gradient(135deg,#0ea5e9,#06b6d4)", color: "#fff", boxShadow: "0 4px 14px rgba(6,182,212,0.35)" },
        ghost:     { background: "#f1f5f9", color: "#475569", boxShadow: "none" },
        danger:    { background: "#fee2e2", color: "#ef4444", boxShadow: "none" },
    };
    return (
        <button
            style={{ ...base, ...styles[variant] }}
            onClick={onClick}
            disabled={disabled}
            onMouseDown={e => { if (!disabled) e.currentTarget.style.transform = "scale(0.97)"; }}
            onMouseUp={e => { e.currentTarget.style.transform = "scale(1)"; }}
            onTouchStart={e => { if (!disabled) e.currentTarget.style.transform = "scale(0.97)"; }}
            onTouchEnd={e => { e.currentTarget.style.transform = "scale(1)"; }}
        >
            {children}
        </button>
    );
};

// ── Card ─────────────────────────────────────────────────────────────────────
export const Card = ({ children, style: sx = {}, animate = false }) => (
    <div style={{
        background: "#fff", borderRadius: 18, padding: 16,
        boxShadow: "0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)",
        marginBottom: 12,
        animation: animate ? "fadeInUp 0.3s ease both" : undefined,
        ...sx
    }}>
        {children}
    </div>
);

// ── Section Title ─────────────────────────────────────────────────────────────
export const SectionTitle = ({ icon, children }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <span style={{ color: "#6366f1", display: "flex", alignItems: "center" }}>{icon}</span>
        <span style={{ fontWeight: 700, fontSize: 15, color: "#1e293b" }}>{children}</span>
    </div>
);

// ── Step Badge ────────────────────────────────────────────────────────────────
export const StepBadge = ({ n, label, active }) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, flex: 1 }}>
        <div style={{
            width: 28, height: 28, borderRadius: "50%",
            background: active ? "#6366f1" : "#e2e8f0",
            color: active ? "#fff" : "#94a3b8",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 700, fontSize: 12,
            transition: "all 0.2s"
        }}>{n}</div>
        <span style={{ fontSize: 9, color: active ? "#6366f1" : "#94a3b8", fontWeight: 600, textAlign: "center", lineHeight: 1.2 }}>{label}</span>
    </div>
);
