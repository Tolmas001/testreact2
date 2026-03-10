const API_BASE = "https://app.tablecrm.com/api/v1";

export const api = async (path, token, opts = {}) => {
    const sep = path.includes("?") ? "&" : "?";
    const res = await fetch(`${API_BASE}${path}${sep}token=${token}`, {
        headers: { "Content-Type": "application/json" },
        ...opts,
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
};
