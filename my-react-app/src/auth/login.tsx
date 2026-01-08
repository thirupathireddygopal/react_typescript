import { useState } from "react";
import type { IUser } from "./types";

interface Props {
    users: IUser[];
    onLogin: (user: IUser) => void;
}

function Login({ users, onLogin }: Props) {
    const [userName, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const submit = () => {
        const user = users.find(
            u => u.userName === userName && u.password === password
        );

        if (!user) {
            setError("Invalid userName or password");
            return;
        }

        setError("");
        onLogin(user);
    };

    return (
        <>
            <h2>Login</h2>
            <input
                placeholder="Username"
                value={userName}
                onChange={e => setUsername(e.target.value)}
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
            />
            {error && <p style={{ color: "red" }}>{error}</p>}
            <button onClick={submit}>Login</button>
        </>
    );
}

export default Login;
