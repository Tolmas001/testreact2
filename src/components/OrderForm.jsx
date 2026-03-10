import { useState, useEffect, useCallback } from "react";
import { api } from "../utils/api";
import { fmt } from "../utils/formatters";
import {
    Spinner, Badge, Input, Select, Btn, Card, SectionTitle,
    IconUser, IconBuilding, IconWarehouse, IconWallet, IconTag,
    IconBox, IconMessage, IconCheck, IconLogout, IconCart
} from "./ui";
import { NomenclaturePicker } from "./NomenclaturePicker";

// ── Order Form ────────────────────────────────────────────────────────────────
export const OrderForm = ({ token, onLogout }) => {
    const [orgs, setOrgs] = useState([]);
    const [warehouses, setWarehouses] = useState([]);
    const [payboxes, setPayboxes] = useState([]);
    const [priceTypes, setPriceTypes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    const [phone, setPhone] = useState("");
    const [clientSearch, setClientSearch] = useState(false);
    const [clients, setClients] = useState([]);
    const [client, setClient] = useState(null);
    const [orgId, setOrgId] = useState(null);
    const [warehouseId, setWarehouseId] = useState(null);
    const [payboxId, setPayboxId] = useState(null);
    const [priceTypeId, setPriceTypeId] = useState(null);
    const [goods, setGoods] = useState([]);
    const [comment, setComment] = useState("");
    const [showPicker, setShowPicker] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(null);
    const [error, setError] = useState("");

    // Load dropdowns on mount
    useEffect(() => {
        Promise.all([
            api("/organizations/", token),
            api("/warehouses/", token),
            api("/payboxes/", token),   // Reverted to /payboxes/ since /meta_payboxes/ gave 404
            api("/price_types/", token),
        ]).then(([o, w, p, pt]) => {
            const getArr = (d) => Array.isArray(d) ? d : (Array.isArray(d?.result) ? d.result : []);
            setOrgs(getArr(o));
            setWarehouses(getArr(w));
            setPayboxes(getArr(p));
            setPriceTypes(getArr(pt));
        }).catch(e => setLoadError("Ошибка загрузки данных: " + e.message))
          .finally(() => setLoading(false));
    }, [token]);

    // Auto-select first option when lists load
    useEffect(() => { if (orgs.length === 1) setOrgId(String(orgs[0].id)); }, [orgs]);
    useEffect(() => { if (warehouses.length === 1) setWarehouseId(String(warehouses[0].id)); }, [warehouses]);
    useEffect(() => { if (payboxes.length === 1) setPayboxId(String(payboxes[0].id)); }, [payboxes]);
    useEffect(() => { if (priceTypes.length === 1) setPriceTypeId(String(priceTypes[0].id)); }, [priceTypes]);

    // Search client by phone
    const searchClient = useCallback(async () => {
        if (!phone.trim()) return;
        setClientSearch(true); setClients([]); setClient(null);
        try {
            const data = await api(`/contragents/?phone=${encodeURIComponent(phone.trim())}`, token);
            const list = Array.isArray(data) ? data : (Array.isArray(data?.result) ? data.result : []);
            setClients(list);
            if (list.length === 1) setClient(list[0]);
            if (list.length === 0) setClient({ phone: phone.trim(), name: phone.trim(), id: null, _new: true });
        } catch {
            setClient({ phone: phone.trim(), name: phone.trim(), id: null, _new: true });
        } finally { setClientSearch(false); }
    }, [phone, token]);

    const removeGood = (idx) => setGoods(g => g.filter((_, i) => i !== idx));
    const updateQty = (idx, delta) =>
        setGoods(g => g.map((item, i) => i === idx ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
    const updatePrice = (idx, price) =>
        setGoods(g => g.map((item, i) => i === idx ? { ...item, price: Number(price) || 0 } : item));

    const totalSum = goods.reduce((s, g) => s + g.price * g.quantity, 0);

    // Build API payload matching TableCRM docs_sales POST schema
    const buildPayload = (conduct = false) => {
        const payload = {
            priority: 0,
            dated: Math.floor(Date.now() / 1000), // Current Unix timestamp
            operation: "Заказ",
            status: conduct,
            tax_included: true,
            tax_active: true,
            settings: {},
            paid_rubles: conduct ? totalSum : 0,
            paid_lt: 0,
            comment,
            goods: goods.map(g => ({
                nomenclature: Number(g.nomenclature),
                quantity: Number(g.quantity),
                price: Number(g.price),
                discount: 0,
                sum_discounted: 0,
                unit: g.unit ? Number(g.unit) : 116,
                price_type: g.price_type ? Number(g.price_type) : (priceTypeId ? Number(priceTypeId) : null)
            }))
        };
        
        // Add optional IDs only if they exist
        if (client?.id) payload.contragent = Number(client.id);
        if (orgId) payload.organization = Number(orgId);
        if (warehouseId) payload.warehouse = Number(warehouseId);
        if (payboxId) payload.paybox = Number(payboxId);
        
        return payload;
    };

    const submit = async (conduct) => {
        if (goods.length === 0) { setError("Добавьте хотя бы один товар"); return; }
        setSubmitting(true); setError("");
        try {
            // API expects an array of order objects for bulk creation
            const result = await api("/docs_sales/", token, {
                method: "POST",
                body: JSON.stringify([buildPayload(conduct)]),
            });
            
            // The result is likely an array of created orders
            const createdData = Array.isArray(result) ? result[0] : (result.result?.[0] || result.result || result);
            
            setSuccess({
                id: createdData?.id,
                number: createdData?.number,
                conduct
            });
        } catch (e) {
            setError("Ошибка при создании заказа: " + e.message);
        } finally { setSubmitting(false); }
    };

    // ── Loading screen ────────────────────────────────────────────────────────
    if (loading) return (
        <div style={{ minHeight: "100vh", background: "linear-gradient(150deg,#4f46e5,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16 }}>
            <Spinner />
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 15, margin: 0 }}>Загрузка данных...</p>
        </div>
    );

    // ── Load error ────────────────────────────────────────────────────────────
    if (loadError) return (
        <div style={{ minHeight: "100vh", background: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <Card style={{ textAlign: "center", maxWidth: 360, width: "100%" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>⚠️</div>
                <p style={{ color: "#ef4444", marginBottom: 16 }}>{loadError}</p>
                <Btn variant="ghost" onClick={onLogout}>Сменить токен</Btn>
            </Card>
        </div>
    );

    // ── Success screen ────────────────────────────────────────────────────────
    if (success) return (
        <div style={{ minHeight: "100vh", background: "linear-gradient(150deg,#4f46e5,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <div style={{ width: "100%", maxWidth: 360, animation: "fadeInUp 0.4s ease both" }}>
                <Card style={{ textAlign: "center", borderRadius: 24, padding: 28, boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
                    <div style={{ display: "flex", justifyContent: "center", marginBottom: 16, animation: "pulse 0.5s ease both" }}>
                        <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <IconCheck />
                        </div>
                    </div>
                    <h2 style={{ margin: "0 0 8px", color: "#1e293b", fontSize: 22, fontWeight: 800 }}>Заказ создан!</h2>
                    {success.number && (
                        <p style={{ color: "#64748b", margin: "0 0 8px", fontSize: 15 }}>
                            Номер: <strong style={{ color: "#1e293b" }}>#{success.number}</strong>
                        </p>
                    )}
                    {success.id && !success.number && (
                        <p style={{ color: "#64748b", margin: "0 0 8px", fontSize: 15 }}>
                            ID: <strong style={{ color: "#1e293b" }}>{success.id}</strong>
                        </p>
                    )}
                    {success.conduct && (
                        <div style={{ marginBottom: 8 }}>
                            <Badge color="#10b981">✓ Проведён</Badge>
                        </div>
                    )}
                    <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                        <Btn onClick={() => {
                            setSuccess(null); setGoods([]); setClient(null);
                            setClients([]); setPhone(""); setComment("");
                        }}>
                            + Новый заказ
                        </Btn>
                        <Btn variant="ghost" onClick={onLogout}>
                            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                                <IconLogout /> Выйти
                            </span>
                        </Btn>
                    </div>
                </Card>
            </div>
        </div>
    );

    // ── Main form ─────────────────────────────────────────────────────────────
    return (
        <div style={{ background: "#e2e8f0", minHeight: "100vh", display: "flex", justifyContent: "center" }}>
            <div style={{ width: "100%", maxWidth: 480, background: "#f1f5f9", minHeight: "100vh", paddingBottom: 110, position: "relative", boxShadow: "0 0 40px rgba(0,0,0,0.1)" }}>

                {/* ─── Header ─── */}
            <div style={{
                background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
                padding: "16px 16px 20px",
                position: "sticky", top: 0, zIndex: 10,
                boxShadow: "0 2px 12px rgba(79,70,229,0.4)"
            }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ color: "#fff" }}><IconCart /></span>
                        <div>
                            <h1 style={{ color: "#fff", margin: 0, fontSize: 19, fontWeight: 800, lineHeight: 1.2 }}>Новый заказ</h1>
                            <p style={{ color: "rgba(255,255,255,0.65)", margin: 0, fontSize: 11, marginTop: 1 }}>TableCRM</p>
                        </div>
                    </div>
                    <button
                        onClick={onLogout}
                        style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 10, color: "#fff", padding: "7px 13px", cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, backdropFilter: "blur(4px)" }}
                    >
                        <IconLogout /> Выйти
                    </button>
                </div>
            </div>

            <div style={{ padding: "14px 14px 0" }}>

                {/* ─── 1. Client / Phone Search ─── */}
                <Card>
                    <SectionTitle icon={<IconUser />}>Клиент</SectionTitle>
                    <div style={{ display: "flex", gap: 8 }}>
                        <div style={{ flex: 1 }}>
                            <Input
                                id="client-phone"
                                placeholder="+998 90 000-00-00"
                                value={phone}
                                onChange={e => setPhone(e.target.value)}
                                onKeyDown={e => e.key === "Enter" && searchClient()}
                                type="tel"
                            />
                        </div>
                        <button
                            onClick={searchClient}
                            disabled={clientSearch || !phone.trim()}
                            style={{
                                height: 46, marginTop: 0, padding: "0 18px",
                                background: clientSearch ? "#94a3b8" : "linear-gradient(135deg,#6366f1,#8b5cf6)",
                                color: "#fff", border: "none", borderRadius: 12,
                                cursor: clientSearch ? "not-allowed" : "pointer",
                                fontWeight: 700, whiteSpace: "nowrap", fontSize: 14,
                                boxShadow: "0 4px 12px rgba(99,102,241,0.3)"
                            }}
                        >
                            {clientSearch ? "..." : "Найти"}
                        </button>
                    </div>

                    {/* Multiple clients found */}
                    {clients.length > 1 && !client && (
                        <div style={{ marginTop: 4 }}>
                            <p style={{ fontSize: 12, color: "#64748b", marginBottom: 8, fontWeight: 600 }}>НАЙДЕНО {clients.length} КЛИЕНТОВ:</p>
                            {clients.map(c => (
                                <button
                                    key={c.id}
                                    onClick={() => setClient(c)}
                                    style={{
                                        width: "100%", textAlign: "left", background: "#f8fafc",
                                        border: "1.5px solid #e2e8f0", borderRadius: 10,
                                        padding: "10px 12px", marginBottom: 6, cursor: "pointer",
                                        fontSize: 14, fontWeight: 600, color: "#1e293b"
                                    }}
                                >
                                    {c.name || c.phone}
                                    {c.phone && c.name && <span style={{ color: "#94a3b8", fontWeight: 400, marginLeft: 6 }}>{c.phone}</span>}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Selected client */}
                    {client && (
                        <div style={{
                            background: client._new ? "#fffbeb" : "#f0fdf4",
                            borderRadius: 12, padding: "10px 14px",
                            display: "flex", justifyContent: "space-between", alignItems: "center",
                            border: client._new ? "1.5px solid #fde68a" : "1.5px solid #bbf7d0"
                        }}>
                            <div>
                                <div style={{ fontWeight: 600, fontSize: 14, color: "#1e293b" }}>{client.name || client.phone}</div>
                                {client.phone && client.name && <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{client.phone}</div>}
                                {client._new && <div style={{ fontSize: 12, color: "#92400e", marginTop: 2 }}>Будет создан новый клиент</div>}
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <Badge color={client._new ? "#f59e0b" : "#10b981"}>
                                    {client._new ? "Новый" : "Найден"}
                                </Badge>
                                <button
                                    onClick={() => { setClient(null); setClients([]); }}
                                    style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: 16, lineHeight: 1 }}
                                >✕</button>
                            </div>
                        </div>
                    )}
                </Card>

                {/* ─── 2. Organization ─── */}
                <Card>
                    <SectionTitle icon={<IconBuilding />}>Организация</SectionTitle>
                    <Select
                        id="organization-select"
                        options={orgs.map(o => ({ value: o.id, label: o.name }))}
                        value={orgId}
                        onChange={setOrgId}
                        placeholder="Выберите организацию..."
                    />
                </Card>

                {/* ─── 3. Warehouse ─── */}
                <Card>
                    <SectionTitle icon={<IconWarehouse />}>Склад</SectionTitle>
                    <Select
                        id="warehouse-select"
                        options={warehouses.map(w => ({ value: w.id, label: w.name }))}
                        value={warehouseId}
                        onChange={setWarehouseId}
                        placeholder="Выберите склад..."
                    />
                </Card>

                {/* ─── 4. Paybox ─── */}
                <Card>
                    <SectionTitle icon={<IconWallet />}>Касса / Счёт</SectionTitle>
                    <Select
                        id="paybox-select"
                        options={payboxes.map(p => ({ value: p.id, label: p.name }))}
                        value={payboxId}
                        onChange={setPayboxId}
                        placeholder="Выберите кассу..."
                    />
                </Card>

                {/* ─── 5. Price Type ─── */}
                <Card>
                    <SectionTitle icon={<IconTag />}>Тип цен</SectionTitle>
                    <Select
                        id="price-type-select"
                        options={priceTypes.map(p => ({ value: p.id, label: p.name }))}
                        value={priceTypeId}
                        onChange={setPriceTypeId}
                        placeholder="Выберите тип цен..."
                    />
                </Card>

                {/* ─── 6. Products ─── */}
                <Card>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                        <SectionTitle icon={<IconBox />}>Товары</SectionTitle>
                        <button
                            onClick={() => setShowPicker(true)}
                            style={{
                                background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                                color: "#fff", border: "none", borderRadius: 10,
                                padding: "7px 14px", cursor: "pointer", fontWeight: 700,
                                fontSize: 13, boxShadow: "0 3px 8px rgba(99,102,241,0.35)"
                            }}
                        >
                            + Добавить
                        </button>
                    </div>

                    {goods.length === 0 ? (
                        <div
                            onClick={() => setShowPicker(true)}
                            style={{ textAlign: "center", padding: "28px 0", color: "#94a3b8", cursor: "pointer" }}
                        >
                            <div style={{ fontSize: 36, marginBottom: 8 }}>📦</div>
                            <p style={{ margin: 0, fontSize: 14, fontWeight: 500 }}>Нет выбранных товаров</p>
                            <p style={{ margin: "4px 0 0", fontSize: 12 }}>Нажмите, чтобы добавить</p>
                        </div>
                    ) : (
                        <>
                            {goods.map((g, idx) => (
                                <div
                                    key={idx}
                                    style={{
                                        borderBottom: "1px solid #f1f5f9",
                                        paddingBottom: 12, marginBottom: 12
                                    }}
                                >
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                                        <div style={{ flex: 1, marginRight: 8, minWidth: 0 }}>
                                            <div style={{ fontWeight: 600, fontSize: 13, color: "#1e293b", marginBottom: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                                {g.nomenclature_name}
                                            </div>
                                            <div style={{ fontSize: 13, color: "#6366f1", fontWeight: 700 }}>
                                                {fmt(g.price)} × {g.quantity} = {fmt(g.price * g.quantity)}
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => removeGood(idx)}
                                            style={{ width: 28, height: 28, border: "none", borderRadius: 8, background: "#fee2e2", color: "#ef4444", cursor: "pointer", fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
                                        >✕</button>
                                    </div>

                                    {/* Qty + Price controls */}
                                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#f8fafc", borderRadius: 10, padding: "4px 8px" }}>
                                            <button onClick={() => updateQty(idx, -1)} style={{ width: 26, height: 26, border: "1.5px solid #e2e8f0", borderRadius: 7, background: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 16, color: "#64748b" }}>−</button>
                                            <span style={{ minWidth: 22, textAlign: "center", fontWeight: 800, fontSize: 15 }}>{g.quantity}</span>
                                            <button onClick={() => updateQty(idx, 1)} style={{ width: 26, height: 26, border: "none", borderRadius: 7, background: "#6366f1", color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 16 }}>+</button>
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <input
                                                type="number"
                                                value={g.price}
                                                onChange={e => updatePrice(idx, e.target.value)}
                                                placeholder="Цена"
                                                style={{ width: "100%", padding: "6px 10px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 14, outline: "none", fontFamily: "inherit", color: "#1e293b" }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Total */}
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 4, borderTop: "2px solid #f1f5f9" }}>
                                <span style={{ fontWeight: 700, color: "#64748b", fontSize: 14 }}>ИТОГО:</span>
                                <span style={{ fontWeight: 800, fontSize: 20, color: "#6366f1" }}>{fmt(totalSum)}</span>
                            </div>
                        </>
                    )}
                </Card>

                {/* ─── 7. Comment ─── */}
                <Card>
                    <SectionTitle icon={<IconMessage />}>Комментарий</SectionTitle>
                    <textarea
                        value={comment}
                        onChange={e => setComment(e.target.value)}
                        placeholder="Дополнительная информация..."
                        rows={3}
                        style={{
                            width: "100%", padding: "12px 14px", border: "1.5px solid #e2e8f0",
                            borderRadius: 12, fontSize: 14, outline: "none", resize: "vertical",
                            fontFamily: "inherit", boxSizing: "border-box", color: "#1e293b",
                            transition: "border-color 0.2s"
                        }}
                        onFocus={e => e.target.style.borderColor = "#6366f1"}
                        onBlur={e => e.target.style.borderColor = "#e2e8f0"}
                    />
                </Card>

                {/* ─── Error ─── */}
                {error && (
                    <div style={{ background: "#fee2e2", color: "#dc2626", padding: "12px 16px", borderRadius: 12, marginBottom: 12, fontSize: 14, fontWeight: 500, border: "1px solid #fecaca" }}>
                        ⚠️ {error}
                    </div>
                )}

                {/* ─── Action Buttons ─── */}
                <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 24 }}>
                    <Btn
                        onClick={() => submit(false)}
                        disabled={submitting || goods.length === 0}
                    >
                        {submitting ? "Создаём..." : "✅ Создать продажу"}
                    </Btn>
                    <Btn
                        variant="secondary"
                        onClick={() => submit(true)}
                        disabled={submitting || goods.length === 0}
                    >
                        {submitting ? "Создаём..." : "⚡ Создать и провести"}
                    </Btn>
                </div>
            </div>

                {/* ─── Nomenclature Picker Modal ─── */}
                {showPicker && (
                    <NomenclaturePicker
                        token={token}
                        priceTypeId={priceTypeId}
                        onClose={() => setShowPicker(false)}
                        onAdd={(newGoods) => setGoods(prev => {
                            const updated = [...prev];
                            newGoods.forEach(ng => {
                                const idx = updated.findIndex(g => g.nomenclature === ng.nomenclature);
                                if (idx >= 0) updated[idx].quantity += ng.quantity;
                                else updated.push(ng);
                            });
                            return updated;
                        })}
                    />
                )}
            </div>
        </div>
    );
};
