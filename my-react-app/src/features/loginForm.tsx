import React, { useState } from "react";

// ✅ A) Forms & Input Handling (Most Common in Apps)
function LoginForm(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        console.log({email, password});
        
    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={email} onChange={e => setEmail(e.target.value)}/>
            <input type="text" value={password} onChange={e => setPassword(e.target.value)} />
            <button type="submit">Login</button>
        </form>
    )
}

export default LoginForm;