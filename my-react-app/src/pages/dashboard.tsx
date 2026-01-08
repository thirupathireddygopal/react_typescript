function Dashboard({ role, userName }: { role: string, userName:string }) {
    return <h2>Welcome {userName} {role}</h2>;
}

export default Dashboard;
