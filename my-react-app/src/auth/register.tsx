import { useState } from "react";
import type { Role, IUser } from "./types";

function Register({ onRegister }: { onRegister: (user: IUser) => void }) {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<Role>("resident");
    const handleRegister = () => {
        if (!userName || !password) return;
        const newUser: IUser = {
            userName,
            password,
            role
        };
        console.log("Registered User:", newUser);
        onRegister(newUser);
        setUserName("");
        setPassword("");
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
    </>
  );
}

export default Register;