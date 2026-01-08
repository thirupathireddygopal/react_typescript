import type { IFamily } from "./types";

function FamilyList({ families }: { families: IFamily[] }) {
    return (
        <ul>
            {families.map(f => (
                <li key={f.id}>{f.flatNo} - {f.ownerName}</li>
            ))}
        </ul>
    );
}

export default FamilyList;
