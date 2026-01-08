import { useState } from "react";
import type { Role, IUser } from "./types";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";

function Register() {
    const { register } = useAuth(); // Ensure Register Uses Context

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<Role>("resident");
    const navigate = useNavigate();

    const handleRegister = () => {
        if (!userName || !password) return;

        const newUser: IUser = {
            userName,
            password,
            role
        };

        register(newUser);

        setUserName("");
        setPassword("");
    };

    const goToLogin = () => {
        navigate("/login");
    };

    return (
        <>
            <h2>Register</h2>

            <input
                placeholder="Username"
                value={userName}
                onChange={e => setUserName(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
            />

            <select value={role} onChange={e => setRole(e.target.value as Role)}>
                <option value="admin">Admin</option>
                <option value="maker">Maker</option>
                <option value="checker">Checker</option>
                <option value="resident">Resident</option>
            </select>

            <button onClick={handleRegister}>Register</button>
            
            <button onClick={goToLogin}>Login ?</button>
        </>
    );
}

export default Register;
