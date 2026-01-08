import { useState } from "react";

interface ICall {
    id: number;
    title: string;
    completed: boolean;
}

function CallApp() {

    const [works, setWorks] = useState<ICall[]>([])
    const [firstName, setfirstName] = useState("");

    const addWork = () => {
        const newWork: ICall = {
            id: works.length + 1,
            title: `Work Item ${works.length + 1}`,
            completed: false
        };
        setWorks([...works, newWork]);
    }

    return (
        <>
            <input type="text" value={firstName} onChange={e => setfirstName(e.target.value)} />
            <button onClick={addWork} >Add Work</button>

            <ul>
                {works.map(work => (
                    <li key={work.id}>
                        {work.title} - {work.completed ? "Completed" : "Pending"}
                    </li>
                ))}
            </ul>
        </>
    )
}

export default CallApp;
