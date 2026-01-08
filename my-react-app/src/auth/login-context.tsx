import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

// updated login to use context
function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { users, login } = useAuth();
    const navigate = useNavigate();

    const submit = () => {
        const user = users.find(
            u => u.userName === username && u.password === password
        );

        if (!user) {
            setError("Invalid credentials");
            return;
        }
        console.log('user details....')
        console.log(user);
        login(user);
        // ✅ Role-based redirect
        if (user.role === "admin") {
            navigate("/society");
        } else {
            navigate("/dashboard");
        }
    };

    const goToRegister = () => {
        navigate("/register");
    };

    return (
        <>
            <h2>Login</h2>
            <input value={username} onChange={e => setUsername(e.target.value)} />
            <input type="password" value={password}
                onChange={e => setPassword(e.target.value)} />
            {error && <p>{error}</p>}
            <button onClick={submit}>Login</button>

            <button onClick={goToRegister}>Register ?</button>
        </>
    );
}

export default Login;
