import type { Maintenance } from "./types";

function MaintenanceList({ data }: { data: Maintenance[] }) {
    return (
        <ul>
            {data.map((m, i) => (
                <li key={i}>
                    {m.month} - ₹{m.amount} - {m.paid ? "Paid" : "Due"}
                </li>
            ))}
        </ul>
    );
}

export default MaintenanceList;
