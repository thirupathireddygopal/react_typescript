import { createContext, useContext, useState } from "react";
import type { IUser } from "../auth/types";

interface AuthContextType {
    user: IUser | null;
    users: IUser[];
    register: (user: IUser) => void;
    login: (u: IUser) => void;
    logout: () => void;
}

// Auth Context (Centralized Login State)
const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<IUser | null>(
        JSON.parse(localStorage.getItem("user") || "null")
    );
    const [users, setUsers] = useState<IUser[]>(
        JSON.parse(localStorage.getItem("users") || "[]")
    );


    const login = (user: IUser) => {
        setUser(user);
        localStorage.setItem("user", JSON.stringify(user));
    };

    const register = (newUser: IUser) => {
        setUsers(prev => {
            const updated = [...prev, newUser];
            localStorage.setItem("users", JSON.stringify(updated));
            return updated;
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ user, users, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext)!;
