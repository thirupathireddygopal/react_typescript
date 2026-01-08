import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate()

    if (!user) return null; // safety check

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <>
            <h2>
                Welcome {user.userName} ({user.role})
            </h2>
            <button onClick={handleLogout}>Logout</button>
        </>
    );
}

export default Dashboard;

// function Dashboard({ role, userName }: { role: string, userName:string }) {
//     return <h2>Welcome {userName} {role}</h2>;
// }

// export default Dashboard;
