import { createContext, useState } from "react";
import { login as apiLogin, logout as apiLogout } from "../services/api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem("user");
        return stored ? JSON.parse(stored) : null;
    });

    const [token, setToken] = useState(() => {
        return localStorage.getItem("token") || null;
    });

    const handleLogin = async (credentials) => {
        const response = await apiLogin(credentials);
        const { user, access_token } = response.data;
        localStorage.setItem("token", access_token);
        localStorage.setItem("user", JSON.stringify(user));
        setToken(access_token);
        setUser(user);
        return response;
    };

    const handleLogout = async () => {
        try {
            await apiLogout();
        } catch {
            // on supprime quand meme le token local
        }
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, handleLogin, handleLogout }}>
            {children}
        </AuthContext.Provider>
    );
}