
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();
import API_BASE_URL from "../config/api";

const API_URL = `${API_BASE_URL}/api/auth`;
export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check existing login session when application loads
    useEffect(() => {

        const checkAuth = async () => {
            try {
                const response = await fetch(`${API_URL}/me`, {
                    method: "GET",
                    credentials: "include"
                });

                if (response.ok) {
                    const data = await response.json();
                    setUser(data);
                } else {
                    setUser(null);
                }

            } catch (error) {
                console.error("Authentication check failed:", error);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();

    }, []);

    // Register user
    const register = async (formData) => {

        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Registration failed");
        }

        setUser({
            id: data.id,
            name: data.name,
            email: data.email,
            contactNumber: data.contactNumber
        });

        return data;
    };

    // Login user
    const login = async (formData) => {

        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed");
        }

        setUser({
            id: data.id,
            name: data.name,
            email: data.email,
            contactNumber: data.contactNumber
        });

        return data;
    };

    // Logout user
    const logout = async () => {

        const response = await fetch(`${API_URL}/logout`, {
            method: "POST",
            credentials: "include"
        });

        if (!response.ok) {
            throw new Error("Logout failed");
        }

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                register,
                login,
                logout,
                isAuthenticated: !!user
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook to access authentication
export function useAuth() {
    return useContext(AuthContext);
}
