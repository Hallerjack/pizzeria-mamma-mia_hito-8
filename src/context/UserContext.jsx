import { createContext, useState } from "react";

export const UserContext = createContext();

const UserProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [email, setEmail] = useState(null);

    const login = async (emailInput, passwordInput) => {
        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email: emailInput,
                password: passwordInput,
            }),
        });
        const data = await response.json();
        
        if (data.token) {
            setToken(data.token);
            setEmail(data.email);
        } else {
            alert(data.error || "Error de autenticación");
        }
    };

    const register = async (emailInput, passwordInput) => {
        const response = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email: emailInput,
                password: passwordInput,
            }),
        });
        const data = await response.json();
        
        if (data.token) {
            setToken(data.token);
            setEmail(data.email);
        } else {
            alert(data.error || "Error al registrar");
        }
    };

    const logout = () => {
        setToken(null);
        setEmail(null);
    };

    const getProfile = async () => {
        if (!token) return;
        const response = await fetch("http://localhost:5000/api/auth/me", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        const data = await response.json();
        return data;
    };

    return (
        <UserContext.Provider value={{ token, email, login, register, logout, getProfile }}>
            {children}
        </UserContext.Provider>
    );
};

export default UserProvider;