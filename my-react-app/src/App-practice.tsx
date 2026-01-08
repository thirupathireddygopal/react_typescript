// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

// import Hello from "./components/1-hello";
// import Greeting from "./components/2-greeting";
// import Counter from "./components/3-counter";
// import FetchUsers from "./features/users/fetchUsers";
// import UseRefExample from "./hooks/useRefExample";
// import CallApp from "./features/callTodo/call";
// import LoginForm from "./features/loginForm";

import Register from "./auth/register";
import type { IUser } from "./auth/types";
import Dashboard from "./pages/dashboard";
import { useState } from "react";
import Login from "./auth/login";

function App() {
  const [users, setUsers] = useState<IUser[]>([]);
  const [loggedInUser, setLoggedInUser] = useState<IUser | null>(null);


  if (loggedInUser) {
    return <Dashboard role={loggedInUser.role} userName={loggedInUser.userName} />;
  }
  return (
    <>
      {/* <h1>My First React + Typescript App</h1> */}
      {/* <Hello /> */}
      {/* Step 3: Pass props in App.tsx */}
      {/* <Greeting name="Thiru" age={30} /> */}
      {/* <Counter /> */}
      {/* <FetchUsers />
      <UseRefExample />
      <CallApp /> */}
      {/* <LoginForm /> */}

      <Register onRegister={(user) => setUsers([...users, user])} />
      <hr />
      <Login users={users} onLogin={setLoggedInUser} />


    </>
  )
}
export default App;