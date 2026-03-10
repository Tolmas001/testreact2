import { useState, useEffect } from "react";
import { api } from "../utils/api";
import { fmt } from "../utils/formatters";
import { Spinner, Input, Card, Btn } from "./ui";

// ── Nomenclature Picker (Bottom Sheet) ────────────────────────────────────────
export const NomenclaturePicker = ({ token, priceTypeId, onClose, onAdd }) => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [qty, setQty] = useState({});

    useEffect(() => {
        api("/nomenclature/", token)
            .then(d => { 
                const list = Array.isArray(d) ? d : (Array.isArray(d?.result) ? d.result : []);
                setItems(list); 
                setLoading(false); 
            })
            .catch(() => setLoading(false));
            
        const handleEsc = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [token, onClose]);

    const filtered = items.filter(i =>
        i.name?.toLowerCase().includes(search.toLowerCase()) ||
        i.article?.toLowerCase().includes(search.toLowerCase()) ||
        i.barcode?.toLowerCase().includes(search.toLowerCase())
    );

    const handleAdd = () => {
        const selected = Object.entries(qty)
            .filter(([, q]) => q > 0)
            .map(([id, q]) => {
                const item = items.find(i => String(i.id) === String(id));
                return {
                    nomenclature: String(item.id),
                    nomenclature_name: item.name,
                    quantity: q,
                    price: item.price ?? 0,
                    unit: item.unit_id ?? item.unit ?? null,
                    price_type: priceTypeId ? Number(priceTypeId) : null
                };
            });
        onAdd(selected);
        onClose();
    };

    const totalSelected = Object.values(qty).filter(q => q > 0).length;
    const totalItems = Object.entries(qty).filter(([, q]) => q > 0).reduce((s, [, q]) => s + q, 0);

    return (
        <div
            onClick={e => e.target === e.currentTarget && onClose()}
            style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.6)", zIndex: 100, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", backdropFilter: "blur(4px)" }}
        >
            <div style={{
                background: "#f8fafc", borderRadius: "22px 22px 0 0",
                width: "100%", maxWidth: 480,
                maxHeight: "92vh", display: "flex", flexDirection: "column",
                animation: "slideUp 0.3s cubic-bezier(0.32,0.72,0,1) both",
                boxShadow: "0 -10px 40px rgba(0,0,0,0.2)"
            }}>
                {/* Handle bar */}
                <div style={{ display: "flex", justifyContent: "center", padding: "10px 0 0" }}>
                    <div style={{ width: 36, height: 4, borderRadius: 2, background: "#cbd5e1" }} />
                </div>

                {/* Header */}
                <div style={{ padding: "12px 16px 0", background: "#fff", borderRadius: "22px 22px 0 0" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                        <div>
                            <span style={{ fontWeight: 700, fontSize: 17, color: "#1e293b" }}>Выбор товаров</span>
                            {totalSelected > 0 && (
                                <span style={{ marginLeft: 8, background: "#6366f1", color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 20 }}>
                                    {totalItems} шт.
                                </span>
                            )}
                        </div>
                        <button
                            onClick={onClose}
                            style={{ background: "#f1f5f9", border: "none", borderRadius: 20, width: 34, height: 34, cursor: "pointer", fontSize: 16, color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center" }}
                        >✕</button>
                    </div>
                    <Input
                        id="nomenclature-search"
                        placeholder="🔍 Поиск по названию, артикулу..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                {/* Items list */}
                <div style={{ flex: 1, overflowY: "auto", padding: "8px 16px 8px" }}>
                    {loading ? <Spinner /> : filtered.length === 0 ? (
                        <div style={{ textAlign: "center", padding: "48px 0", color: "#94a3b8" }}>
                            <div style={{ fontSize: 32, marginBottom: 8 }}>📦</div>
                            <p style={{ margin: 0, fontWeight: 500 }}>Товары не найдены</p>
                        </div>
                    ) : filtered.map(item => {
                        const q = qty[item.id] ?? 0;
                        return (
                            <div
                                key={item.id}
                                style={{
                                    background: q > 0 ? "#faf5ff" : "#fff",
                                    borderRadius: 14, padding: "12px 14px",
                                    marginBottom: 8,
                                    border: q > 0 ? "1.5px solid #8b5cf6" : "1.5px solid #f1f5f9",
                                    display: "flex", justifyContent: "space-between", alignItems: "center",
                                    transition: "all 0.15s"
                                }}
                            >
                                <div style={{ flex: 1, marginRight: 12, minWidth: 0 }}>
                                    <div style={{ fontWeight: 600, fontSize: 14, color: "#1e293b", marginBottom: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</div>
                                    {item.article && <div style={{ fontSize: 11, color: "#94a3b8" }}>Арт: {item.article}</div>}
                                    <div style={{ fontWeight: 700, color: "#6366f1", fontSize: 14, marginTop: 3 }}>{fmt(item.price ?? 0)}</div>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                                    <button
                                        onClick={() => setQty(p => ({ ...p, [item.id]: Math.max(0, (p[item.id] ?? 0) - 1) }))}
                                        style={{ width: 34, height: 34, borderRadius: 10, border: "1.5px solid #e2e8f0", background: "#fff", cursor: "pointer", fontSize: 20, fontWeight: 700, color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center" }}
                                    >−</button>
                                    <span style={{ minWidth: 24, textAlign: "center", fontWeight: 800, fontSize: 16, color: q > 0 ? "#6366f1" : "#1e293b" }}>{q}</span>
                                    <button
                                        onClick={() => setQty(p => ({ ...p, [item.id]: (p[item.id] ?? 0) + 1 }))}
                                        style={{ width: 34, height: 34, borderRadius: 10, border: "none", background: "#6366f1", cursor: "pointer", fontSize: 20, fontWeight: 700, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}
                                    >+</button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Footer */}
                <div style={{ padding: "12px 16px 24px", background: "#fff", borderTop: "1px solid #f1f5f9" }}>
                    <Btn onClick={handleAdd} disabled={totalSelected === 0}>
                        {totalSelected > 0
                            ? `✓ Добавить ${totalItems} товар(ов) в заказ`
                            : "Выберите товары"}
                    </Btn>
                </div>
            </div>
        </div>
    );
};
