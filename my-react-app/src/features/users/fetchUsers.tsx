import { useEffect, useState } from "react";
// import { User } from "./types";

interface User {
    id: number;
    name: string;
}

// ✅ B) useEffect (API calls, lifecycle)
function FetchUsers(){
    const [users, setUsers] = useState<User[]>([]);

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then((data:User[])=> {setUsers(data)})
    }, []);

     return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default FetchUsers;