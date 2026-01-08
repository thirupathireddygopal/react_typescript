import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./auth/register-context";
import Login from "./auth/login-context";
import Dashboard from "./pages/dashboard-context";
import { AuthProvider } from "./context/authContext";
import ProtectedRoute from "./components/protectedRoute";
import SocietyPage from "./pages/societyPage";
import { SocietyProvider } from "./context/societyContext";

function App() {

    return (
        <SocietyProvider>
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    {/* <Route path="/login" element={<Login users={[]} />} /> */}
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={["admin", "maker", "checker"]}>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/society"
                        element={
                            <ProtectedRoute allowedRoles={["admin", "maker"]}>
                                <SocietyPage />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
        </SocietyProvider>
    )
}
export default App;