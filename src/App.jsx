import { useState } from "react";
import { TokenScreen } from "./components/TokenScreen";
import { OrderForm } from "./components/OrderForm";

const App = () => {
    const [token, setToken] = useState(() => localStorage.getItem("tablecrm_token"));

    const handleAuth = (t) => {
        localStorage.setItem("tablecrm_token", t);
        setToken(t);
    };

    const handleLogout = () => {
        localStorage.removeItem("tablecrm_token");
        setToken(null);
    };

    if (!token) return <TokenScreen onAuth={handleAuth} />;
    return <OrderForm token={token} onLogout={handleLogout} />;
};

export default App;
