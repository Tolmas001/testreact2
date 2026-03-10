import { useState } from "react";
import { api } from "../utils/api";
import { Input, Btn, Card, SectionTitle, IconKey, IconCart } from "./ui";

// ── Token Screen ──────────────────────────────────────────────────────────────
export const TokenScreen = ({ onAuth }) => {
    const [token, setToken] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleAuth = async () => {
        if (!token.trim()) return;
        setLoading(true); setError("");
        try {
            await api("/organizations/", token.trim());
            onAuth(token.trim());
        } catch {
            setError("Неверный токен. Проверьте и попробуйте снова.");
        } finally { setLoading(false); }
    };

    return (
        <div style={{ background: "#e2e8f0", minHeight: "100vh", display: "flex", justifyContent: "center" }}>
            <div style={{
                width: "100%", maxWidth: 480, position: "relative", overflow: "hidden",
                minHeight: "100vh",
                background: "linear-gradient(150deg, #4f46e5 0%, #7c3aed 50%, #a855f7 100%)",
                display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
                boxShadow: "0 0 40px rgba(0,0,0,0.1)"
            }}>
                {/* Decorative circles */}
            <div style={{ position: "fixed", top: -80, right: -80, width: 280, height: 280, borderRadius: "50%", background: "rgba(255,255,255,0.06)", pointerEvents: "none" }} />
            <div style={{ position: "fixed", bottom: -60, left: -60, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.06)", pointerEvents: "none" }} />

            <div style={{ width: "100%", maxWidth: 400, animation: "fadeInUp 0.4s ease both" }}>
                {/* Logo */}
                <div style={{ textAlign: "center", marginBottom: 36 }}>
                    <div style={{
                        width: 72, height: 72, borderRadius: 20,
                        background: "rgba(255,255,255,0.2)",
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                        marginBottom: 16, backdropFilter: "blur(10px)",
                        boxShadow: "0 8px 32px rgba(0,0,0,0.15)"
                    }}>
                        <span style={{ color: "#fff" }}><IconCart /></span>
                    </div>
                    <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 800, margin: 0, marginBottom: 6 }}>TableCRM</h1>
                    <p style={{ color: "rgba(255,255,255,0.72)", margin: 0, fontSize: 15 }}>Мобильная форма заказа</p>
                </div>

                <Card style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.25)", borderRadius: 24, padding: 24 }}>
                    <SectionTitle icon={<IconKey />}>Авторизация</SectionTitle>
                    <Input
                        id="token-input"
                        label="API Токен"
                        type="password"
                        placeholder="Введите ваш API токен..."
                        value={token}
                        onChange={e => setToken(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && handleAuth()}
                    />
                    {error && (
                        <div style={{ color: "#ef4444", fontSize: 13, margin: "0 0 14px", background: "#fee2e2", padding: "10px 14px", borderRadius: 10, border: "1px solid #fecaca" }}>
                            ⚠️ {error}
                        </div>
                    )}
                    <Btn onClick={handleAuth} disabled={loading || !token.trim()}>
                        {loading ? "Проверка..." : "Войти →"}
                    </Btn>
                    <p style={{ fontSize: 12, color: "#94a3b8", textAlign: "center", marginTop: 14, marginBottom: 0, lineHeight: 1.5 }}>
                        Токен находится в настройках кассы TableCRM
                    </p>
                </Card>
            </div>
            </div>
        </div>
    );
};
