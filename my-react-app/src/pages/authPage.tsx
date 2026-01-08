import Login from "../auth/login-context";
import Register from "../auth/register-context";

function AuthPage() {

    return (
        <>
            <Register />
            <hr />
            <Login />
        </>
    );
}

export default AuthPage;
